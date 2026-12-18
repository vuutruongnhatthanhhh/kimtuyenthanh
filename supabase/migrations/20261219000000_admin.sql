-- Trang quản trị: xem người dùng, lượt, gói tháng, đơn thanh toán; chỉnh lượt / gói tháng; thêm, bớt quản trị viên.
-- Chỉ THÊM bảng và hàm mới, không sửa hay xóa dữ liệu cũ.
-- Trình duyệt không đọc được hai bảng mới. Mọi thao tác quản trị đi qua hàm security definer
-- chỉ service_role gọi được; máy chủ chỉ gọi sau khi đã kiểm tra người đăng nhập là quản trị viên,
-- và chính các hàm ghi cũng kiểm tra lại p_admin có trong bảng admins.

-- ---------------------------------------------------------------- Bảng
create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  created_by uuid references auth.users (id) on delete set null
);

-- Nhật ký mọi thay đổi do quản trị viên làm. Giữ lại email để còn đọc được khi tài khoản đã bị xóa.
create table public.admin_audit_log (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid references auth.users (id) on delete set null,
  admin_email text,
  target_user_id uuid references auth.users (id) on delete set null,
  target_email text,
  action text not null check (action in ('credits', 'unlimited', 'grant_admin', 'revoke_admin')),
  detail jsonb not null default '{}',
  note text check (char_length(note) <= 300),
  created_at timestamptz not null default now()
);
create index admin_audit_log_target_idx on public.admin_audit_log (target_user_id, created_at desc);

alter table public.admins enable row level security;
alter table public.admin_audit_log enable row level security;
revoke all on public.admins, public.admin_audit_log from anon, authenticated;

-- ---------------------------------------------------------------- Người đang đăng nhập có phải quản trị viên
create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- ---------------------------------------------------------------- Đọc (chỉ máy chủ)
create function public.admin_stats()
returns table (user_count bigint, paid_total bigint, paid_count bigint, active_unlimited bigint, pending_count bigint)
language sql stable security definer set search_path = '' as $$
  select
    (select count(*) from auth.users),
    (select coalesce(sum(amount), 0)::bigint from public.billing_orders where status = 'paid'),
    (select count(*) from public.billing_orders where status = 'paid'),
    (select count(*) from public.credit_accounts where unlimited_until > now()),
    (select count(*) from public.billing_orders where status = 'pending');
$$;

