/**
 * Chạy migration thật trên PGlite (PostgreSQL biên dịch sang WASM) với schema `auth` giả lập.
 * Kiểm được cú pháp SQL, ràng buộc và RLS; KHÔNG thay thế cho việc chạy trên Supabase thật.
 */
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { SERVICES } from "@/config/services";

const A = "aaaaaaaa-0000-4000-8000-000000000001";
const B = "bbbbbbbb-0000-4000-8000-000000000002";
const HASH = "a".repeat(64);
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
const addChart = async (user: string, profile: string | null, owner = user, hash = HASH) =>
  (await as(user, `insert into astrology_charts (user_id, birth_profile_id, chart_type, input_snapshot, calculation_result, calculation_version, knowledge_version, school, input_hash)
    values ('${owner}', ${profile ? `'${profile}'` : "null"}, 'tu-vi', '{}', '{}', '1', '1', 'x', '${hash}') returning id`))[0].id as string;
const addReport = async (user: string, chart: string, owner = user) =>
  (await as(user, `insert into interpretation_reports (user_id, chart_id, report_type, report_content, report_version, knowledge_version)
    values ('${owner}', '${chart}', 'tu-vi-co-ban', '{}', '1', '1') returning id`))[0].id as string;

beforeAll(async () => {
  db = new PGlite();
  await db.exec(`
    create role anon nologin; create role authenticated nologin;
    create schema auth;
    create table auth.users (id uuid primary key);
    create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
    grant usage on schema auth, public to anon, authenticated;
    -- Giống Supabase: mặc định cấp toàn quyền, migration phải tự siết lại.
    alter default privileges in schema public grant all on tables to anon, authenticated;
  `);
  await db.exec(file("migrations/20261211000000_init.sql"));
  await db.exec(file("seed.sql"));
  await db.exec(file("seed.sql"));
}, 60_000);

beforeEach(async () => {
  await db.exec(`delete from auth.users; insert into auth.users values ('${A}'), ('${B}')`);
});

describe("Lược đồ", () => {
  it("bật RLS trên mọi bảng public", async () => {
    const { rows } = await db.query<Row>("select relname, relrowsecurity from pg_class where relnamespace = 'public'::regnamespace and relkind = 'r'");
    expect(rows).toHaveLength(7);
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

  it("không lưu trùng một lá số, nhưng hai người dùng cùng lá số thì được", async () => {
    await addChart(A, null);
    await expect(addChart(A, null)).rejects.toThrow(/unique/);
    await expect(addChart(B, null)).resolves.toBeTruthy();
  });
});

describe("Cách ly giữa người dùng", () => {
  it("không đọc, sửa hay xóa được dữ liệu của người khác", async () => {
    const profile = await addProfile(A);
    const chart = await addChart(A, profile);
    await addReport(A, chart);
    for (const t of ["birth_profiles", "astrology_charts", "interpretation_reports"]) {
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
    await expect(addChart(B, null, A)).rejects.toThrow(/row-level security/);
    await expect(as(B, `insert into user_consents (user_id, consent_type, policy_version, granted) values ('${A}', 'x', '1', true)`)).rejects.toThrow(/row-level security/);
    await expect(as(B, `insert into account_deletion_requests (user_id) values ('${A}')`)).rejects.toThrow(/row-level security/);
  });

  it("không chuyển bản ghi của mình sang người khác", async () => {
    await addProfile(A);
    await expect(as(A, `update birth_profiles set user_id = '${B}'`)).rejects.toThrow(/row-level security/);
  });

  it("không gắn lá số hay báo cáo vào dữ liệu của người khác", async () => {
    const profile = await addProfile(A);
    const chart = await addChart(A, profile);
    await expect(addChart(B, profile)).rejects.toThrow(/foreign key/);
    await expect(addReport(B, chart)).rejects.toThrow(/foreign key/);
  });

  it("khách chưa đăng nhập không chạm được bảng cá nhân", async () => {
    for (const t of ["profiles", "birth_profiles", "astrology_charts", "interpretation_reports", "user_consents", "account_deletion_requests"]) {
      await expect(as(null, `select * from ${t}`)).rejects.toThrow(/permission denied/);
    }
  });
});

describe("Quyền ghi", () => {
  it("danh mục dịch vụ chỉ đọc", async () => {
    await expect(as(null, "update services set name = 'x'")).rejects.toThrow(/permission denied/);
    await expect(as(A, "delete from services")).rejects.toThrow(/permission denied/);
  });

  it("không sửa được lá số và báo cáo đã lưu", async () => {
    await addReport(A, await addChart(A, null));
    await expect(as(A, "update astrology_charts set school = 'x'")).rejects.toThrow(/permission denied/);
    await expect(as(A, "update interpretation_reports set status = 'draft'")).rejects.toThrow(/permission denied/);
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
  it("xóa hồ sơ giữ lại lá số; xóa lá số xóa luôn báo cáo", async () => {
    const profile = await addProfile(A);
    const chart = await addChart(A, profile);
    await addReport(A, chart);
    await as(A, `delete from birth_profiles where id = '${profile}'`);
    expect(await as(A, "select birth_profile_id, user_id from astrology_charts")).toEqual([{ birth_profile_id: null, user_id: A }]);
    await as(A, `delete from astrology_charts where id = '${chart}'`);
    expect(await as(A, "select id from interpretation_reports")).toEqual([]);
  });

  it("xóa tài khoản xóa sạch dữ liệu của người đó và không đụng người khác", async () => {
    await addReport(A, await addChart(A, await addProfile(A)));
    await addProfile(B);
    await db.exec(`delete from auth.users where id = '${A}'`);
    for (const t of ["profiles", "birth_profiles", "astrology_charts", "interpretation_reports"]) {
      const { rows } = await db.query<Row>(`select * from ${t} where ${t === "profiles" ? "id" : "user_id"} = '${A}'`);
      expect(rows).toEqual([]);
    }
    expect(await as(B, "select id from birth_profiles")).toHaveLength(1);
  });
});
