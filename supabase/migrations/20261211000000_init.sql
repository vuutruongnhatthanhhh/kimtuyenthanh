-- MỆNH AN – lược đồ khởi tạo. Yêu cầu PostgreSQL 15+ (ON DELETE SET NULL theo cột).
-- File này chỉ tạo mới, không xóa hay sửa bảng nào sẵn có.

-- ---------------------------------------------------------------- Hàm chung
create function public.set_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;

-- ---------------------------------------------------------------- Bảng
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text check (char_length(display_name) <= 60),
  avatar_url text check (char_length(avatar_url) <= 500),
  preferred_locale text not null default 'vi' check (char_length(preferred_locale) <= 10),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.birth_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 60),
  calendar_type text not null check (calendar_type in ('solar', 'lunar')),
  -- Ngày người dùng nhập, theo calendar_type. Giữ nguyên để không mất thông tin tháng nhuận.
  input_year smallint not null check (input_year between 1900 and 2100),
  input_month smallint not null check (input_month between 1 and 12),
  input_day smallint not null check (input_day between 1 and 31),
  is_leap_month boolean not null default false,
  -- Ngày dương lịch tương ứng, dùng để sắp xếp và tìm kiếm.
  birth_date date not null,
  birth_time time,
  birth_place text check (char_length(birth_place) <= 120),
  timezone text not null check (char_length(timezone) <= 64),
  gender_for_calculation text not null check (gender_for_calculation in ('nam', 'nu')),
  calculation_options jsonb not null default '{}' check (jsonb_typeof(calculation_options) = 'object'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, user_id)
);

create table public.astrology_charts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  birth_profile_id uuid,
  chart_type text not null check (chart_type in ('tu-vi')),
  input_snapshot jsonb not null,
  calculation_result jsonb not null check (pg_column_size(calculation_result) < 500000),
  calculation_version text not null,
  knowledge_version text not null,
  school text not null,
  input_hash text not null check (input_hash ~ '^[0-9a-f]{64}$'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, user_id),
  unique (user_id, input_hash),
  -- Khóa ngoại kép: không thể gắn lá số vào hồ sơ của người khác.
  foreign key (birth_profile_id, user_id) references public.birth_profiles (id, user_id)
    on delete set null (birth_profile_id)
);

create table public.interpretation_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  chart_id uuid not null,
  report_type text not null,
  report_content jsonb not null check (pg_column_size(report_content) < 1000000),
  report_version text not null,
  knowledge_version text not null,
  status text not null default 'completed' check (status in ('draft', 'completed', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  -- Mỗi lá số có tối đa một báo cáo mỗi loại.
  unique (chart_id, report_type),
  foreign key (chart_id, user_id) references public.astrology_charts (id, user_id) on delete cascade
);

create table public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  name text not null,
  description text not null default '',
  category text not null check (category in ('huyen-hoc', 'phong-thuy', 'tien-ich', 'cua-hang')),
  icon text,
  status text not null default 'coming_soon' check (status in ('active', 'coming_soon', 'disabled')),
  display_order integer not null default 0,
  is_featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_consents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  consent_type text not null check (char_length(consent_type) <= 60),
  policy_version text not null check (char_length(policy_version) <= 30),
  granted boolean not null,
  created_at timestamptz not null default now(),
  revoked_at timestamptz
);

create table public.account_deletion_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------- Index
-- astrology_charts(user_id) đã được unique (user_id, input_hash) phủ.
create index birth_profiles_user_idx on public.birth_profiles (user_id, created_at desc);
create index astrology_charts_user_idx on public.astrology_charts (user_id, created_at desc);
create index astrology_charts_profile_idx on public.astrology_charts (birth_profile_id, user_id);
create index interpretation_reports_chart_idx on public.interpretation_reports (chart_id, user_id);
create index interpretation_reports_user_idx on public.interpretation_reports (user_id);
create index user_consents_user_idx on public.user_consents (user_id);

