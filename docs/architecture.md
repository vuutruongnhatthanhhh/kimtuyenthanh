# Kiến trúc

Next.js App Router, TypeScript strict, Tailwind v4, Supabase. Không có backend riêng: logic chạy trong Server Action.

| Thư mục | Vai trò |
| --- | --- |
| `src/app` | Trang và route. `[slug]` phục vụ các trang "sắp ra mắt" và trang pháp lý. |
| `src/modules/lich` | Lịch âm dương, can chi, múi giờ. Không phụ thuộc UI hay Tử Vi. |
| `src/modules/tu-vi` | Toàn bộ Tử Vi, xem [tu-vi-engine.md](tu-vi-engine.md). |
| `src/modules/bat-tu` | Bát Tự, xem [bat-tu-engine.md](bat-tu-engine.md). Dùng chung form và lịch với Tử Vi. |
| `src/modules/chiem-tinh` | Chiêm tinh, xem [chiem-tinh.md](chiem-tinh.md). Tự tính thiên văn, chạy trên trình duyệt. |
| `src/modules/tarot` | Tarot, xem [tarot.md](tarot.md). Bộ bài, xáo và trải bài chạy hoàn toàn trên trình duyệt. |
| `src/modules/kinh-dich` | Kinh Dịch, xem [kinh-dich.md](kinh-dich.md). Gieo và đọc quẻ hoàn toàn trên trình duyệt; dùng lịch âm của `src/modules/lich` cho Mai Hoa. |
| `src/modules/phong-thuy` | Phong thủy nhà cửa (Bát Trạch), xem [phong-thuy.md](phong-thuy.md). Chạy trên trình duyệt; dùng lại cung phi của `tinh-duyen` và lịch âm của `lich`. |
| `src/modules/phong-thuy-van-phong` | Phong thủy văn phòng, xem [phong-thuy-van-phong.md](phong-thuy-van-phong.md). Chạy trên trình duyệt; dùng lại engine Bát Trạch của `phong-thuy`. |
| `src/modules/sim-so` | Sim số, xem [sim-so.md](sim-so.md). Chạy trên trình duyệt; dùng lại quẻ của `kinh-dich`, nạp âm của `lich`. |
| `src/modules/bien-so-xe` | Biển số xe, xem [bien-so-xe.md](bien-so-xe.md). Chạy trên trình duyệt; dùng lại engine và component của `sim-so`. |
| `src/modules/dat-ten` | Đặt tên, xem [dat-ten.md](dat-ten.md). Chạy trên trình duyệt; dùng nạp âm của `lich`, quan hệ ngũ hành của `sim-so`, con số tên của `than-so-hoc`. |
| `src/modules/lich-van-nien` | Lịch vạn niên, xem [lich-van-nien.md](lich-van-nien.md). Lịch tháng, trực, sao, hoàng đạo, tiết khí, ngày lễ, chọn ngày; dựng trên `lich`. |
| `src/modules/tinh-duyen` | So hai người, xem [tinh-duyen.md](tinh-duyen.md). Dùng lại bộ tính Bát Tự và Thần số học. |
| `src/modules/than-so-hoc` | Thần số học, xem [than-so-hoc.md](than-so-hoc.md). Tính trên trình duyệt, không có server action. |
| `src/modules/account` | Đăng nhập, đăng ký, tài khoản. |
| `src/components` | Giao diện dùng chung. Màu và chữ khai báo ở `src/app/globals.css`. |
| `src/config` | Danh mục dịch vụ, điều hướng, nội dung pháp lý. |
| `src/lib` | Supabase client, giới hạn tần suất. |
| `supabase` | Migration và seed. |

## Luồng dữ liệu

