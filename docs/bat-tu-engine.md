# Engine Bát Tự

Mã nguồn: `src/modules/bat-tu`. Engine là hàm thuần `computeBazi(input)`, không ngẫu nhiên, không gọi mạng. Form dùng chung schema với Tử Vi.

## Các bước

1. Quy giờ sinh về thời điểm UTC theo múi giờ IANA (có lịch sử đổi giờ).
2. Tìm tiết liền trước và kế tiếp bằng kinh độ Mặt Trời (`lich/astronomy.ts`, VSOP87 rút gọn theo Meeus ch. 25 và 32).
3. Trụ năm đổi tại Lập Xuân (315°), trụ tháng đổi tại 12 tiết; can tháng theo ngũ hổ độn.
4. Trụ ngày theo ngày đồng hồ nơi sinh; trụ giờ theo ngũ thử độn.
5. Tàng can, thập thần, trường sinh, nạp âm, không vong cho từng trụ.
6. Đếm ngũ hành, xét mùa sinh (vượng tướng hưu tù tử), ba tiêu chí đắc lệnh, đắc địa, đắc thế.
7. Hợp, xung, hình, hại, phá; tám thần sát phổ biến.
8. Đại vận: chiều theo âm dương năm và giới tính; tuổi khởi vận theo phút (4320 phút = 1 năm).

## Quy ước

| Điểm | Kim Tuyền Thanh chọn | Ghi chú |
| --- | --- | --- |
| Sinh 23:00–23:59 | Trụ ngày sang hôm sau | Có thể chọn giữ ngày cũ (giờ Tý đêm); can giờ luôn theo ngày mới |
| Tàng can Tỵ | Bính, Canh, Mậu | Có sách xếp Mậu trước Canh |
| Lục hợp Ngọ Mùi | Không gán hành | Sách nói Hỏa, sách nói Thổ |
| Thiên Ất Canh | Sửu, Mùi | Có sách xếp Canh cùng Tân ở Dần, Ngọ |
| Dương Nhận | Chỉ tính can dương | |
| Sức mạnh Nhật chủ | Ba tiêu chí, phù ức | Chưa xét tòng cách, hóa khí, điều hậu |

## Đã kiểm chứng gì

- Giờ giao 12 tiết từ 1901 đến 2099: lệch dưới 1 phút so với `lunar-typescript`.
- 1.500 thời điểm ngẫu nhiên: tứ trụ, tàng can, thập thần, trường sinh, không vong khớp `lunar-typescript`.
- 600 thời điểm: chiều đại vận, can chi 8 vận đầu khớp; tuổi khởi vận lệch tối đa 1 tháng (do giờ tiết lệch vài chục giây).
- Phần diễn giải là nội dung biên soạn, chưa có chuyên gia thẩm định.

## Chưa làm

Giờ mặt trời thực, cách cục và dụng thần, điều hậu, tiểu vận, lưu nguyệt, lưu lá số Bát Tự vào tài khoản.

Đổi công thức thì tăng `BAZI_ENGINE_VERSION`, đổi nội dung thì tăng `BAZI_KNOWLEDGE_VERSION` (`domain/types.ts`).
