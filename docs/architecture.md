# Kiến trúc

Next.js App Router, TypeScript strict, Tailwind v4, Supabase. Không có backend riêng: logic chạy trong Server Action.

| Thư mục | Vai trò |
| --- | --- |
| `src/app` | Trang và route. `[slug]` phục vụ các trang "sắp ra mắt" và trang pháp lý. |
| `src/modules/lich` | Lịch âm dương, can chi, múi giờ. Không phụ thuộc UI hay Tử Vi. |
| `src/modules/tu-vi` | Toàn bộ Tử Vi, xem [tu-vi-engine.md](tu-vi-engine.md). |
| `src/modules/account` | Đăng nhập, đăng ký, tài khoản. |
| `src/components` | Giao diện dùng chung. Màu và chữ khai báo ở `src/app/globals.css`. |
| `src/config` | Danh mục dịch vụ, điều hướng, nội dung pháp lý. |
| `src/lib` | Supabase client, giới hạn tần suất. |
| `supabase` | Migration và seed. |

## Luồng dữ liệu

1. Biểu mẫu gửi ngày sinh tới Server Action `createReading`. Máy chủ kiểm tra bằng zod, tính, trả kết quả và không lưu.
2. Kết quả nằm trong React context. Tải lại trang là mất, để ngày sinh không vào URL hay localStorage.
3. Khi lưu, trình duyệt chỉ gửi lại **dữ liệu đầu vào**. Máy chủ tự tính lại rồi ghi vào Supabase.
4. Báo cáo đã lưu là bản chụp: mở lại không tính theo thuật toán mới, và database không cho sửa.

## Quyết định chính

- **Không dùng key đặc quyền.** Mọi truy vấn mang phiên của người dùng và đi qua RLS. `supabase/config.ts` trả `null` khi thiếu cấu hình nên build không lỗi.
- **Cách ly bằng database.** Ngoài RLS còn có khóa ngoại kép `(id, user_id)`, vì kiểm tra khóa ngoại của PostgreSQL bỏ qua RLS.
- **Danh mục dịch vụ** đọc từ `src/config/services.ts`. Bảng `services` đã sẵn sàng nhưng giao diện chưa đọc từ đó; test bảo đảm hai bên khớp nhau.

## Giới hạn đã biết

- `rate-limit.ts` đếm trong bộ nhớ từng tiến trình và tin `x-forwarded-for`. Chạy serverless hay nhiều instance thì cần kho chung như Redis và proxy tin cậy.
- CSP cho phép `unsafe-inline` với script vì các trang được dựng tĩnh. Siết bằng nonce sẽ buộc mọi trang dựng động.
- Chưa có thanh toán, thông báo, Storage hay trang quản trị.

## Kiểm thử

| Lệnh | Nội dung |
| --- | --- |
| `npm test` | Lịch, engine, luận giải, và RLS trên PGlite |
| `npm run test:e2e` | Playwright máy tính và điện thoại; cần `npm run build` trước |
| `npm run lint`, `npm run typecheck` | Kiểm tra tĩnh |

Test RLS chạy migration thật trên PGlite với schema `auth` giả lập. Nó không kiểm được Supabase Auth, email hay cấu hình của project thật.