-- Tìm theo một phần email. p_user để lấy đúng một người. total_count là tổng số dòng khớp (để phân trang).
create function public.admin_list_users(p_search text default null, p_user uuid default null, p_limit integer default 50, p_offset integer default 0)
returns table (
  id uuid, email text, created_at timestamptz, last_sign_in_at timestamptz, email_confirmed_at timestamptz,
  balance integer, unlimited_until timestamptz, paid_total bigint, paid_count bigint, unlock_count bigint,
  is_admin boolean, total_count bigint
)
language sql stable security definer set search_path = '' as $$
  with base as (
    select u.id as uid, u.email::text as uemail, u.created_at as ucreated, u.last_sign_in_at as ulast, u.email_confirmed_at as uconfirmed
    from auth.users u
    where (p_user is null or u.id = p_user)
      and (coalesce(p_search, '') = '' or u.email ilike '%' || replace(replace(replace(p_search, '\', '\\'), '%', '\%'), '_', '\_') || '%')
  )
  select b.uid, b.uemail, b.ucreated, b.ulast, b.uconfirmed,
    coalesce(c.balance, 0), c.unlimited_until,
    (select coalesce(sum(o.amount), 0)::bigint from public.billing_orders o where o.user_id = b.uid and o.status = 'paid'),
    (select count(*) from public.billing_orders o where o.user_id = b.uid and o.status = 'paid'),
    (select count(*) from public.unlocks l where l.user_id = b.uid),
    exists (select 1 from public.admins a where a.user_id = b.uid),
    count(*) over ()
  from base b left join public.credit_accounts c on c.user_id = b.uid
  order by b.ucreated desc, b.uid
  limit least(greatest(coalesce(p_limit, 50), 1), 200) offset greatest(coalesce(p_offset, 0), 0);
$$;

create function public.admin_list_orders(p_status text default null, p_user uuid default null, p_search text default null, p_limit integer default 50, p_offset integer default 0)
returns table (
  order_code bigint, user_id uuid, email text, package text, amount integer, status text,
  created_at timestamptz, paid_at timestamptz, total_count bigint
)
language sql stable security definer set search_path = '' as $$
  select o.order_code, o.user_id, u.email::text, o.package, o.amount, o.status, o.created_at, o.paid_at, count(*) over ()
  from public.billing_orders o left join auth.users u on u.id = o.user_id
  where (coalesce(p_status, '') = '' or o.status = p_status)
    and (p_user is null or o.user_id = p_user)
    and (coalesce(p_search, '') = '' or u.email ilike '%' || replace(replace(replace(p_search, '\', '\\'), '%', '\%'), '_', '\_') || '%' or o.order_code::text = p_search)
  order by o.created_at desc, o.order_code desc
  limit least(greatest(coalesce(p_limit, 50), 1), 200) offset greatest(coalesce(p_offset, 0), 0);
$$;

create function public.admin_list_admins()
returns table (user_id uuid, email text, created_at timestamptz, created_by_email text)
language sql stable security definer set search_path = '' as $$
  select a.user_id, u.email::text, a.created_at, c.email::text
  from public.admins a
  join auth.users u on u.id = a.user_id
  left join auth.users c on c.id = a.created_by
  order by a.created_at;
$$;

-- ---------------------------------------------------------------- Ghi (chỉ máy chủ, có nhật ký)
create function public.admin_assert(p_admin uuid) returns text
language plpgsql stable security definer set search_path = '' as $$
declare
  e text;
begin
  select u.email::text into e from public.admins a join auth.users u on u.id = a.user_id where a.user_id = p_admin;
  if not found then raise exception 'not_admin'; end if;
  return e;
end $$;

-- Cộng (số dương) hoặc trừ (số âm) lượt. Trừ quá số đang có thì báo lỗi, không ghi gì.
create function public.admin_adjust_credits(p_admin uuid, p_user uuid, p_delta integer, p_note text) returns integer
language plpgsql security definer set search_path = '' as $$
declare
  admin_email text := public.admin_assert(p_admin);
  target text;
  new_balance integer;
begin
  if p_delta is null or p_delta = 0 or abs(p_delta) > 10000 then raise exception 'invalid_delta'; end if;
  select email::text into target from auth.users where id = p_user;
  if not found then raise exception 'user_not_found'; end if;
  insert into public.credit_accounts (user_id, balance) values (p_user, 0) on conflict (user_id) do nothing;
  update public.credit_accounts set balance = balance + p_delta where user_id = p_user returning balance into new_balance;
  insert into public.admin_audit_log (admin_id, admin_email, target_user_id, target_email, action, detail, note)
  values (p_admin, admin_email, p_user, target, 'credits', jsonb_build_object('delta', p_delta, 'balance', new_balance), nullif(trim(p_note), ''));
  return new_balance;
end $$;

-- p_days > 0: gia hạn thêm từng ấy ngày (tính từ hạn hiện tại nếu còn, không thì từ bây giờ). p_days = 0: hủy gói tháng.
create function public.admin_set_unlimited(p_admin uuid, p_user uuid, p_days integer, p_note text) returns timestamptz
language plpgsql security definer set search_path = '' as $$
declare
  admin_email text := public.admin_assert(p_admin);
  target text;
  before_until timestamptz;
  new_until timestamptz;
begin
  if p_days is null or p_days < 0 or p_days > 3650 then raise exception 'invalid_days'; end if;
  select email::text into target from auth.users where id = p_user;
  if not found then raise exception 'user_not_found'; end if;
  insert into public.credit_accounts (user_id, balance) values (p_user, 0) on conflict (user_id) do nothing;
  select unlimited_until into before_until from public.credit_accounts where user_id = p_user for update;
  new_until := case when p_days = 0 then null else greatest(coalesce(before_until, now()), now()) + make_interval(days => p_days) end;
  update public.credit_accounts set unlimited_until = new_until where user_id = p_user;
  insert into public.admin_audit_log (admin_id, admin_email, target_user_id, target_email, action, detail, note)
  values (p_admin, admin_email, p_user, target, 'unlimited', jsonb_build_object('days', p_days, 'before', before_until, 'after', new_until), nullif(trim(p_note), ''));
  return new_until;
end $$;

-- Kết quả: 'ok' | 'not_found' (chưa có tài khoản với email này) | 'already'.
create function public.admin_grant(p_admin uuid, p_email text) returns text
language plpgsql security definer set search_path = '' as $$
declare
  admin_email text := public.admin_assert(p_admin);
  target uuid;
  target_email text;
begin
  select id, email::text into target, target_email from auth.users where lower(email) = lower(trim(p_email)) limit 1;
  if not found then return 'not_found'; end if;
  insert into public.admins (user_id, created_by) values (target, p_admin) on conflict (user_id) do nothing;
  if not found then return 'already'; end if;
  insert into public.admin_audit_log (admin_id, admin_email, target_user_id, target_email, action)
  values (p_admin, admin_email, target, target_email, 'grant_admin');
  return 'ok';
end $$;

-- Kết quả: 'ok' | 'self' (không tự gỡ quyền mình, nên luôn còn ít nhất một quản trị viên) | 'not_admin'.
create function public.admin_revoke(p_admin uuid, p_user uuid) returns text
language plpgsql security definer set search_path = '' as $$
declare
  admin_email text := public.admin_assert(p_admin);
  target_email text;
begin
  if p_user = p_admin then return 'self'; end if;
  select email::text into target_email from auth.users where id = p_user;
  delete from public.admins where user_id = p_user;
  if not found then return 'not_admin'; end if;
  insert into public.admin_audit_log (admin_id, admin_email, target_user_id, target_email, action)
  values (p_admin, admin_email, p_user, target_email, 'revoke_admin');
  return 'ok';
end $$;

revoke execute on function
  public.admin_stats(), public.admin_list_users(text, uuid, integer, integer), public.admin_list_orders(text, uuid, text, integer, integer),
  public.admin_list_admins(), public.admin_assert(uuid), public.admin_adjust_credits(uuid, uuid, integer, text),
  public.admin_set_unlimited(uuid, uuid, integer, text), public.admin_grant(uuid, text), public.admin_revoke(uuid, uuid)
from public, anon, authenticated;
grant execute on function
  public.admin_stats(), public.admin_list_users(text, uuid, integer, integer), public.admin_list_orders(text, uuid, text, integer, integer),
  public.admin_list_admins(), public.admin_adjust_credits(uuid, uuid, integer, text),
  public.admin_set_unlimited(uuid, uuid, integer, text), public.admin_grant(uuid, text), public.admin_revoke(uuid, uuid)
to service_role;

-- ---------------------------------------------------------------- Quản trị viên đầu tiên
-- Tài khoản phải đăng ký trước. Nếu chưa có, câu lệnh không làm gì: đăng ký xong thì chạy lại riêng dòng này.
insert into public.admins (user_id)
select id from auth.users where lower(email) = 'vuutruongnhatthanh@gmail.com'
on conflict (user_id) do nothing;
