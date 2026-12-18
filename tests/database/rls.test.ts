/**
 * Chạy migration thật trên PGlite (PostgreSQL biên dịch sang WASM) với schema `auth` giả lập.
 * Kiểm được cú pháp SQL, ràng buộc và RLS; KHÔNG thay thế cho việc chạy trên Supabase thật.
 */
import { readdirSync, readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { SERVICES } from "@/config/services";

const A = "aaaaaaaa-0000-4000-8000-000000000001";
const B = "bbbbbbbb-0000-4000-8000-000000000002";
const file = (p: string) => readFileSync(new URL(`../../supabase/${p}`, import.meta.url), "utf8");

let db: PGlite;
type Row = Record<string, unknown>;

/** Chạy một câu lệnh với vai trò của trình duyệt, như PostgREST làm. */
async function as(user: string | null, sql: string): Promise<Row[]> {
  return db.transaction(async (tx) => {
    await tx.query("select set_config('request.jwt.claim.sub', $1, true)", [user ?? ""]);
    await tx.exec(`set local role ${user ? "authenticated" : "anon"}`);
    return (await tx.query<Row>(sql)).rows;
  });
}

const addProfile = async (user: string, owner = user) =>
  (await as(user, `insert into birth_profiles (user_id, display_name, calendar_type, input_year, input_month, input_day, birth_date, timezone, gender_for_calculation)
    values ('${owner}', 'x', 'solar', 1990, 5, 20, '1990-05-20', 'Asia/Ho_Chi_Minh', 'nam') returning id`))[0].id as string;

beforeAll(async () => {
  db = new PGlite();
  await db.exec(`
    create role anon nologin; create role authenticated nologin; create role service_role nologin;
    create schema auth;
    create table auth.users (id uuid primary key);
    create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
    grant usage on schema auth, public to anon, authenticated;
    -- Giống Supabase: mặc định cấp toàn quyền, migration phải tự siết lại.
    alter default privileges in schema public grant all on tables to anon, authenticated;
  `);
  // Chạy mọi migration theo thứ tự tên file, như Supabase.
  for (const m of readdirSync(new URL("../../supabase/migrations", import.meta.url)).filter((n) => n.endsWith(".sql")).sort()) await db.exec(file(`migrations/${m}`));
  await db.exec(file("seed.sql"));
  await db.exec(file("seed.sql"));
}, 60_000);

beforeEach(async () => {
  await db.exec(`delete from auth.users; insert into auth.users values ('${A}'), ('${B}')`);
});

describe("Lược đồ", () => {
  it("bật RLS trên mọi bảng public", async () => {
    const { rows } = await db.query<Row>("select relname, relrowsecurity from pg_class where relnamespace = 'public'::regnamespace and relkind = 'r'");
    expect(rows.map((r) => r.relname).sort()).toEqual(["account_deletion_requests", "billing_orders", "birth_profiles", "credit_accounts", "profiles", "services", "unlocks", "user_consents"]);
    expect(rows.filter((r) => !r.relrowsecurity)).toEqual([]);
  });

  it("seed khớp danh mục dịch vụ trong mã nguồn", async () => {
    const rows = await as(null, "select slug, name, status, category from services order by display_order");
    expect(rows).toEqual(SERVICES.map(({ slug, name, status, category }) => ({ slug, name, status, category })));
  });

  it("tự tạo profile cho tài khoản mới", async () => {
    expect(await as(A, "select id from profiles")).toEqual([{ id: A }]);
  });

  it("chặn dữ liệu sai ràng buộc", async () => {
    await expect(as(A, `insert into birth_profiles (user_id, display_name, calendar_type, input_year, input_month, input_day, birth_date, timezone, gender_for_calculation)
      values ('${A}', 'x', 'solar', 1800, 5, 20, '1990-05-20', 'UTC', 'nam')`)).rejects.toThrow(/check constraint/);
  });

  it("đã bỏ hai bảng lưu lá số cũ", async () => {
    const { rows } = await db.query<Row>("select to_regclass('public.astrology_charts') as a, to_regclass('public.interpretation_reports') as b");
    expect(rows).toEqual([{ a: null, b: null }]);
  });

  it("tài khoản mới được tặng 1 lượt", async () => {
    expect(await as(A, "select balance from credit_accounts")).toEqual([{ balance: 1 }]);
  });
});

describe("Cách ly giữa người dùng", () => {
  it("không đọc, sửa hay xóa được dữ liệu của người khác", async () => {
    await addProfile(A);
    for (const t of ["birth_profiles"]) {
      expect(await as(B, `select id from ${t}`)).toEqual([]);
      expect(await as(B, `delete from ${t} returning id`)).toEqual([]);
      expect(await as(A, `select id from ${t}`)).toHaveLength(1);
    }
    expect(await as(B, `update birth_profiles set display_name = 'y' returning id`)).toEqual([]);
    expect(await as(B, `update profiles set display_name = 'y' where id = '${A}' returning id`)).toEqual([]);
    expect(await as(B, `select id from profiles where id = '${A}'`)).toEqual([]);
  });

  it("không tạo được bản ghi đứng tên người khác", async () => {
    await expect(addProfile(B, A)).rejects.toThrow(/row-level security/);
    await expect(as(B, `insert into user_consents (user_id, consent_type, policy_version, granted) values ('${A}', 'x', '1', true)`)).rejects.toThrow(/row-level security/);
    await expect(as(B, `insert into account_deletion_requests (user_id) values ('${A}')`)).rejects.toThrow(/row-level security/);
  });

  it("không chuyển bản ghi của mình sang người khác", async () => {
    await addProfile(A);
    await expect(as(A, `update birth_profiles set user_id = '${B}'`)).rejects.toThrow(/row-level security/);
  });

  it("không tự cộng lượt, không tự ghi đơn hay kết quả đã mở", async () => {
    await expect(as(A, "update credit_accounts set balance = 99")).rejects.toThrow(/permission denied/);
    await expect(as(A, `insert into billing_orders (order_code, user_id, package, amount) values (1, '${A}', 'le-1', 20000)`)).rejects.toThrow(/permission denied/);
    await expect(as(A, `insert into unlocks (user_id, module, fingerprint, via) values ('${A}', 'tu-vi', '${"a".repeat(64)}', 'credit')`)).rejects.toThrow(/permission denied/);
    await expect(as(A, "select grant_order(1)")).rejects.toThrow(/permission denied/);
  });

  it("khách chưa đăng nhập không chạm được bảng cá nhân", async () => {
    for (const t of ["profiles", "birth_profiles", "user_consents", "account_deletion_requests", "credit_accounts", "billing_orders", "unlocks"]) {
      await expect(as(null, `select * from ${t}`)).rejects.toThrow(/permission denied/);
    }
  });
});

describe("Quyền ghi", () => {
  it("danh mục dịch vụ chỉ đọc", async () => {
    await expect(as(null, "update services set name = 'x'")).rejects.toThrow(/permission denied/);
    await expect(as(A, "delete from services")).rejects.toThrow(/permission denied/);
  });

  it("sổ đồng ý không xóa được, chỉ rút lại được", async () => {
    await as(A, `insert into user_consents (user_id, consent_type, policy_version, granted) values ('${A}', 'x', '1', true)`);
    await expect(as(A, "delete from user_consents")).rejects.toThrow(/permission denied/);
    await expect(as(A, "update user_consents set granted = false")).rejects.toThrow(/permission denied/);
    expect(await as(A, "update user_consents set revoked_at = now() returning id")).toHaveLength(1);
  });

  it("hai câu upsert mà ứng dụng dùng đều chạy được", async () => {
    await as(A, `insert into profiles (id, display_name) values ('${A}', 'An') on conflict (id) do update set id = excluded.id, display_name = excluded.display_name`);
    expect(await as(A, "select display_name from profiles")).toEqual([{ display_name: "An" }]);
    for (let i = 0; i < 2; i++) await as(A, `insert into account_deletion_requests (user_id) values ('${A}') on conflict (user_id) do nothing`);
    expect(await as(A, "select id from account_deletion_requests")).toHaveLength(1);
  });
});

describe("Xóa dữ liệu", () => {
  it("dùng lượt: trừ 1 lần, mở lại không trừ thêm, hết lượt thì báo", async () => {
    const fp = "b".repeat(64);
    expect(await as(A, `select spend_unlock('tu-vi', '${fp}') as r`)).toEqual([{ r: "credit" }]);
    expect(await as(A, `select spend_unlock('tu-vi', '${fp}') as r`)).toEqual([{ r: "already" }]);
    expect(await as(A, `select spend_unlock('tu-vi', '${"c".repeat(64)}') as r`)).toEqual([{ r: "no_credit" }]);
    expect(await as(A, "select balance from credit_accounts")).toEqual([{ balance: 0 }]);
    expect(await as(B, "select id from unlocks")).toEqual([]);
  });

  it("xóa tài khoản xóa sạch dữ liệu của người đó và không đụng người khác", async () => {
    await addProfile(A);
    await addProfile(B);
    await db.exec(`delete from auth.users where id = '${A}'`);
    for (const t of ["profiles", "birth_profiles", "credit_accounts", "unlocks"]) {
      const { rows } = await db.query<Row>(`select * from ${t} where ${t === "profiles" ? "id" : "user_id"} = '${A}'`);
      expect(rows).toEqual([]);
    }
    expect(await as(B, "select id from birth_profiles")).toHaveLength(1);
  });
});
