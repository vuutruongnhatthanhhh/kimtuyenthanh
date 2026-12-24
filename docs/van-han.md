# Vận hạn năm

Danh mục xem vận hạn một năm dương lịch (đang đặt `FEATURED_YEAR = 2027`, năm Đinh Mùi) từ ngày sinh. Dùng lại bộ máy Bát Tự: không có engine thiên văn riêng.

## Trang

| Đường dẫn | Nội dung |
|---|---|
| `/van-han` | Trang giới thiệu: tổng quan năm, từng Nhật chủ, Thái Tuế, cách xem. Công khai, không cần lá số. |
| `/van-han/xem-van-han` | Form ngày giờ sinh (dùng `BirthForm`, không biết giờ sinh vẫn xem được). |
| `/van-han/ket-qua` | Kết quả. Dùng chung bộ nhớ lá số với Bát Tự (`useBazi`), nên lập ở đâu cũng xem được ở cả hai. |
| `/van-han/12-con-giap` | Quan hệ 12 con giáp với chi Mùi, đọc được không cần lá số. |

## Tính toán

`engine/fortune.ts`, hàm `computeFortune(chart, year)`:

- Thập thần của can năm đối với Nhật chủ (`annualPillar` của Bát Tự) quyết định chủ đề và điểm nền từng lĩnh vực (`knowledge/gods.ts`).
- Hành của năm (can và chi) so với nhóm hành giúp cân bằng hay nên tiết chế của lá số (`chart.strength`): cộng hoặc trừ 1 điểm.
- Xung, hợp, hình, hại, phá giữa chi năm và từng trụ: trụ tháng ảnh hưởng sự nghiệp, trụ ngày ảnh hưởng tình cảm và sức khỏe (`knowledge/relations.ts`).
- Mười hai tháng: thập thần và hành của tháng, cùng quan hệ chi tháng với chi ngày. Ngày bắt đầu tháng tính từ kinh độ Mặt Trời (`monthStart`), Lập Xuân 2027 rơi vào 4/2.
- Thái Tuế (trị, xung, hình, hại, phá) tính từ chi năm sinh so với chi năm xem.
- Năm cá nhân lấy từ module Thần số học.

## Mở kết quả

Phần mở đầu (tổng quan, điểm bốn lĩnh vực, lĩnh vực Sự nghiệp) miễn phí. Phần còn lại nằm sau `Paywall` với `module="van-han"`; dữ liệu băm gồm thông tin sinh và năm xem, nên đổi năm là một kết quả mới.

## Thêm một năm mới

1. Đổi `FEATURED_YEAR` ở `config.ts`.
2. Viết lại `knowledge/year-2027.ts` thành nội dung của năm mới (bảng 12 con giáp, Thái Tuế, chủ đề năm). Các bảng thập thần và quan hệ trụ không phụ thuộc năm.
3. Đổi chữ “2027” trong `services.ts`, `supabase/seed.sql`, trang chủ và tiêu đề trang.

## Nội dung

Toàn bộ văn bản diễn giải (`knowledge/`) do Kim Tuyền Thanh biên soạn theo cách đọc Tử Bình phổ biến, ghi rõ là tham khảo ở chân mỗi trang.
