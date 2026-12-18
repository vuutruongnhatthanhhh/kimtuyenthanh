-- Đánh dấu tài khoản nội bộ và đơn test để không tính vào số liệu Tổng quan của trang quản trị.
-- Chỉ thêm cột, bảng, hàm. Không sửa hay xóa dữ liệu: đơn cũ mặc định là đơn thật, tài khoản cũ mặc định không phải nội bộ.
-- Hai hàm danh sách được tạo lại vì thêm cột trả về (Postgres không cho đổi kiểu trả về bằng create or replace).

-- ---------------------------------------------------------------- Cột và bảng
alter table public.billing_orders add column is_test boolean not null default false;

create table public.internal_accounts (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  created_by uuid references auth.users (id) on delete set null
);
alter table public.internal_accounts enable row level security;
revoke all on public.internal_accounts from anon, authenticated;

alter table public.admin_audit_log drop constraint admin_audit_log_action_check;
alter table public.admin_audit_log add constraint admin_audit_log_action_check
  check (action in ('credits', 'unlimited', 'grant_admin', 'revoke_admin', 'internal', 'test_order'));

-- ---------------------------------------------------------------- Tổng quan: bỏ tài khoản nội bộ và đơn test
-- Đơn của tài khoản nội bộ cũng không tính, kể cả khi chưa đánh dấu là đơn test.
create or replace function public.admin_stats()
returns table (user_count bigint, paid_total bigint, paid_count bigint, active_unlimited bigint, pending_count bigint)
language sql stable security definer set search_path = '' as $$
  with real_orders as (
    select o.* from public.billing_orders o
    where not o.is_test and not exists (select 1 from public.internal_accounts i where i.user_id = o.user_id)
  )
  select
    (select count(*) from auth.users u where not exists (select 1 from public.internal_accounts i where i.user_id = u.id)),
    (select coalesce(sum(amount), 0)::bigint from real_orders where status = 'paid'),
    (select count(*) from real_orders where status = 'paid'),
    (select count(*) from public.credit_accounts c where c.unlimited_until > now() and not exists (select 1 from public.internal_accounts i where i.user_id = c.user_id)),
    (select count(*) from real_orders where status = 'pending');
$$;

-- ---------------------------------------------------------------- Danh sách: thêm cột is_internal / is_test
drop function public.admin_list_users(text, uuid, integer, integer);
create function public.admin_list_users(p_search text default null, p_user uuid default null, p_limit integer default 50, p_offset integer default 0)
returns table (
  id uuid, email text, created_at timestamptz, last_sign_in_at timestamptz, email_confirmed_at timestamptz,
  balance integer, unlimited_until timestamptz, paid_total bigint, paid_count bigint, unlock_count bigint,
  is_admin boolean, is_internal boolean, total_count bigint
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
    exists (select 1 from public.internal_accounts i where i.user_id = b.uid),
    count(*) over ()
  from base b left join public.credit_accounts c on c.user_id = b.uid
  order by b.ucreated desc, b.uid
  limit least(greatest(coalesce(p_limit, 50), 1), 200) offset greatest(coalesce(p_offset, 0), 0);
$$;

drop function public.admin_list_orders(text, uuid, text, integer, integer);
create function public.admin_list_orders(p_status text default null, p_user uuid default null, p_search text default null, p_limit integer default 50, p_offset integer default 0)
returns table (
  order_code bigint, user_id uuid, email text, package text, amount integer, status text,
  created_at timestamptz, paid_at timestamptz, is_test boolean, is_internal boolean, total_count bigint
)
language sql stable security definer set search_path = '' as $$
  select o.order_code, o.user_id, u.email::text, o.package, o.amount, o.status, o.created_at, o.paid_at, o.is_test,
    exists (select 1 from public.internal_accounts i where i.user_id = o.user_id),
    count(*) over ()
  from public.billing_orders o left join auth.users u on u.id = o.user_id
  where (coalesce(p_status, '') = '' or o.status = p_status)
    and (p_user is null or o.user_id = p_user)
    and (coalesce(p_search, '') = '' or u.email ilike '%' || replace(replace(replace(p_search, '\', '\\'), '%', '\%'), '_', '\_') || '%' or o.order_code::text = p_search)
  order by o.created_at desc, o.order_code desc
  limit least(greatest(coalesce(p_limit, 50), 1), 200) offset greatest(coalesce(p_offset, 0), 0);
$$;

-- ---------------------------------------------------------------- Đánh dấu (chỉ máy chủ, có nhật ký)
create function public.admin_set_internal(p_admin uuid, p_user uuid, p_internal boolean) returns boolean
language plpgsql security definer set search_path = '' as $$
declare
  admin_email text := public.admin_assert(p_admin);
  target text;
begin
  select email::text into target from auth.users where id = p_user;
  if not found then raise exception 'user_not_found'; end if;
  if p_internal then
    insert into public.internal_accounts (user_id, created_by) values (p_user, p_admin) on conflict (user_id) do nothing;
  else
    delete from public.internal_accounts where user_id = p_user;
  end if;
  if not found then return false; end if;
  insert into public.admin_audit_log (admin_id, admin_email, target_user_id, target_email, action, detail)
  values (p_admin, admin_email, p_user, target, 'internal', jsonb_build_object('internal', p_internal));
  return true;
end $$;

create function public.admin_set_order_test(p_admin uuid, p_order bigint, p_test boolean) returns boolean
language plpgsql security definer set search_path = '' as $$
declare
  admin_email text := public.admin_assert(p_admin);
  o public.billing_orders%rowtype;
  target text;
begin
  update public.billing_orders set is_test = p_test where order_code = p_order and is_test <> p_test returning * into o;
  if not found then return false; end if;
  select email::text into target from auth.users where id = o.user_id;
  insert into public.admin_audit_log (admin_id, admin_email, target_user_id, target_email, action, detail)
  values (p_admin, admin_email, o.user_id, target, 'test_order', jsonb_build_object('order_code', p_order, 'test', p_test));
  return true;
end $$;

revoke execute on function
  public.admin_list_users(text, uuid, integer, integer), public.admin_list_orders(text, uuid, text, integer, integer),
  public.admin_set_internal(uuid, uuid, boolean), public.admin_set_order_test(uuid, bigint, boolean)
from public, anon, authenticated;
grant execute on function
  public.admin_list_users(text, uuid, integer, integer), public.admin_list_orders(text, uuid, text, integer, integer),
  public.admin_set_internal(uuid, uuid, boolean), public.admin_set_order_test(uuid, bigint, boolean)
to service_role;
