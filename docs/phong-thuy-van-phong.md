# Phong thủy văn phòng

Module `src/modules/phong-thuy-van-phong`. Dùng lại engine Bát Trạch của `src/modules/phong-thuy`. Mọi phép tính chạy trên trình duyệt: không có server action, không lưu gì.

## Trang

| Đường dẫn | Nội dung |
| --- | --- |
| `/phong-thuy-van-phong` | Giới thiệu, sơ đồ Tứ tượng, bốn mục tiêu, các khu vực, bài viết |
| `/phong-thuy-van-phong/ban-lam-viec` | Nhập giới tính, ngày sinh (dd/mm/yyyy), mục tiêu, hướng đang ngồi (chọn hướng hoặc số độ) và 12 câu tự kiểm tra chỗ ngồi. Kết quả hiện ngay bên dưới |
| `/phong-thuy-van-phong/bo-tri` | Nguyên tắc cho 7 khu vực: cửa và lễ tân, phòng giám đốc, khu chung, phòng họp, bàn cá nhân, cây nước tranh, làm việc tại nhà. Mỗi điều gồm quan niệm và lý do thực tế |
| `/phong-thuy-van-phong/cay-hop-menh` | Cây hợp từng mệnh và bảng 16 cây: hành, ánh sáng, cách tưới, quan niệm, lưu ý an toàn |
| `/phong-thuy-van-phong/kien-thuc`, `.../[slug]` | 7 bài kiến thức |

## Engine

`engine/desk.ts`:

- `computeDesk` gọi `computeFengShui` của module Phong thủy để lấy cung phi, nạp âm và sao của hướng đang ngồi. Hướng ngồi là hướng mặt nhìn khi ngồi.
- Bốn hướng tốt được xếp lại theo mục tiêu:
  - Phát triển: Sinh Khí trước.
  - Ổn định: Thiên Y.
  - Giao tiếp: Diên Niên.
  - Tập trung: Phục Vị.
- `plantFit` cho kết quả theo hành của cây so với mệnh nạp âm:
  - "hợp" khi cây mang hành bản mệnh hoặc hành sinh ra mệnh.
  - "cân nhắc" khi cây chỉ mang hành khắc mệnh.
  - Còn lại là trung tính.
- `reviewChecks` chia các câu trả lời thành phần "đang ổn" và phần "có thể điều chỉnh".

Dữ liệu:

- `data/plants.ts`: 16 cây. Hành gán theo màu chủ đạo. Mỗi cây có lưu ý độc tính với trẻ nhỏ và thú cưng.
- `data/checks.ts`: 12 câu tự kiểm tra.
- `data/spaces.ts`: 7 khu vực.

Test (`src/modules/phong-thuy-van-phong/tests/van-phong.test.ts`):

- Thứ tự hướng theo mục tiêu.
- Sao của hướng đang ngồi.
- Phân loại cây theo mệnh.
- Chấm câu tự kiểm tra.

## Nội dung

- Viết theo giọng tham khảo. Hình thế (chỗ dựa, thấy cửa, ánh sáng, tư thế) được đặt trước hướng theo tuổi.
- Bài "Điều khoa học nói về chỗ làm việc" tách phần có nghiên cứu ủng hộ khỏi phần là quan niệm truyền thống.
- Bài "Cây xanh văn phòng" ghi rõ: vài chậu cây lọc không khí rất ít so với thông gió.
- Không đoán thu nhập hay thăng tiến. Không khuyên mua vật phẩm "hóa giải".
