# Email tên miền: gửi bằng Brevo, nhận bằng Cloudflare

- **Gửi đi** (xác nhận đăng ký, đặt lại mật khẩu): website → SMTP Brevo → người dùng, hiện là `Kim Tuyền Thanh <contact@kimtuyenthanh.com>`.
- **Nhận về**: ai gửi tới `contact@kimtuyenthanh.com` → Cloudflare Email Routing → hộp thư cá nhân.
- Code: `src/lib/mail/mailer.ts` (nodemailer), mẫu thư ở `src/lib/mail/templates.ts`. Thư có `Reply-To` là `MAIL_FROM`, nên người nhận bấm Trả lời là về contact@.

Điều kiện: tên miền dùng nameserver của Cloudflare (DNS quản lý trên Cloudflare).

## 0. Chuyển DNS từ Tenten sang Cloudflare

Tên miền vẫn đăng ký và gia hạn ở Tenten; chỉ đổi nơi quản lý DNS.

1. Ở Tenten, xem và chụp lại các bản ghi DNS đang có (nếu đã trỏ website hay email đâu đó). Nếu Tenten đang bật **DNSSEC** cho tên miền, tắt trước.
2. Cloudflare → *Add a domain* → `kimtuyenthanh.com` → gói **Free**. Cloudflare quét và chép các bản ghi hiện có; đối chiếu với ảnh chụp ở bước 1, thiếu thì thêm tay.
3. Cloudflare cho hai nameserver dạng `xxx.ns.cloudflare.com` và `yyy.ns.cloudflare.com`.
4. Tenten → Quản lý tên miền → `kimtuyenthanh.com` → mục **Nameserver / DNS** → chọn dùng nameserver riêng → nhập đúng hai nameserver của Cloudflare (xóa nameserver cũ của Tenten) → Lưu.
5. Chờ Cloudflare báo tên miền **Active** (thường vài phút đến vài giờ, tối đa 24–48 giờ). Cloudflare gửi email báo khi xong.
6. Trỏ website về Vercel: Vercel → Project → Settings → **Domains** → thêm `kimtuyenthanh.com` và `www.kimtuyenthanh.com`; Vercel hiện bản ghi cần tạo (thường `A` cho `@` và `CNAME` cho `www`). Tạo đúng các bản ghi đó trong Cloudflare DNS, để **DNS only** (đám mây xám) cho Vercel tự cấp chứng chỉ HTTPS.

Từ đây mọi bản ghi DNS (Vercel, Email Routing, Brevo) đều thêm ở Cloudflare, không thêm ở Tenten nữa.

## 1. Cloudflare: nhận thư về hộp thư cá nhân

1. Cloudflare → chọn `kimtuyenthanh.com` → **Email → Email Routing** → Get started / Enable.
2. **Destination addresses** → thêm hộp thư cá nhân → mở thư Cloudflare gửi tới hộp thư đó và bấm xác minh.
3. **Routing rules → Custom addresses** → Create: `contact` → Action *Send to an email* → hộp thư cá nhân.
4. Cho phép Cloudflare tự thêm bản ghi DNS: 3 bản ghi `MX` (`route1/2/3.mx.cloudflare.net`) và một `TXT` SPF `v=spf1 include:_spf.mx.cloudflare.net ~all`.
5. Thử: từ một email khác gửi tới `contact@kimtuyenthanh.com`, thư phải về hộp thư cá nhân.

Làm bước này **trước** Brevo, vì Brevo gửi mã xác minh tới contact@.

## 2. Brevo: xác minh tên miền để gửi

1. Brevo → **Settings → Senders, Domains & Dedicated IPs → Domains** → *Add a domain* → `kimtuyenthanh.com`.
2. Chọn xác thực. Nếu Brevo có nút kết nối Cloudflare thì dùng, nó tự thêm bản ghi. Nếu không, chép từng bản ghi Brevo đưa sang **Cloudflare → DNS → Records**:
   - `TXT` mã xác minh (`brevo-code:…`) ở tên `@`.
   - DKIM (`CNAME` `brevo1._domainkey`, `brevo2._domainkey`, hoặc `TXT` `mail._domainkey`, tùy giao diện Brevo). Với `CNAME`, tắt đám mây cam (**DNS only**).
   - DMARC: `TXT` tên `_dmarc`, giá trị `v=DMARC1; p=none; rua=mailto:contact@kimtuyenthanh.com`. Nếu đã có `_dmarc` thì sửa bản ghi đó, không thêm bản thứ hai.
3. **SPF chỉ được có MỘT bản ghi.** Nếu Brevo yêu cầu SPF, sửa bản ghi SPF của Cloudflare thành:
   `v=spf1 include:_spf.mx.cloudflare.net include:spf.brevo.com ~all`
   Có hai bản ghi `v=spf1` là cả hai đều hỏng.
4. Quay lại Brevo bấm *Verify / Authenticate*. Có thể phải chờ vài phút đến vài giờ.
5. **Senders** → *Add a sender*: tên `Kim Tuyền Thanh`, email `contact@kimtuyenthanh.com` → xác minh (mã về hộp thư cá nhân qua bước 1).
6. **SMTP & API → SMTP** → *Generate a new SMTP key*. Ghi lại **Login** (dạng `xxx@smtp-brevo.com`) và **SMTP key**. Key chỉ hiện một lần.

Gói miễn phí của Brevo gửi được 300 thư mỗi ngày.

## 3. Biến môi trường

Trong `.env` (máy) và Vercel → Settings → Environment Variables:

```
SMTP_HOST=smtp-relay.brevo.com
SMTP_PORT=587
SMTP_USER=<Login Brevo, dạng xxx@smtp-brevo.com>
SMTP_PASS=<SMTP key Brevo>
MAIL_FROM=contact@kimtuyenthanh.com
NEXT_PUBLIC_APP_URL=https://kimtuyenthanh.com
```

`NEXT_PUBLIC_APP_URL` quyết định liên kết trong email và địa chỉ payOS đưa người mua quay về; đổi xong phải **Redeploy**.

## 4. Supabase và payOS theo tên miền mới

- Supabase → Authentication → URL Configuration: **Site URL** `https://kimtuyenthanh.com`, thêm Redirect URL `https://kimtuyenthanh.com/**`.
- payOS → kênh Kim Tuyền Thanh → Webhook Url: `https://kimtuyenthanh.com/api/payos/webhook` (nếu trước đó đang trỏ địa chỉ `*.vercel.app`).
- Vercel → Settings → Domains: thêm `kimtuyenthanh.com` (và `www` chuyển hướng về tên miền chính).

## 5. Kiểm tra

1. Đăng ký bằng một địa chỉ Gmail: thư tới từ `Kim Tuyền Thanh <contact@kimtuyenthanh.com>`, không vào Spam.
2. Trong Gmail mở thư → ⋮ → *Show original*: `SPF`, `DKIM`, `DMARC` đều `PASS`.
3. Quên mật khẩu: nhận thư, bấm nút, đặt lại được.
4. Bấm Trả lời thư xác nhận: thư trả lời về hộp thư cá nhân.

## Tùy chọn: trả lời khách bằng contact@ từ Gmail

Gmail → Settings → Accounts → *Send mail as* → thêm `contact@kimtuyenthanh.com`, SMTP `smtp-relay.brevo.com`, cổng 587, tài khoản và mật khẩu là Login và SMTP key của Brevo. Khi trả lời khách, chọn gửi từ contact@.
