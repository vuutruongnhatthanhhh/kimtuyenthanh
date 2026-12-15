# Kinh Dịch

Module `src/modules/kinh-dich`. Mọi thứ chạy trên trình duyệt: không có server action, không lưu gì.

## Trang

| Đường dẫn | Nội dung |
| --- | --- |
| `/kinh-dich` | Giới thiệu, ba cách lập quẻ, bát quái, bài viết |
| `/kinh-dich/gieo-que` | Gieo xu trực tuyến, nhập kết quả tự gieo, hoặc lập quẻ Mai Hoa theo thời gian; kết quả hiện ngay bên dưới |
| `/kinh-dich/que` | 64 quẻ theo thứ tự Văn Vương |
| `/kinh-dich/que/[slug]` | Lời quẻ, lời tượng, ý nghĩa, sáu lời hào (và Dụng Cửu, Dụng Lục), hỗ quẻ, thác quẻ, tổng quẻ |
| `/kinh-dich/kien-thuc`, `/kinh-dich/kien-thuc/[slug]` | 7 bài kiến thức, có bảng tra 64 quẻ |

Không có trang `ket-qua`: kết quả mất khi tải lại trang.

## Dữ liệu

- `data/trigrams.ts`: bát quái với số Tiên Thiên, tượng, ngũ hành, vai gia đình, phương vị Hậu Thiên.
- `data/hexagrams.ts`: cấu trúc 64 quẻ (thượng quái, hạ quái, chữ Hán), tên đầy đủ tự ghép từ tượng (ví dụ Địa Thiên Thái), slug `<số>-<tên>`. Sáu hào lưu thành 6 bit, bit 0 là hào Sơ.
- `data/texts-1.ts`, `data/texts-2.ts`: lời quẻ, lời tượng, diễn giải và sáu lời hào, mỗi hào gồm lời hào diễn ý và một câu gợi ý.

Lời quẻ, lời hào được Kim Tuyền Thanh diễn ý sang tiếng Việt hiện đại và rút gọn theo cách hiểu phổ biến, không phải bản dịch nguyên văn. Nên nhờ người am hiểu đối chiếu với một bản dịch Việt có uy tín trước khi coi là chuẩn. Giọng văn gợi mở: không đoán bệnh tật, tuổi thọ, con cái, ly hôn hay tiền bạc.

## Engine

`engine/cast.ts`:

- `cryptoInt` dùng `crypto.getRandomValues`, có rejection sampling. Không dùng `Math.random`.
- `tossCoins`: ba đồng xu, mặt dương 3, mặt âm 2, nên xác suất ra 6/7/8/9 là 1/8, 3/8, 3/8, 1/8.
- `buildCast`: từ sáu giá trị ra bản quẻ, hào động, biến quẻ và hỗ quẻ.
- `maiHoa`: lập quẻ theo năm (địa chi), tháng và ngày âm lịch, cộng giờ (địa chi), theo giờ Việt Nam và số Tiên Thiên. Giờ Tý từ 23h vẫn giữ ngày dương lịch hôm đó.
- `readingGuide`: quy tắc đọc hào động của Chu Hy (Dịch học khải mông), từ 0 đến 6 hào động.

Test (`tests/kinh-dich.test.ts`) kiểm tra: đủ 64 tổ hợp không trùng, vài quẻ đã biết, hỗ/thác/tổng quẻ, xác suất đồng xu, độ đều của `cryptoInt`, một ví dụ Mai Hoa tính tay, và đủ các trường hợp của quy tắc Chu Hy.

## Riêng tư

Câu hỏi chỉ nằm trong state React: không vào URL, localStorage, log hay dịch vụ bên ngoài. Trang gieo quẻ được index vì khi tải chỉ là form trống.

## Còn thiếu

Lưu quẻ vào tài khoản; phép gieo cỏ thi; Mai Hoa đầy đủ (thể dụng, ngũ hành sinh khắc, lập quẻ theo số hoặc chữ); Lục Hào nạp giáp.
