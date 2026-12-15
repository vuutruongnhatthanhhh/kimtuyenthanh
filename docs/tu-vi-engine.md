# Engine Tử Vi

Trường phái: Tử Vi Việt Nam, Nam phái (lệ Dương Nam – Âm Nữ). Phạm vi: năm 1900–2100, lịch theo UTC+7. Engine là hàm thuần, không ngẫu nhiên, không gọi mạng.

## Các bước

1. `lich/astronomy.ts`, `lunar.ts`: tính trăng mới và trung khí theo Meeus, suy ra lịch âm và tháng nhuận.
2. `engine/date-info.ts`: quy giờ sinh về giờ Việt Nam, xác định ngày tính lá số, can chi.
3. `engine/placement.ts`: công thức an cung và an sao.
4. `engine/compute-chart.ts`: ghép thành `Chart`, kèm `variants` là các lưu ý riêng của lá số.
5. `interpretation/interpret.ts`: tra kho kiến thức, sinh nhận định kèm cơ sở (cung, sao, quy tắc, nguồn).

## Chọn cách an khi có dị bản

| Điểm | Kim Tuyền Thanh chọn | Ghi chú |
| --- | --- | --- |
| Sinh 23:00–23:59 | Tính sang ngày mới | Người dùng đổi được |
| Tháng nhuận | Theo chính số tháng | Đổi được: từ ngày 16 tính sang tháng sau |
| Hỏa, Linh tuổi Tỵ Dậu Sửu | Hỏa khởi Mão, Linh khởi Tuất | |
| Khôi, Việt can Canh, Tân | Ngọ, Dần | |
| Tứ Hóa can Canh | Nhật, Vũ, Âm, Đồng | Có cảnh báo trên lá số |
| Tứ Hóa can Mậu, Nhâm | Khoa tại Hữu Bật / Tả Phù | Có cảnh báo trên lá số |

## Chưa làm

- Miếu, vượng, đắc, hãm: các nguồn mâu thuẫn. **Cần chuyên gia cung cấp bảng chuẩn.**
- Luận giải đại vận, tiểu hạn, lưu niên.
- Một số sao nhỏ, liệt kê ở `UNIMPLEMENTED` trong `rules/registry.ts`.

## Đã kiểm chứng gì

- Lịch: từng ngày 1930–2100 so với `lunar-typescript` tại UTC+8 (thư viện đó là lịch Trung Quốc), cộng các mốc riêng của UTC+7.
- An sao: 600 lá số so với `iztro` ở những quy tắc hai phái giống nhau. Những quy tắc riêng của Việt Nam chỉ được đối chiếu bằng tài liệu và test theo công thức, **chưa được chuyên gia xác nhận**.

## Nâng phiên bản

Đổi công thức thì tăng `ENGINE_VERSION`, đổi nội dung thì tăng `KNOWLEDGE_VERSION` (trong `domain/chart.ts`). Phiên bản nằm trong khóa chống trùng, nên người dùng lưu được bản mới bên cạnh bản cũ.
