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
    Cách khác không dùng CLI: mở **SQL Editor**, chạy lần lượt các file trong `supabase/migrations/` theo thứ tự tên (trong đó có `20261217000000_billing.sql` cho lượt xem và thanh toán), rồi `supabase/seed.sql`.
    **Không chạy** `supabase db reset --linked`: lệnh đó xóa sạch database.

## Đăng nhập

12. *Authentication → URL Configuration*: đặt **Site URL** là địa chỉ website, thêm vào **Redirect URLs** `http://localhost:3000/**` và `https://<tên-miền>/**`.
13. *Authentication → Sign In / Providers → Email*: bật **Confirm email**; độ dài mật khẩu tối thiểu 8. Nên bật bảo vệ mật khẩu bị lộ nếu gói cước có.
14. Email do website tự gửi bằng nodemailer, **không dùng email của Supabase** (giống dự án TJDiscipline):
    - Server gọi `auth.admin.generateLink` (type `signup` hoặc `recovery`) để lấy `hashed_token`. Supabase không gửi thư nào.
    - Website gửi thư (mẫu ở `src/lib/mail/templates.ts`) với liên kết `/auth/confirm?token_hash=…&type=…&tiep=…`. Trang này gọi `verifyOtp` rồi chuyển tới hồ sơ hoặc trang đặt lại mật khẩu. Liên kết mở được trên mọi thiết bị.
    - Cần trong `.env` (chỉ phía server, không đặt tiền tố NEXT_PUBLIC): `SUPABASE_SECRET_KEY` hoặc `SUPABASE_SERVICE_ROLE_KEY`, và `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`. Thiếu một trong hai nhóm này thì đăng ký và quên mật khẩu báo "chưa được cấu hình", website vẫn build và chạy.
    - Key đặc quyền chỉ dùng cho `generateLink` (`src/lib/supabase/admin.ts`). Mọi truy vấn dữ liệu vẫn đi qua phiên người dùng và RLS.
    - Bản chính thức gửi từ `contact@kimtuyenthanh.com` qua Brevo, cần thêm `MAIL_FROM`: xem [email-setup.md](email-setup.md).
    - Gmail: `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=587`, `SMTP_PASS` là App Password (mật khẩu ứng dụng), không phải mật khẩu đăng nhập Gmail. Chỉ nên dùng khi thử trên máy.

## Lượt xem và thanh toán payOS

- Migration `20261217000000_billing.sql` tạo `credit_accounts` (số lượt, hạn gói tháng), `billing_orders` (đơn payOS), `unlocks` (kết quả đã mở), trigger tặng 1 lượt cho tài khoản mới và tặng 1 lượt cho các tài khoản đã có. Người dùng chỉ đọc được dòng của mình; không ai tự sửa số lượt từ trình duyệt.
- Trừ lượt qua hàm `spend_unlock` (security definer, chạy bằng phiên người dùng). Cộng lượt qua hàm `grant_order`, chỉ `service_role` gọi được, và chỉ cộng một lần cho mỗi đơn.
- Biến môi trường: `PAYOS_CLIENT_ID`, `PAYOS_API_KEY`, `PAYOS_CHECKSUM_KEY`, `UNLOCK_SECRET`, cùng key đặc quyền Supabase.
- Webhook payOS: `https://<tên-miền>/api/payos/webhook`. Webhook kiểm tra chữ ký rồi hỏi lại payOS trạng thái thật của đơn trước khi cộng lượt.
- Dùng một **kênh thanh toán payOS riêng** cho Kim Tuyền Thanh (cùng tài khoản payOS với TJGuard nhưng khác kênh). Ba biến PAYOS_* lấy từ kênh này, không dùng của kênh TJGuard. Webhook của kênh trỏ về `https://<tên-miền>/api/payos/webhook`.
- Trang `/premium/ket-qua` (nơi payOS chuyển về sau khi thanh toán) cũng hỏi payOS và cộng lượt, phòng khi webhook đến chậm hoặc lỗi. `grant_order` bảo đảm mỗi đơn chỉ cộng một lần dù cả hai cùng chạy.

## Trang quản trị (`/admin`)

- Chạy `supabase/migrations/20261219000000_admin.sql` trong **SQL Editor**. File tạo bảng `admins`, `admin_audit_log` và các hàm `admin_*`; không sửa dữ liệu cũ.
- Cuối file có dòng đặt tài khoản `vuutruongnhatthanh@gmail.com` làm quản trị viên đầu tiên. Tài khoản phải đăng ký trước; nếu chưa có thì dòng đó không làm gì, đăng ký xong chạy lại riêng câu `insert into public.admins …`.
- Vào bằng nút **Trang quản trị** trong *Cài đặt tài khoản*. Người không phải quản trị viên mở `/admin` sẽ thấy trang không tồn tại.
- Thêm quản trị viên khác ở *Quản trị → Quản trị viên* (người đó phải có tài khoản). Không ai tự gỡ quyền của mình được, nên luôn còn ít nhất một quản trị viên.
- Mọi lần chỉnh lượt, gói tháng, thêm hoặc gỡ quản trị viên đều ghi vào `admin_audit_log`, kèm lý do.
- Chạy thêm `supabase/migrations/20261220000000_admin_flags.sql`: thêm ô tích **Nội bộ** (người dùng) và **Đơn test** (đơn thanh toán). Tài khoản nội bộ, mọi đơn của tài khoản đó và đơn test không được tính vào số liệu Tổng quan; lượt đã cộng không bị đổi.
- Cần key đặc quyền Supabase trên máy chủ (cùng key với thanh toán).

## Thông báo Telegram

- Điền `TELEGRAM_BOT_TOKEN` và `TELEGRAM_ADMIN_CHAT_ID` (trên máy và trên hosting). Để trống thì website không gửi gì.
- Báo khi có tài khoản mới đăng ký xong (email, giờ): đăng ký bằng email thì báo lúc người dùng bấm liên kết xác minh, đăng ký bằng Google thì báo lúc đăng nhập lần đầu (kể cả tài khoản email chưa xác nhận rồi đăng nhập Google cùng email: Supabase gộp vào tài khoản cũ), và khi một đơn được ghi nhận đã thanh toán (mã đơn, email, gói, số tiền, nội dung chuyển khoản, mã giao dịch, tên và ngân hàng người chuyển, 4 số cuối tài khoản, giờ). Mỗi đơn chỉ báo một lần.
- Gửi sau khi đã trả kết quả cho người dùng (`after`), nên Telegram chậm hay lỗi cũng không ảnh hưởng đăng ký và cộng lượt.

## Kiểm tra và đưa lên production

15. Kiểm tra trên project thật:
    - *Advisors → Security* không báo bảng thiếu RLS.
    - Đăng ký hai tài khoản A và B. A tạo một hồ sơ. B mở `/ho-so-cua-toi/<id hồ sơ của A>` phải nhận trang không tìm thấy.
    - Xóa hồ sơ và đặt lại mật khẩu đều hoạt động.
    - Tài khoản mới có 1 lượt; mở một kết quả trừ 1 lượt, tải lại không trừ thêm; mua gói 1 lượt bằng tiền thật, sau khi thanh toán được đưa về /premium/ket-qua và thấy số lượt tăng.
    - Sinh lại kiểu dữ liệu: `npx supabase gen types typescript --linked > src/types/database.types.ts`, rồi chạy `npm run typecheck`.
16. Trên dịch vụ hosting, điền cùng các biến ở bước 6 và `NEXT_PUBLIC_APP_URL=https://<tên-miền>`, **sau đó build lại**.
