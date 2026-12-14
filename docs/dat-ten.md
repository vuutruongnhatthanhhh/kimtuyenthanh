# Đặt tên

Module `src/modules/dat-ten`. Mọi phép tính chạy trên trình duyệt. Không lưu gì; họ tên không được đưa vào đường dẫn hay bộ nhớ trình duyệt.

## Trang

| Đường dẫn | Nội dung |
| --- | --- |
| `/dat-ten` | Giới thiệu, bốn điều khi chọn tên, bài viết |
| `/dat-ten/goi-y` | Họ, giới tính, ngày sinh dự kiến (dd/mm/yyyy, không bắt buộc), tối đa 3 ý nghĩa mong muốn, chữ đệm cố định (không bắt buộc). Hiện 12 gợi ý mỗi lần, có nút "Xem thêm" |
| `/dat-ten/phan-tich` | Họ tên (2–6 chữ) và ngày sinh (không bắt buộc): nghĩa Hán Việt từng chữ, thanh bằng trắc, âm đầu, hành so với mệnh, con số Thần số học, dạng không dấu và viết tắt |
| `/dat-ten/tu-dien` | 149 chữ, lọc theo chữ hoặc nghĩa (không cần gõ dấu), giới tính, hành, ý nghĩa |
| `/dat-ten/kien-thuc`, `.../[slug]` | 7 bài kiến thức |

## Dữ liệu

`data/names.ts` chứa 149 dòng. Mỗi dòng gồm âm, chữ Hán, nghĩa, hành, giới, nhãn ý nghĩa và vai trò (tên, chữ đệm hay cả hai). Một âm có nhiều chữ Hán thì mỗi chữ là một dòng (Dương 陽/洋, Thanh 清/青…).

Hành chỉ được gán khi bộ thủ hoặc nghĩa đủ rõ; các chữ còn lại để `null` ("chưa rõ"). Nghĩa lấy theo cách hiểu phổ biến và nên được người biết chữ Hán rà lại.

## Engine

Các hàm trong `engine/name.ts`:

- `toneOf`: tìm thanh điệu từ dấu sau khi tách NFD. `isBang` cho biết thanh bằng hay trắc. `toneMixOf` phân loại tên thành: xen kẽ, có cả hai, toàn bằng, toàn trắc.
- `initialOf`: lấy âm đầu, dùng để nhận ra tên có ba chữ cùng âm đầu.
- `splitName`: tách và viết hoa họ tên.
- `analyzeName`: gộp các phần trên. Phần con số dùng `nameNumbers`, một hàm mới thêm vào `than-so-hoc/engine/compute.ts` (không đổi các hàm có sẵn).
- `suggestNames`: ghép mọi cặp chữ đệm và tên hợp giới tính, rồi lọc và xếp như sau:
  1. Bỏ các cặp không khớp ý nghĩa đã chọn, và các tên có ba chữ cùng âm đầu.
  2. Xếp theo số ý nghĩa khớp, rồi số chữ có hành hợp mệnh (bản mệnh và hành sinh mệnh), rồi âm điệu, rồi theo bảng chữ cái.
  3. Mỗi tên chính chỉ xuất hiện tối đa hai lần.

  Không dùng ngẫu nhiên: cùng đầu vào luôn ra cùng kết quả.

Test (`src/modules/dat-ten/tests/name.test.ts`) kiểm tra:

- thanh điệu, âm đầu, kiểu âm điệu;
- tách họ tên;
- phân tích "Nguyễn Minh Anh": Sứ mệnh 9, chữ Minh hợp mệnh Lộ Bàng Thổ;
- gợi ý: đúng giới tính, đúng ý nghĩa, đa dạng, ổn định, giữ được chữ đệm cố định;
- từ điển không trùng dòng.

## Nội dung

- Ngũ hành và con số chỉ để tham khảo; ý nghĩa, âm điệu và phong tục được đặt lên trước.
- Không nói tên nào "khắc" cha mẹ. Không bán dịch vụ "đặt tên cải vận".
- Bài "Pháp luật về họ tên" tóm tắt Điều 26–28 Bộ luật Dân sự 2015 để tham khảo, kèm lời khuyên hỏi cơ quan hộ tịch.
