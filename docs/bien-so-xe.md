# Biển số xe

Module `src/modules/bien-so-xe`. Nó dùng lại engine của `sim-so` cho nút, âm dương, ngũ hành, cặp số, quẻ Mai Hoa và hợp mệnh. Giao diện dùng chung `sim-so/components/number-sections.tsx`.

Mọi phép tính chạy trên trình duyệt. Module không lưu gì, và biển số không được đưa vào đường dẫn hay bộ nhớ trình duyệt.

## Trang

| Đường dẫn | Nội dung |
| --- | --- |
| `/bien-so-xe` | Giới thiệu, màu nền biển, bài viết |
| `/bien-so-xe/xem-bien` | Chọn ô tô hoặc xe máy, nhập 1–3 biển và ngày sinh chủ xe (dd/mm/yyyy, không bắt buộc). Có bảng so sánh khi nhập nhiều biển |
| `/bien-so-xe/ma-tinh` | Mã tỉnh theo số và theo tên tỉnh (63 tỉnh, thành trước sắp xếp 2025) |
| `/bien-so-xe/mau-xe` | Màu xe theo từng mệnh: bản mệnh, tương sinh, nên hạn chế |
| `/bien-so-xe/kien-thuc`, `.../[slug]` | 7 bài kiến thức |

## Engine

Các hàm trong `engine/plate.ts`:

- `parsePlate`
  - Ô tô: `^\d{2}[A-Z]{1,2}\d{4,5}$`.
  - Xe máy: `^\d{2}[A-Z]{1,2}\d\d{4,5}$`.
  - Trước khi so khớp, bỏ khoảng trắng, dấu chấm và gạch.
- `formatPlate`: hiển thị dạng `51G-123.45` hoặc `29-B1 123.45`.
- `detectPlatePatterns`: nhận dạng trên dãy số thứ tự.
  - Ngũ quý, tứ quý, tam hoa.
  - Sảnh tiến (cả dãy) hoặc số tiến (3 số cuối).
  - Lặp, kép, gánh.
  - Đuôi năm sinh.
- `analyzePlate`
  - Nút và cặp số: tính trên dãy số thứ tự.
  - Âm dương, ngũ hành, quẻ, hợp mệnh: tính trên mọi chữ số của biển, bỏ chữ cái.
- `carColorsFor`
  - Màu bản mệnh.
  - Màu tương sinh.
  - Màu hành khắc mệnh (nên hạn chế).

Test nằm ở `src/modules/bien-so-xe/tests/plate.test.ts` và kiểm tra:

- đọc và định dạng biển ô tô, xe máy;
- 11 trường hợp dạng số;
- quẻ: 51G-123.45 → Sơn Thủy Mông, hào 3 → Sơn Phong Cổ;
- màu xe;
- bảng mã tỉnh đủ 63 tỉnh, không trùng mã.

## Nội dung

- Không chấm điểm, không gọi biển nào là "xấu".
- Không bán biển hay dịch vụ "bấm biển".
- Bài "Bình an trên đường" mô tả tục cúng xe mới như một nét văn hóa, kèm các việc thực sự giữ an toàn.
- Bảng mã tỉnh và quy định về biển định danh, đấu giá do Kim Tuyền Thanh tổng hợp. Cần cập nhật khi quy định thay đổi.
