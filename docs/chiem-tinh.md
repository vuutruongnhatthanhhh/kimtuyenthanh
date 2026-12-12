# Chiêm tinh học

Module `src/modules/chiem-tinh`, phiên bản bộ tính `ASTRO_ENGINE_VERSION` = 1.0.0.

## Riêng tư

Bản đồ được tính trên trình duyệt (`components/astro-form.tsx` gọi `computeNatal`). Ngày giờ và nơi sinh không gửi lên máy chủ, không vào URL, localStorage hay log. Kết quả giữ trong `astro-context.tsx`, mất khi tải lại. `/chiem-tinh/ket-qua` có `noindex`.

## Thiên văn (`engine/ephemeris.ts`)

Không dùng thư viện ngoài.

| Thiên thể | Phương pháp | Sai số |
| --- | --- | --- |
| Mặt Trời | VSOP87 rút gọn sẵn có (`modules/lich/astronomy.ts`) | cỡ 1″ |
| Mặt Trăng | Meeus ch. 47, các số hạng kinh độ ≥ 0,002° | < 0,05° (kiểm tại mọi lần trăng mới 1900–2100) |
| Sao Thủy → Diêm Vương | Phần tử Kepler JPL (Standish, bảng 1800–2050), có thời gian ánh sáng, tuế sai, chương động, quang sai | vài phút cung; Mộc, Thổ tới ~0,17° |
| Nút Bắc | Nút trung bình (Meeus) | |
| ASC, MC | Giờ sao địa phương (Meeus 12.4) và độ nghiêng hoàng đạo thật | kiểm bằng điều kiện hình học |

Năm 2051–2100 vẫn tính được nhưng sai số bảng JPL tăng dần.

## Quy ước

- Hoàng đạo nhiệt đới (tropical).
- Hệ nhà trọn cung (Whole Sign).
- Góc chiếu chính: 0°, 60°, 90°, 120°, 180°. Biên độ 8/4/7/7/8°, +2° nếu có Mặt Trời hoặc Mặt Trăng.
- Chủ tinh bản đồ theo chủ tinh cổ điển của cung mọc. Đắc thất: miếu, vượng, tù, hãm cho bảy hành tinh cổ điển.
- Không có giờ: tính lúc 12:00, không có ASC và nhà; báo khi Mặt Trăng đổi cung trong ngày.
- Nơi sinh chọn từ danh sách thành phố (`engine/places.ts`); múi giờ lấy theo IANA, có cảnh báo khi giờ Việt Nam lịch sử khác UTC+7.

## Kiểm thử

- `tests/ephemeris.test.ts`: trăng mới, ngày các hành tinh vào cung (2011–2023), đại hội tụ Mộc – Thổ 2020, nghịch hành, ASC nằm đúng chân trời phía đông và MC đúng kinh tuyến tại nhiều vĩ độ.
- `tests/chart.test.ts`: quy đổi UTC, nhà, góc chiếu, nguyên tố, trường hợp thiếu giờ, múi giờ lịch sử.
- E2E trong `tests/e2e/app.spec.ts`.

## Còn thiếu

Hệ nhà Placidus, nhập toạ độ tùy ý, vận hạn (transit), so hai bản đồ (synastry), lưu vào tài khoản.
