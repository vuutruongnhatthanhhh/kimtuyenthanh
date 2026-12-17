-- Lượt xem, gói tháng, đơn thanh toán payOS và các kết quả đã mở.
-- Chỉ THÊM bảng và hàm mới, không sửa hay xóa dữ liệu cũ.
-- Người dùng chỉ được ĐỌC dữ liệu của mình; mọi thay đổi số lượt đi qua hàm security definer.

-- ---------------------------------------------------------------- Bảng
create table public.credit_accounts (
  user_id uuid primary key references auth.users (id) on delete cascade,
  balance integer not null default 0 check (balance >= 0),
  unlimited_until timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger credit_accounts_updated_at before update on public.credit_accounts for each row execute function public.set_updated_at();

create table public.billing_orders (
  order_code bigint primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  package text not null check (package in ('le-1', 'goi-10', 'thang')),
  amount integer not null check (amount > 0),
  status text not null default 'pending' check (status in ('pending', 'paid', 'canceled')),
  created_at timestamptz not null default now(),
  paid_at timestamptz
);
create index billing_orders_user_idx on public.billing_orders (user_id, created_at desc);

create table public.unlocks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  module text not null check (char_length(module) <= 40),
  -- HMAC do máy chủ tính từ dữ liệu đã nhập; không lưu ngày sinh hay tên.
  fingerprint text not null check (char_length(fingerprint) = 64),
  via text not null check (via in ('credit', 'unlimited')),
  created_at timestamptz not null default now(),
  unique (user_id, module, fingerprint)
);

-- ---------------------------------------------------------------- RLS: chỉ đọc của mình
alter table public.credit_accounts enable row level security;
alter table public.billing_orders enable row level security;
alter table public.unlocks enable row level security;
revoke all on public.credit_accounts, public.billing_orders, public.unlocks from anon, authenticated;
grant select on public.credit_accounts, public.billing_orders, public.unlocks to authenticated;
create policy "credits: đọc của mình" on public.credit_accounts for select to authenticated using ((select auth.uid()) = user_id);
create policy "orders: đọc của mình" on public.billing_orders for select to authenticated using ((select auth.uid()) = user_id);
create policy "unlocks: đọc của mình" on public.unlocks for select to authenticated using ((select auth.uid()) = user_id);

-- ---------------------------------------------------------------- Tặng 1 lượt khi đăng ký
create function public.grant_welcome_credit() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.credit_accounts (user_id, balance) values (new.id, 1) on conflict (user_id) do nothing;
  return new;
end $$;
revoke execute on function public.grant_welcome_credit() from public, anon, authenticated;
create trigger on_auth_user_created_credit after insert on auth.users for each row execute function public.grant_welcome_credit();

-- Tài khoản đã có từ trước cũng được 1 lượt.
insert into public.credit_accounts (user_id, balance) select id, 1 from auth.users on conflict (user_id) do nothing;

-- ---------------------------------------------------------------- Mở một kết quả (người dùng gọi)
-- Đã mở trước đó: không trừ. Còn gói tháng: ghi nhận, không trừ. Còn lượt: trừ 1. Hết: báo hết lượt.
create function public.spend_unlock(p_module text, p_fingerprint text) returns text
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  acc public.credit_accounts%rowtype;
begin
  if uid is null then return 'guest'; end if;
  if p_module is null or char_length(p_module) > 40 or p_fingerprint !~ '^[0-9a-f]{64}$' then return 'invalid'; end if;
  if exists (select 1 from public.unlocks where user_id = uid and module = p_module and fingerprint = p_fingerprint) then return 'already'; end if;

  insert into public.credit_accounts (user_id, balance) values (uid, 0) on conflict (user_id) do nothing;
  select * into acc from public.credit_accounts where user_id = uid for update;

  if acc.unlimited_until is not null and acc.unlimited_until > now() then
    insert into public.unlocks (user_id, module, fingerprint, via) values (uid, p_module, p_fingerprint, 'unlimited') on conflict do nothing;
    return 'unlimited';
  end if;
  if acc.balance > 0 then
    update public.credit_accounts set balance = balance - 1 where user_id = uid;
    insert into public.unlocks (user_id, module, fingerprint, via) values (uid, p_module, p_fingerprint, 'credit');
    return 'credit';
  end if;
  return 'no_credit';
end $$;
revoke execute on function public.spend_unlock(text, text) from public, anon;
grant execute on function public.spend_unlock(text, text) to authenticated;

-- ---------------------------------------------------------------- Ghi nhận đơn đã thanh toán (chỉ máy chủ)
-- Chỉ đơn đang 'pending' mới được cộng, nên webhook và trang kết quả cùng gọi cũng chỉ cộng một lần.
create function public.grant_order(p_order_code bigint) returns boolean
language plpgsql security definer set search_path = '' as $$
declare
  o public.billing_orders%rowtype;
begin
  update public.billing_orders set status = 'paid', paid_at = now()
  where order_code = p_order_code and status = 'pending'
  returning * into o;
  if not found then return false; end if;

  insert into public.credit_accounts (user_id, balance) values (o.user_id, 0) on conflict (user_id) do nothing;
  if o.package = 'thang' then
    update public.credit_accounts
    set unlimited_until = greatest(coalesce(unlimited_until, now()), now()) + interval '30 days'
    where user_id = o.user_id;
  else
    update public.credit_accounts
    set balance = balance + case o.package when 'goi-10' then 10 else 1 end
    where user_id = o.user_id;
  end if;
  return true;
end $$;
revoke execute on function public.grant_order(bigint) from public, anon, authenticated;
grant execute on function public.grant_order(bigint) to service_role;