-- ---------------------------------------------------------------- Trigger
create trigger profiles_updated_at before update on public.profiles for each row execute function public.set_updated_at();
create trigger birth_profiles_updated_at before update on public.birth_profiles for each row execute function public.set_updated_at();
create trigger astrology_charts_updated_at before update on public.astrology_charts for each row execute function public.set_updated_at();
create trigger interpretation_reports_updated_at before update on public.interpretation_reports for each row execute function public.set_updated_at();
create trigger services_updated_at before update on public.services for each row execute function public.set_updated_at();

-- Tạo profile trống khi có tài khoản mới. Không chép metadata do người dùng tự khai.
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id) values (new.id) on conflict (id) do nothing;
  return new;
end $$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------- RLS
alter table public.profiles enable row level security;
alter table public.birth_profiles enable row level security;
alter table public.astrology_charts enable row level security;
alter table public.interpretation_reports enable row level security;
alter table public.services enable row level security;
alter table public.user_consents enable row level security;
alter table public.account_deletion_requests enable row level security;

-- Supabase mặc định cấp rộng quyền cho anon/authenticated; thu hồi rồi cấp đúng phần cần.
revoke all on public.profiles, public.birth_profiles, public.astrology_charts, public.interpretation_reports,
  public.services, public.user_consents, public.account_deletion_requests from anon, authenticated;

grant select, insert, update on public.profiles to authenticated;
grant select, insert, update, delete on public.birth_profiles to authenticated;
-- Lá số và báo cáo là bản chụp tại thời điểm lập: được tạo, đọc, xóa nhưng không sửa.
grant select, insert, delete on public.astrology_charts, public.interpretation_reports to authenticated;
grant select on public.services to anon, authenticated;
-- Sổ đồng ý chỉ ghi thêm và đánh dấu rút lại, không xóa.
grant select, insert on public.user_consents to authenticated;
grant update (revoked_at) on public.user_consents to authenticated;
grant select, insert on public.account_deletion_requests to authenticated;

create policy "profiles: đọc của mình" on public.profiles for select to authenticated using ((select auth.uid()) = id);
create policy "profiles: tạo của mình" on public.profiles for insert to authenticated with check ((select auth.uid()) = id);
create policy "profiles: sửa của mình" on public.profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

create policy "birth_profiles: đọc của mình" on public.birth_profiles for select to authenticated using ((select auth.uid()) = user_id);
create policy "birth_profiles: tạo của mình" on public.birth_profiles for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "birth_profiles: sửa của mình" on public.birth_profiles for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "birth_profiles: xóa của mình" on public.birth_profiles for delete to authenticated using ((select auth.uid()) = user_id);

create policy "charts: đọc của mình" on public.astrology_charts for select to authenticated using ((select auth.uid()) = user_id);
create policy "charts: tạo của mình" on public.astrology_charts for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "charts: xóa của mình" on public.astrology_charts for delete to authenticated using ((select auth.uid()) = user_id);

create policy "reports: đọc của mình" on public.interpretation_reports for select to authenticated using ((select auth.uid()) = user_id);
create policy "reports: tạo của mình" on public.interpretation_reports for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "reports: xóa của mình" on public.interpretation_reports for delete to authenticated using ((select auth.uid()) = user_id);

create policy "services: ai cũng đọc được" on public.services for select to anon, authenticated using (status <> 'disabled');

create policy "consents: đọc của mình" on public.user_consents for select to authenticated using ((select auth.uid()) = user_id);
create policy "consents: tạo của mình" on public.user_consents for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "consents: rút lại của mình" on public.user_consents for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create policy "deletion: đọc của mình" on public.account_deletion_requests for select to authenticated using ((select auth.uid()) = user_id);
create policy "deletion: tạo của mình" on public.account_deletion_requests for insert to authenticated with check ((select auth.uid()) = user_id);
