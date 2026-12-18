-- Bỏ chức năng lưu lá số Tử Vi. Kết quả nay luôn được tính lại từ Hồ sơ, không lưu bản chụp.
-- Xóa hai bảng không còn dùng: interpretation_reports (báo cáo gắn với lá số) rồi astrology_charts (lá số đã lưu).
-- Chính sách RLS, trigger và chỉ mục của hai bảng được xóa theo bảng.
-- Không dùng CASCADE: nếu còn đối tượng nào khác phụ thuộc, lệnh sẽ báo lỗi và dừng thay vì xóa lan.
-- CẢNH BÁO: dữ liệu trong hai bảng mất vĩnh viễn. Kiểm tra trước bằng:
--   select count(*) from public.astrology_charts;  select count(*) from public.interpretation_reports;

drop table if exists public.interpretation_reports;
drop table if exists public.astrology_charts;
