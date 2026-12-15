# Nguồn và thẩm định nội dung

Nguồn của từng quy tắc tính nằm ở `RULES` và `SOURCES` trong `src/modules/tu-vi/rules/registry.ts`, và hiện cho người dùng ở mục "Cơ sở và thuật ngữ".

## Tình trạng hiện tại

**Toàn bộ nội dung diễn giải đang chờ thẩm định.** Chúng do Kim Tuyền Thanh biên soạn từ ý nghĩa phổ biến, chưa được đối chiếu với sách gốc. Không có tên sách hay tác giả nào được dẫn làm nguồn khi chưa kiểm chứng.

| `KNOWLEDGE_POLICY` | Hiển thị |
| --- | --- |
| để trống hoặc `preview` (mặc định) | Hiện đầy đủ toàn bộ luận giải, không gắn nhãn thẩm định. |
| `strict` | Chỉ nội dung đã đánh dấu `verified` trong `REVIEWS`. Hiện tại: lá số đầy đủ, phần luận giải trống. |

Chủ dự án đã chọn hiện đầy đủ theo mặc định (12/2026).

Các bài ở `/tu-vi/kien-thuc` không theo biến này: luôn hiển thị. Toàn bộ nội dung Bát Tự (`src/modules/bat-tu/knowledge`) cũng luôn hiển thị và chưa đi qua quy trình thẩm định bên dưới.


## Quy trình thẩm định

1. Chuyên gia đọc `knowledge/main-stars.ts` và `knowledge/others.ts`, đối chiếu với ấn bản cụ thể, sửa nếu cần.
2. Thêm nguồn vào `SOURCES` (tên sách, tác giả, năm, trang).
3. Ghi vào `REVIEWS` trong `knowledge/catalog.ts`, ví dụ `"main.tu-vi@menh": "verified"`.
4. Tăng `KNOWLEDGE_VERSION`, chạy `npm test`.

Nên bắt đầu từ 14 chính tinh ở cung Mệnh, sau đó các cặp sao đồng cung, rồi các cung còn lại.

## Quy tắc biên soạn

Không dự đoán bệnh tật, tuổi thọ, số con, ngoại tình, ly hôn, thu nhập. Không khẳng định tuyệt đối, không gây sợ để bán hàng. Test tự động chặn một số cụm từ cấm.

## Giấy phép

`iztro`, `lunar-typescript` (MIT) chỉ dùng trong kiểm thử. Không dùng mã âm lịch của Hồ Ngọc Đức vì giấy phép phi thương mại.
