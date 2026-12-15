# Tarot

Module `src/modules/tarot`. Mọi thứ chạy trên trình duyệt: không có server action, không lưu gì.

## Trang

| Đường dẫn | Nội dung |
| --- | --- |
| `/tarot` | Giới thiệu, năm kiểu trải bài, bốn bộ Ẩn phụ, bài viết |
| `/tarot/rut-bai` | Chọn kiểu trải và chủ đề, tự tay chọn lá úp, lật và đọc |
| `/tarot/bai` | 78 lá, nhóm theo Ẩn chính và bốn bộ |
| `/tarot/bai/[slug]` | Ý nghĩa xuôi, ngược, tình cảm, công việc, lời khuyên (được index, có JSON-LD) |
| `/tarot/kien-thuc`, `/tarot/kien-thuc/[slug]` | 6 bài kiến thức |

Không có trang `ket-qua`: lượt đọc hiện ngay trên `/tarot/rut-bai` và mất khi tải lại trang.

## Dữ liệu

- `data/major.ts`: 22 lá Ẩn chính. Lá XIII hiển thị là "Sự Chuyển Hóa (Death)" để tránh gây sợ hãi, nhưng vẫn ghi tên gốc.
- `data/minor.ts`: 4 bộ (Gậy, Cốc, Kiếm, Tiền) × 14 lá. Mỗi lá có từ khóa xuôi/ngược và đoạn diễn giải.
- `data/deck.ts`: ghép thành `DECK` 78 lá; slug lá phụ là `<bậc>-<bộ>`, ví dụ `at-coc`, `vua-tien`.

Nội dung viết lại theo cách hiểu phổ biến của hệ Rider–Waite–Smith, theo giọng gợi mở: không đoán bệnh, tuổi thọ, con cái, ngoại tình, ly hôn hay thu nhập.

## Xáo bài

`engine/draw.ts`:

- `cryptoInt(n)` lấy số ngẫu nhiên từ `crypto.getRandomValues`, có rejection sampling để không lệch. Không dùng `Math.random`.
- `shuffle` là Fisher–Yates; hàm ngẫu nhiên tiêm vào được để test.
- `drawAt(order, picks, allowReversed, rand)` lấy các lá người dùng chọn trong thứ tự đã xáo; mỗi lá có 50% ngược nếu bật lá ngược.

Test (`tests/tarot.test.ts`) kiểm tra bộ bài đủ 78 lá không trùng, shuffle là hoán vị, và phân bố đều (chi-square).

## Hình lá bài

Mặt lá là thiết kế riêng của Kim Tuyền Thanh (`components/card-face.tsx`): số La Mã hoặc bậc, biểu tượng lucide hoặc số pip, tên lá. Không dùng tranh Rider–Waite–Smith hay bộ bài thương mại nào.

## Riêng tư

Câu hỏi người dùng gõ chỉ nằm trong state React: không vào URL, localStorage, log hay dịch vụ bên ngoài. `/tarot/rut-bai` được index vì khi tải trang chỉ là form trống; kết quả đọc bài không có URL riêng.

## Còn thiếu

Lưu lượt rút vào tài khoản, thêm kiểu trải bài, tranh minh họa riêng cho từng lá.
