# Lộ trình

## Trước khi mở cho khách

1. Kết nối Supabase theo [supabase-setup.md](supabase-setup.md) và kiểm tra trên project thật.
2. Chuyên gia thẩm định nội dung luận giải, theo [knowledge-sources.md](knowledge-sources.md).
3. Luật sư rà soát điều khoản và chính sách bảo mật; bổ sung thông tin pháp nhân và cách liên hệ ở `src/config/legal.ts`.
4. Cấu hình tên miền, SMTP, giới hạn tần suất dùng chung.

## Tử Vi giai đoạn 2

Bảng miếu hãm, đại vận và lưu niên, xuất PDF, các sao còn thiếu.

## Các module tiếp theo

Thứ tự đề xuất theo phần dùng lại được: Lịch vạn niên (đã có bộ lịch), Tình duyên (so hai lá số), Bát Tự (cần thêm tiết khí), Thần số học, rồi các module còn lại. Để mở một module: tạo `src/modules/<tên>`, trang trong `src/app/<slug>`, đổi `status` ở `src/config/services.ts` và `supabase/seed.sql`.

## Cần quyết định kinh doanh

Cửa hàng, Premium và thanh toán; Trợ lý AI (chi phí, và việc gửi dữ liệu ngày sinh ra bên thứ ba cần người dùng đồng ý).
