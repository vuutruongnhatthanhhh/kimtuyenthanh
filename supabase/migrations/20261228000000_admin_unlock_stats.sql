-- Thống kê lượt mở kết quả theo từng module cho trang quản trị, đọc từ bảng unlocks có sẵn.
-- Chỉ trả về con số tổng theo module (số lượt mở, số người mở), không trả về ai đã mở module nào.
-- Không tính tài khoản nội bộ, giống số liệu ở trang Tổng quan. Chỉ thêm hàm mới, không sửa dữ liệu.

create function public.admin_unlock_stats(p_days integer default null)
returns table (module text, unlock_count bigint, user_count bigint)
language sql stable security definer set search_path = '' as $$
  select l.module, count(*), count(distinct l.user_id)
  from public.unlocks l
  where not exists (select 1 from public.internal_accounts i where i.user_id = l.user_id)
    and (p_days is null or l.created_at >= ((now() at time zone 'Asia/Ho_Chi_Minh')::date - (p_days - 1)) at time zone 'Asia/Ho_Chi_Minh')
  group by l.module
  order by 2 desc, 3 desc, 1;
$$;

revoke execute on function public.admin_unlock_stats(integer) from public, anon, authenticated;
grant execute on function public.admin_unlock_stats(integer) to service_role;
