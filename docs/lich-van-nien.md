# Lịch vạn niên

Module `src/modules/lich-van-nien`, dựng trên engine lịch âm có sẵn ở `src/modules/lich` (đổi ngày âm dương, can chi, nạp âm). Mọi phép tính chạy trên máy (server hoặc trình duyệt), không gọi dịch vụ ngoài. Năm sinh nhập ở trang chọn ngày chỉ nằm trong state của trình duyệt, không vào đường dẫn hay bộ nhớ trình duyệt.

## Trang

| Đường dẫn | Nội dung |
| --- | --- |
| `/lich-van-nien` | Hôm nay theo giờ Việt Nam, lịch tháng (thứ Hai đầu tuần, ngày âm, chấm hoàng đạo, ngày lễ), chi tiết ngày đã chọn, công cụ, bài viết. `force-dynamic` vì mở sẵn ở hôm nay |
| `/lich-van-nien/xem-ngay` | Nhập ngày dương (dd/mm/yyyy) hoặc âm (có tháng nhuận), xem chi tiết; nút ngày trước, ngày sau |
| `/lich-van-nien/ngay-tot` | Chọn việc (7 loại), tháng bắt đầu, 1–3 tháng, năm sinh (không bắt buộc); liệt kê ngày hợp |
| `/lich-van-nien/tiet-khi` | 24 tiết khí của một năm: ngày giờ giao tiết (UTC+7), ngày âm, kinh độ, ý nghĩa |
| `/lich-van-nien/ngay-le` | Lễ tết âm và dương lịch trong năm, lọc lễ âm lịch hoặc ngày nghỉ |
| `/lich-van-nien/kien-thuc`, `.../[slug]` | 8 bài kiến thức |

Ô ngày trong header (màn hình rộng) nay là liên kết tới `/lich-van-nien`. Trang `/tra-cuu` vẫn giữ nguyên.

## Engine (`engine/day.ts`)

- `termsOfYear`: thời điểm Mặt Trời tới mỗi kinh độ 15° (Newton trên `solarLongitude`), đổi sang giờ Việt Nam.
- `termIndexOf`, `solarMonthBranch`: tiết khí và chi tháng theo tiết, lấy vị trí Mặt Trời lúc 24 giờ của ngày. Ngày có giao tiết được tính vào tiết mới.
- `trucIndex`: 12 trực, Kiến là ngày có chi trùng chi tháng tiết khí.
- `thanIndex`: 12 thần trực nhật (“Dần Thân gia Tý…”). Ngày dùng chi của **tháng âm lịch** như lịch vạn niên phổ biến ở Việt Nam; giờ dùng chi ngày.
- `xiuIndex`: nhị thập bát tú, vòng 28 ngày, mốc 01/01/2000 là sao Vị.
- Hỷ thần, Tài thần theo can ngày; tuổi xung là chi lục xung với chi ngày.
- `taboosOf`: Tam nương, Nguyệt kỵ, Dương Công kỵ nhật.
- `holidaysOf`, `holidaysOfYear`: lễ dương lịch, lễ âm lịch (không tính trong tháng nhuận), Giao thừa là ngày cuối tháng Chạp.
- `findGoodDays`: giữ ngày hoàng đạo, trực hợp việc, không phạm ngày kiêng, không xung chi năm sinh. Sao tốt chỉ là thông tin thêm, không dùng để lọc.

Bảng tra ở `data/tables.ts`. Không có điểm số; kết quả chỉ ghi các tiêu chí khớp.

## Kiểm thử

`tests/lich-van-nien.test.ts` đối chiếu với thư viện `lunar-typescript` (chỉ là devDependency, không dùng khi chạy):

- Sao, cát hung của sao, Hỷ thần, Tài thần: khớp mọi ngày 1950–2050.
- Công thức thần trực nhật của ngày và giờ: khớp khi dùng cùng chi tháng.
- 12 trực 1960–2060: chỉ lệch ở những ngày tiết bắt đầu sau 23 giờ, khi ở UTC+8 đã sang ngày hôm sau.
- Giờ tiết khí lệch không quá 2 phút.

E2E: lịch tháng, xem ngày âm, chọn ngày tốt, tiết khí, ngày lễ; axe cho các trang và kết quả.

## Còn thiếu

- Chưa rà nghĩa trực, sao và danh sách việc nên làm với một cuốn lịch vạn sự cụ thể; có thể khác nhau tùy sách.
- Chưa có ngày nghỉ Tết, nghỉ bù cụ thể từng năm (do Chính phủ công bố).
- Chưa lưu ngày đã chọn vào tài khoản, chưa nhắc lịch, chưa xuất lịch (.ics).
