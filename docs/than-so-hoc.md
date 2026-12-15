# Thần số học

Module `src/modules/than-so-hoc`, phiên bản bộ tính `NUMEROLOGY_ENGINE_VERSION` = 1.0.0.

## Riêng tư

Phép tính chạy trên trình duyệt (`components/numerology-form.tsx` gọi `computeNumerology`). Họ tên và ngày sinh không gửi lên máy chủ, không vào URL, localStorage hay log. Kết quả giữ trong React context (`numerology-context.tsx`) và mất khi tải lại trang. `/than-so-hoc/ket-qua` có `noindex`.

## Quy ước tính

| Mục | Quy ước |
| --- | --- |
| Bảng chữ | Pythagoras: A J S = 1 … I R = 9 |
| Tên tiếng Việt | Bỏ dấu, Đ → D; mỗi từ rút gọn riêng rồi cộng |
| Nguyên âm | A E I O U Y (Y luôn là nguyên âm) |
| Số Master | Giữ 11, 22, 33 ở chủ đạo, sứ mệnh, linh hồn, nhân cách, ngày sinh, trưởng thành, đỉnh cao. Năm/tháng cá nhân, thái độ, thử thách rút về 1–9 |
| Chủ đạo | Rút gọn ngày, tháng, năm riêng rồi cộng. Nếu cộng dồn mọi chữ số cho kết quả khác thì ghi vào `lifePathAlt` |
| Đỉnh cao | Giai đoạn 1 kết thúc ở 36 − chủ đạo (rút 1 chữ số); giai đoạn 2, 3 dài 9 năm |
| Thử thách | Hiệu tuyệt đối, có thể bằng 0 |
| Năm cá nhân | Ngày + tháng + năm dương lịch, rút về 1–9; tính theo 1/1, không theo sinh nhật |
| Biểu đồ | Lưới 3-6-9 / 2-5-8 / 1-4-7; 8 trục, đầy khi đủ 3 ô, trống khi cả 3 ô trống |

Mỗi con số trả về `steps` để người dùng tự kiểm lại phép tính.

## Kiểm thử

`tests/than-so-hoc.test.ts` kiểm các ví dụ tính tay (20/05/1990 "Trần An", 29/02/1980 ra 22 với cách tính khác ra 4), số Master, chuẩn hóa tên tiếng Việt, đỉnh cao, thử thách và năm cá nhân. E2E trong `tests/e2e/app.spec.ts`.

## Nội dung

`knowledge/life-path.ts` (12 con số chủ đạo, đặc điểm cho các số từ tên), `knowledge/cycles.ts` (năm cá nhân, đỉnh cao, thử thách, bài học, ô và trục), `knowledge/articles*.ts(x)` (7 bài kiến thức). Do Kim Tuyền Thanh biên soạn theo cách hiểu phổ biến, mang tính tham khảo.