1. Biểu mẫu gửi ngày sinh tới Server Action `createReading`. Máy chủ kiểm tra bằng zod, tính, trả kết quả và không lưu.
2. Kết quả nằm trong React context và sessionStorage của thẻ đang mở (`src/lib/session-result.ts`): tải lại trang vẫn còn, đóng thẻ hoặc đăng xuất là mất. Ngày sinh không vào URL, localStorage hay cookie. Kết quả mở từ hồ sơ mang `?ho-so=<id>` để tải lại thì tính lại từ hồ sơ.
3. Khi lưu, trình duyệt chỉ gửi lại **dữ liệu đầu vào**. Máy chủ tự tính lại rồi ghi vào Supabase.
4. Báo cáo đã lưu là bản chụp: mở lại không tính theo thuật toán mới, và database không cho sửa.

## Quyết định chính

- **Key đặc quyền chỉ để tạo liên kết email, ghi nhận thanh toán và trang quản trị.** `src/lib/supabase/admin.ts` chỉ mở `auth.admin` cho `generateLink` (xác nhận đăng ký, đặt lại mật khẩu), `getBillingDb()` cho đơn payOS (`src/modules/billing/server`) và `getAdminDb()` cho `/admin`, chỉ gọi sau khi `requireAdmin` / `assertAdmin` đã hỏi hàm `is_admin()` bằng phiên đăng nhập; thư do `src/lib/mail` gửi qua SMTP bằng nodemailer. Mọi truy vấn dữ liệu mang phiên của người dùng và đi qua RLS. `supabase/config.ts` trả `null` khi thiếu cấu hình nên build không lỗi.
- **Cách ly bằng database.** Ngoài RLS còn có khóa ngoại kép `(id, user_id)`, vì kiểm tra khóa ngoại của PostgreSQL bỏ qua RLS.
- **Danh mục dịch vụ** đọc từ `src/config/services.ts`. Bảng `services` đã sẵn sàng nhưng giao diện chưa đọc từ đó; test bảo đảm hai bên khớp nhau.

## Giới hạn đã biết

- `rate-limit.ts` đếm trong bộ nhớ từng tiến trình và tin `x-forwarded-for`. Chạy serverless hay nhiều instance thì cần kho chung như Redis và proxy tin cậy.
- CSP cho phép `unsafe-inline` với script vì các trang được dựng tĩnh. Siết bằng nonce sẽ buộc mọi trang dựng động.
- Khóa nội dung trả phí là khóa ở giao diện: phần đầy đủ được tính trên trình duyệt (hoặc trả về cùng phần tóm tắt) và chỉ không được dựng ra khi chưa mở. Người rành kỹ thuật có thể đọc được; số lượt và tiền thì được kiểm soát ở máy chủ.
- Chưa có thông báo, Storage hay trang quản trị.

## Lượt xem (`src/modules/billing`)

- `plans.ts`: bảng giá (nguồn duy nhất, máy chủ không tin số tiền từ trình duyệt) và mã module.
- `components/paywall.tsx`: `useUnlock(module, data)` băm SHA-256 dữ liệu đầu vào trên trình duyệt; `Paywall` bọc phần cần mở. Máy chủ (`actions.ts`) băm thêm HMAC với `UNLOCK_SECRET` và mã tài khoản trước khi ghi `unlocks`, nên mở rồi thì xem lại cùng dữ liệu không tốn lượt.
- `server/orders.ts`: tạo đơn payOS, `confirmOrder` hỏi payOS trạng thái thật rồi gọi `grant_order` (cộng một lần). Dùng chung cho webhook `/api/payos/webhook` và trang `/premium/ket-qua`.

## Quản trị (`src/modules/admin`)

- `server/guard.ts`: `requireAdmin` cho trang (chưa đăng nhập → đăng nhập, không phải quản trị viên → 404), `assertAdmin` cho server action. Trang và action đều tự kiểm tra, không dựa vào layout.
- Dữ liệu đọc qua các hàm SQL `admin_list_users`, `admin_list_orders`, `admin_list_admins`, `admin_stats` (cần đọc email trong `auth.users`). Ghi qua `admin_adjust_credits`, `admin_set_unlimited`, `admin_grant`, `admin_revoke`: chỉ `service_role` gọi được, tự kiểm tra lại người gọi có trong `admins` và ghi `admin_audit_log`.
- Quản trị viên không xem hồ sơ ngày sinh hay mã kết quả đã mở, chỉ thấy số kết quả đã mở theo từng công cụ.

