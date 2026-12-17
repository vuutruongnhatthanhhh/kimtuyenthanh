# Kết nối Supabase

Website chạy được khi chưa có Supabase; lúc đó chỉ thiếu tài khoản và lưu trữ. Làm theo các bước sau để bật.
Tất cả lệnh chạy tại thư mục gốc dự án. Lệnh dùng `npx supabase` nên không cần cài sẵn CLI.

## Tạo project và lấy key

1. Vào https://supabase.com/dashboard, chọn **New project**.
2. Chọn khu vực gần người dùng, ví dụ Singapore. Lưu mật khẩu database vào trình quản lý mật khẩu; không gửi cho ai và không ghi vào mã nguồn.
3. Lấy **Project URL** ở mục *Connect* hoặc *Project Settings → Data API*.
4. Lấy **Publishable key** (`sb_publishable_…`) ở *Project Settings → API Keys*. Project cũ dùng `anon` key cũng được. Không cần secret key hay service role key.

## Cấu hình máy phát triển

5. Sao chép file mẫu: `cp .env.example .env.local`. File này đã nằm trong `.gitignore`.
6. Điền `NEXT_PUBLIC_SUPABASE_URL` và `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (hoặc `NEXT_PUBLIC_SUPABASE_ANON_KEY`).
7. Tắt rồi chạy lại `npm run dev`, vì biến `NEXT_PUBLIC_*` được nhúng lúc khởi động.

## Tạo bảng

Migration chỉ tạo mới, không xóa gì. Vẫn nên sao lưu nếu project đã có dữ liệu. Nếu đã có bảng trùng tên, lệnh sẽ báo lỗi và dừng.

8. `npx supabase init` (nếu chưa có `supabase/config.toml`), rồi `npx supabase login`.
9. `npx supabase link --project-ref <mã-project>` (mã nằm trong URL của project).
10. Xem trước: `npx supabase db push --dry-run`.
11. Áp dụng: `npx supabase db push --include-seed`.
    Cách khác không dùng CLI: mở **SQL Editor**, chạy lần lượt `supabase/migrations/20261211000000_init.sql` rồi `supabase/seed.sql`.
    **Không chạy** `supabase db reset --linked`: lệnh đó xóa sạch database.

## Đăng nhập

12. *Authentication → URL Configuration*: đặt **Site URL** là địa chỉ website, thêm vào **Redirect URLs** `http://localhost:3000/**` và `https://<tên-miền>/**`.
13. *Authentication → Sign In / Providers → Email*: bật **Confirm email**; độ dài mật khẩu tối thiểu 8. Nên bật bảo vệ mật khẩu bị lộ nếu gói cước có.
14. Email do website tự gửi bằng nodemailer, **không dùng email của Supabase** (giống dự án TJDiscipline):
    - Server gọi `auth.admin.generateLink` (type `signup` hoặc `recovery`) để lấy `hashed_token`. Supabase không gửi thư nào.
    - Website gửi thư (mẫu ở `src/lib/mail/templates.ts`) với liên kết `/auth/confirm?token_hash=…&type=…&tiep=…`. Trang này gọi `verifyOtp` rồi chuyển tới hồ sơ hoặc trang đặt lại mật khẩu. Liên kết mở được trên mọi thiết bị.
    - Cần trong `.env` (chỉ phía server, không đặt tiền tố NEXT_PUBLIC): `SUPABASE_SECRET_KEY` hoặc `SUPABASE_SERVICE_ROLE_KEY`, và `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`. Thiếu một trong hai nhóm này thì đăng ký và quên mật khẩu báo "chưa được cấu hình", website vẫn build và chạy.
    - Key đặc quyền chỉ dùng cho `generateLink` (`src/lib/supabase/admin.ts`). Mọi truy vấn dữ liệu vẫn đi qua phiên người dùng và RLS.
    - Gmail: `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=587`, `SMTP_PASS` là App Password (mật khẩu ứng dụng), không phải mật khẩu đăng nhập Gmail.

## Kiểm tra và đưa lên production

15. Kiểm tra trên project thật:
    - *Advisors → Security* không báo bảng thiếu RLS.
    - Đăng ký hai tài khoản A và B. A tạo một hồ sơ. B mở `/ho-so-cua-toi/<id hồ sơ của A>` phải nhận trang không tìm thấy.
    - Xóa lá số, đặt lại mật khẩu, yêu cầu xóa tài khoản đều hoạt động.
    - Sinh lại kiểu dữ liệu: `npx supabase gen types typescript --linked > src/types/database.types.ts`, rồi chạy `npm run typecheck`.
16. Trên dịch vụ hosting, điền cùng các biến ở bước 6 và `NEXT_PUBLIC_APP_URL=https://<tên-miền>`, **sau đó build lại**.

## Xử lý yêu cầu xóa tài khoản

Khi người dùng yêu cầu, ứng dụng xóa ngay hồ sơ và lá số rồi ghi một dòng vào `account_deletion_requests`. Quản trị viên xóa tài khoản ở *Authentication → Users*; mọi dữ liệu còn lại tự xóa theo. Bước này hiện làm thủ công vì cần quyền quản trị mà website cố ý không giữ.
