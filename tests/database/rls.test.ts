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
    create table auth.users (id uuid primary key, email varchar(255), created_at timestamptz default now(), last_sign_in_at timestamptz, email_confirmed_at timestamptz);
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
  await db.exec(`delete from auth.users; insert into auth.users (id, email) values ('${A}', 'an@example.com'), ('${B}', 'binh@example.com')`);
});

describe("Lược đồ", () => {
  it("bật RLS trên mọi bảng public", async () => {
    const { rows } = await db.query<Row>("select relname, relrowsecurity from pg_class where relnamespace = 'public'::regnamespace and relkind = 'r'");
    expect(rows.map((r) => r.relname).sort()).toEqual(["account_deletion_requests", "admin_audit_log", "admins", "billing_orders", "birth_profiles", "credit_accounts", "internal_accounts", "profiles", "services", "unlocks", "user_consents"]);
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

describe("Quản trị", () => {
  /** Máy chủ gọi bằng khóa service_role; trong PGlite chạy bằng quyền chủ cơ sở dữ liệu. */
  const server = async (sql: string) => (await db.query<Row>(sql)).rows;
  beforeEach(async () => { await db.exec(`insert into admins (user_id) values ('${A}')`); });

  it("trình duyệt không đọc được danh sách quản trị và nhật ký, không gọi được hàm quản trị", async () => {
    for (const t of ["admins", "admin_audit_log", "internal_accounts"]) {
      await expect(as(A, `select * from ${t}`)).rejects.toThrow(/permission denied/);
      await expect(as(null, `select * from ${t}`)).rejects.toThrow(/permission denied/);
    }
    await expect(as(A, `insert into admins (user_id) values ('${B}')`)).rejects.toThrow(/permission denied/);
    for (const f of ["admin_stats()", "admin_list_users()", "admin_list_orders()", "admin_list_admins()", `admin_adjust_credits('${A}', '${B}', 5, 'x')`, `admin_set_unlimited('${A}', '${B}', 30, 'x')`, `admin_grant('${A}', 'binh@example.com')`, `admin_revoke('${A}', '${B}')`, `admin_set_internal('${A}', '${B}', true)`, `admin_set_order_test('${A}', 1, true)`]) {
      await expect(as(A, `select * from ${f}`)).rejects.toThrow(/permission denied/);
    }
  });

  it("is_admin chỉ đúng với quản trị viên đang đăng nhập", async () => {
    expect(await as(A, "select is_admin() as r")).toEqual([{ r: true }]);
    expect(await as(B, "select is_admin() as r")).toEqual([{ r: false }]);
    await expect(as(null, "select is_admin()")).rejects.toThrow(/permission denied/);
  });

  it("chỉnh lượt: cộng, trừ, không trừ quá số đang có, có nhật ký", async () => {
    expect(await server(`select admin_adjust_credits('${A}', '${B}', 5, 'bù lỗi') as r`)).toEqual([{ r: 6 }]);
    expect(await server(`select admin_adjust_credits('${A}', '${B}', -2, null) as r`)).toEqual([{ r: 4 }]);
    await expect(server(`select admin_adjust_credits('${A}', '${B}', -9, null)`)).rejects.toThrow(/check/);
    await expect(server(`select admin_adjust_credits('${A}', '${B}', 0, null)`)).rejects.toThrow(/invalid_delta/);
    expect(await as(B, "select balance from credit_accounts")).toEqual([{ balance: 4 }]);
    const log = await server("select admin_email, target_email, action, detail, note from admin_audit_log order by created_at");
    expect(log).toEqual([
      { admin_email: "an@example.com", target_email: "binh@example.com", action: "credits", detail: { delta: 5, balance: 6 }, note: "bù lỗi" },
      { admin_email: "an@example.com", target_email: "binh@example.com", action: "credits", detail: { delta: -2, balance: 4 }, note: null },
    ]);
  });

  it("người không phải quản trị viên không ghi được dù gọi qua máy chủ", async () => {
    await expect(server(`select admin_adjust_credits('${B}', '${B}', 99, null)`)).rejects.toThrow(/not_admin/);
    await expect(server(`select admin_grant('${B}', 'binh@example.com')`)).rejects.toThrow(/not_admin/);
    expect(await as(B, "select balance from credit_accounts")).toEqual([{ balance: 1 }]);
  });

  it("gói tháng: gia hạn cộng dồn, hủy về null", async () => {
    await server(`select admin_set_unlimited('${A}', '${B}', 30, null)`);
    const [first] = await server(`select unlimited_until > now() + interval '29 days' and unlimited_until < now() + interval '31 days' as ok from credit_accounts where user_id = '${B}'`);
    expect(first.ok).toBe(true);
    await server(`select admin_set_unlimited('${A}', '${B}', 30, null)`);
    const [second] = await server(`select unlimited_until > now() + interval '59 days' as ok from credit_accounts where user_id = '${B}'`);
    expect(second.ok).toBe(true);
    await server(`select admin_set_unlimited('${A}', '${B}', 0, 'hủy')`);
    expect(await as(B, "select unlimited_until from credit_accounts")).toEqual([{ unlimited_until: null }]);
  });

  it("thêm và gỡ quản trị viên; không tự gỡ quyền mình", async () => {
    expect(await server(`select admin_grant('${A}', '  BINH@example.com ') as r`)).toEqual([{ r: "ok" }]);
    expect(await server(`select admin_grant('${A}', 'binh@example.com') as r`)).toEqual([{ r: "already" }]);
    expect(await server(`select admin_grant('${A}', 'khong-co@example.com') as r`)).toEqual([{ r: "not_found" }]);
    expect(await as(B, "select is_admin() as r")).toEqual([{ r: true }]);
    expect(await server(`select admin_revoke('${A}', '${A}') as r`)).toEqual([{ r: "self" }]);
    expect(await server(`select admin_revoke('${B}', '${A}') as r`)).toEqual([{ r: "ok" }]);
    expect(await server(`select admin_revoke('${B}', '${A}') as r`)).toEqual([{ r: "not_admin" }]);
    expect(await server("select email from admin_list_admins()")).toEqual([{ email: "binh@example.com" }]);
  });

  it("danh sách người dùng: tìm theo email, đếm tổng, tính tiền đã trả", async () => {
    await server(`insert into billing_orders (order_code, user_id, package, amount, status) values (1, '${B}', 'goi-10', 100000, 'paid'), (2, '${B}', 'le-1', 20000, 'pending')`);
    const all = await server("select email, total_count from admin_list_users()");
    expect(all.map((r) => r.email).sort()).toEqual(["an@example.com", "binh@example.com"]);
    expect(Number(all[0].total_count)).toBe(2);
    const [b] = await server("select email, balance, paid_total, paid_count, is_admin from admin_list_users('BINH')");
    expect({ ...b, paid_total: Number(b.paid_total), paid_count: Number(b.paid_count) }).toEqual({ email: "binh@example.com", balance: 1, paid_total: 100000, paid_count: 1, is_admin: false });
    expect(await server("select email from admin_list_users('%')")).toEqual([]);
    const orders = await server("select order_code, email from admin_list_orders('pending')");
    expect(orders.map((o) => ({ ...o, order_code: Number(o.order_code) }))).toEqual([{ order_code: 2, email: "binh@example.com" }]);
    const [s] = await server("select * from admin_stats()");
    expect(Object.fromEntries(Object.entries(s).map(([k, v]) => [k, Number(v)]))).toEqual({ user_count: 2, paid_total: 100000, paid_count: 1, active_unlimited: 0, pending_count: 1 });
  });

  it("tài khoản nội bộ và đơn test không tính vào tổng quan", async () => {
    await server(`insert into billing_orders (order_code, user_id, package, amount, status) values (1, '${A}', 'goi-10', 100000, 'paid'), (2, '${B}', 'le-1', 20000, 'paid'), (3, '${B}', 'goi-10', 100000, 'paid')`);
    const stats = async () => Object.fromEntries(Object.entries((await server("select * from admin_stats()"))[0]).map(([k, v]) => [k, Number(v)]));
    expect(await stats()).toMatchObject({ user_count: 2, paid_total: 220000, paid_count: 3 });

    expect(await server(`select admin_set_internal('${A}', '${A}', true) as r`)).toEqual([{ r: true }]);
    expect(await server(`select admin_set_internal('${A}', '${A}', true) as r`)).toEqual([{ r: false }]);
    expect(await server(`select admin_set_order_test('${A}', 3, true) as r`)).toEqual([{ r: true }]);
    expect(await server(`select admin_set_order_test('${A}', 3, true) as r`)).toEqual([{ r: false }]);
    expect(await stats()).toMatchObject({ user_count: 1, paid_total: 20000, paid_count: 1 });

    const users = await server("select email, is_internal from admin_list_users() order by email");
    expect(users).toEqual([{ email: "an@example.com", is_internal: true }, { email: "binh@example.com", is_internal: false }]);
    const orders = await server("select order_code, is_test, is_internal from admin_list_orders() order by order_code");
    expect(orders.map((o) => ({ ...o, order_code: Number(o.order_code) }))).toEqual([
      { order_code: 1, is_test: false, is_internal: true }, { order_code: 2, is_test: false, is_internal: false }, { order_code: 3, is_test: true, is_internal: false },
    ]);

    await server(`select admin_set_internal('${A}', '${A}', false)`);
    await server(`select admin_set_order_test('${A}', 3, false)`);
    expect(await stats()).toMatchObject({ user_count: 2, paid_total: 220000, paid_count: 3 });
    expect((await server("select action from admin_audit_log where action in ('internal', 'test_order')")).map((r) => r.action).sort()).toEqual(["internal", "internal", "test_order", "test_order"]);
    await expect(server(`select admin_set_internal('${B}', '${B}', true)`)).rejects.toThrow(/not_admin/);
  });
});

describe("Thống kê lượt mở theo module", () => {
  it("đếm lượt và số người theo module, nhiều nhất trước, bỏ tài khoản nội bộ, lọc theo ngày", async () => {
    const C = "cccccccc-0000-4000-8000-000000000003";
    await db.exec(`delete from unlocks; delete from internal_accounts;
      insert into auth.users (id, email) values ('${C}', 'noibo@example.com');
      insert into internal_accounts (user_id) values ('${C}');
      insert into unlocks (user_id, module, fingerprint, via, created_at) values
        ('${A}', 'tarot', '${"1".repeat(64)}', 'credit', now()),
        ('${A}', 'tarot', '${"2".repeat(64)}', 'credit', now()),
        ('${B}', 'tarot', '${"3".repeat(64)}', 'credit', now()),
        ('${B}', 'tu-vi', '${"4".repeat(64)}', 'unlimited', now()),
        ('${A}', 'tu-vi', '${"5".repeat(64)}', 'credit', now() - interval '20 days'),
        ('${A}', 'tu-vi', '${"6".repeat(64)}', 'credit', now() - interval '20 days'),
        ('${A}', 'tu-vi', '${"7".repeat(64)}', 'credit', now() - interval '20 days'),
        ('${C}', 'kinh-dich', '${"8".repeat(64)}', 'credit', now())`);
    const q = async (d: string) => (await db.query<Row>(`select module, unlock_count::int as n, user_count::int as u from admin_unlock_stats(${d})`)).rows;
    expect(await q("null")).toEqual([{ module: "tu-vi", n: 4, u: 2 }, { module: "tarot", n: 3, u: 2 }]);
    expect(await q("7")).toEqual([{ module: "tarot", n: 3, u: 2 }, { module: "tu-vi", n: 1, u: 1 }]);
    for (const u of [null, A]) await expect(as(u, "select * from admin_unlock_stats(null)")).rejects.toThrow(/permission denied/);
  });
});