## Meta Pixel (`src/lib/tracking`, `src/components/tracking`)

- `rules.ts`: allowlist trang và sự kiện, tham số URL được phép, chỉ gửi `value` + `currency: VND`. Chỉ bật ở production, đúng `NEXT_PUBLIC_META_PIXEL_HOSTS`.
- `consent.ts`: lựa chọn cookie quảng cáo (localStorage). Chưa chọn hoặc từ chối thì không tải script.
- `meta-pixel.ts`: nơi duy nhất gọi `fbq`; `autoConfig` tắt (không tự thu thập, không Automatic Advanced Matching), `disablePushState` bật; không dùng `<noscript>`.
- `MetaPixel` (layout gốc): PageView một lần mỗi lần chuyển trang; CompleteRegistration khi có cookie `ktt_reg` do `/auth/confirm` đặt sau khi xác minh email tài khoản mới.
- InitiateCheckout trong `pricing.tsx` sau khi máy chủ tạo đơn (số tiền của đơn). Purchase ở `/premium/ket-qua` chỉ khi `purchase.server.ts` xác nhận đơn đã thanh toán trong 24 giờ, không phải đơn test hay tài khoản nội bộ; eventID `order-<mã đơn>` và nhớ mã đơn đã gửi.
- `Referrer-Policy: strict-origin` để tham số referrer không mang đường dẫn trang trước.
- Kiểm thử trình duyệt: `tests/e2e/pixel.spec.ts` (cần build với Pixel bật cho localhost, xem đầu file).

## Kiểm thử

| Lệnh | Nội dung |
| --- | --- |
| `npm test` | Lịch, engine, luận giải, và RLS trên PGlite |
| `npm run test:e2e` | Playwright máy tính và điện thoại; cần `npm run build` trước |
| `npm run lint`, `npm run typecheck` | Kiểm tra tĩnh |

Test RLS chạy migration thật trên PGlite với schema `auth` giả lập. Nó không kiểm được Supabase Auth, email hay cấu hình của project thật.

## Hồ sơ của tôi (`src/modules/ho-so`)

- Một hồ sơ là một người (bản thân, vợ/chồng, con, bố mẹ…), lưu trong bảng `birth_profiles`. Quan hệ và mã nơi sinh nằm trong cột `calculation_options` (jsonb) nên **không cần migration mới**.
- `/ho-so-cua-toi`: danh sách, kèm tóm tắt tuổi can chi, mệnh nạp âm, cung phi, con số chủ đạo (tính trực tiếp, không lưu).
- `/ho-so-cua-toi/them`, `/ho-so-cua-toi/[id]/sua`: form ngày sinh dd/mm/yyyy, dương hoặc âm lịch (có tháng nhuận), giờ hh:mm và nơi sinh không bắt buộc. Server action `saveProfile` kiểm tra lại bằng `profileInputSchema`; tạo mới thì ghi `user_consents`.
- `/ho-so-cua-toi/[id]`: mở Tử Vi, Bát Tự, Thần số học, Chiêm tinh, Tình duyên (chọn hồ sơ thứ hai) với kết quả đặt vào context trong bộ nhớ như các form gốc. Tra cứu nhanh (đổi lịch, can chi, nạp âm), phân tích tên, phong thủy nhà, bàn làm việc, sim, biển số, chọn ngày tốt, gợi ý tên (chỉ hồ sơ "Con") được điền sẵn qua `PrefillProvider`: chỉ trong bộ nhớ, đọc một lần rồi xóa, không đưa ngày sinh vào URL hay localStorage. URL chỉ chứa id hồ sơ.
- Không lưu kết quả của module nào (kể cả Tử Vi): chỉ lưu thông tin người, kết quả tính lại mỗi lần mở. Hai bảng cũ `astrology_charts` và `interpretation_reports` đã được xóa bằng migration `20261218000000_drop_saved_charts.sql`.
- `/bao-cao-cua-toi`, `/bao-cao-cua-toi/[id]` và `/lich-su-tra-cuu` chuyển hẳn (308) về `/ho-so-cua-toi`.
