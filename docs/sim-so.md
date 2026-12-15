# Sim số

Module `src/modules/sim-so`. Mọi phép tính chạy trên trình duyệt. Không có server action và không lưu gì. Số điện thoại không được đưa vào đường dẫn hay bộ nhớ trình duyệt.

## Trang

| Đường dẫn | Nội dung |
| --- | --- |
| `/sim-so` | Giới thiệu, mười con số, các cặp số quen thuộc, hành theo Hà Đồ, bài viết |
| `/sim-so/xem-sim` | Nhập 1–3 số điện thoại (nhận khoảng trắng, dấu chấm, +84) và ngày sinh (dd/mm/yyyy, không bắt buộc). Từ hai số trở lên có bảng so sánh và nút chọn số để xem chi tiết |
| `/sim-so/y-nghia` | Ý nghĩa số 0–9, 23 cặp và cụm số, 11 dạng đuôi |
| `/sim-so/dau-so` | Đầu số 7 nhà mạng, bảng đổi 11 số sang 10 số năm 2018 |
| `/sim-so/kien-thuc`, `.../[slug]` | 7 bài kiến thức |

## Engine

`engine/sim.ts`:

- `normalizePhone`: đưa số về 10 chữ số, đầu 03/05/07/08/09.
- `carrierOf`: tìm nhà mạng gốc theo 3 số đầu.
- `nut`: tổng các chữ số, lấy hàng đơn vị; dư 0 tính là 10 nút.
- `yinYang`: đếm số lẻ (dương) và số chẵn (âm).
- `elementCounts`: đếm hành theo Hà Đồ: 1, 6 Thủy; 2, 7 Hỏa; 3, 8 Mộc; 4, 9 Kim; 5, 0 Thổ.
- `detectPatterns` nhận ra các dạng đuôi sau:
  - lục quý, ngũ quý, tứ quý, tam hoa (dạng mạnh nhất);
  - số tiến, taxi, lặp, kép;
  - gánh, chỉ khi không có dạng lặp;
  - đuôi năm sinh từ 1940 đến năm hiện tại;
  - đuôi ngày sinh ddmmyy.
- `findCombos`: tìm các cặp, cụm số quen thuộc trong 6 số cuối. Cụm dài được ưu tiên.
- `simHexagram` lập quẻ theo Mai Hoa:
  - tổng 5 số đầu chia 8 cho thượng quái;
  - tổng 5 số sau chia 8 cho hạ quái;
  - tổng cả dãy chia 6 cho hào động.

  Quẻ dùng số Tiên Thiên và lấy lời quẻ của module `kinh-dich`.
- `matchMenh`: so hành của từng chữ số với mệnh nạp âm của năm sinh âm lịch. Các chữ số được xếp thành 5 nhóm: cùng hành, sinh mệnh, hao, khắc mệnh, bị mệnh khắc. Kết quả tổng hợp là tương hợp, trung hòa hoặc nghiêng khắc, tính theo hiệu số chữ số hỗ trợ trừ số chữ số khắc mệnh (ngưỡng ±2). Không chấm điểm.

Test (`src/modules/sim-so/tests/sim.test.ts`) kiểm tra:

- chuẩn hóa số;
- nút và âm dương;
- quẻ: 0912345678 ra Sơn Thủy Mông, hào 3 động, biến thành Sơn Phong Cổ;
- 9 dạng đuôi;
- cặp số;
- hợp mệnh;
- nhà mạng.

## Nội dung

Viết theo giọng tham khảo:

- Ghi rõ ý nghĩa con số là cách đọc theo âm và văn hóa.
- Không chấm điểm, không gọi số nào là "xấu".
- Không bán sim, không khuyên đổi số.
- Cảnh báo các lời hứa "sim cải vận".

Danh sách đầu số do Kim Tuyền Thanh tổng hợp. Cần cập nhật khi nhà mạng có đầu số mới.
