# Lộ trình

## Trước khi mở cho khách

1. Kết nối Supabase theo [supabase-setup.md](supabase-setup.md) và kiểm tra trên project thật.
2. Chuyên gia thẩm định nội dung luận giải, theo [knowledge-sources.md](knowledge-sources.md).
3. Luật sư rà soát điều khoản và chính sách bảo mật; bổ sung thông tin pháp nhân và cách liên hệ ở `src/config/legal.ts`.
4. Cấu hình tên miền, SMTP, giới hạn tần suất dùng chung.

## Tử Vi giai đoạn 2

Bảng miếu hãm, đại vận và lưu niên, xuất PDF, các sao còn thiếu.

## Các module tiếp theo

Bát Tự đã mở (12/2026); còn thiếu lưu vào tài khoản, giờ mặt trời thực, dụng thần. Thần số học đã mở (12/2026), tính hoàn toàn trên trình duyệt; còn thiếu lưu vào tài khoản và so hai người. Tình duyên đã mở (12/2026): xem tuổi, cung phi, Bát Tự, Thần số học, năm cưới theo tục lệ; còn thiếu so cung Phu Thê trong Tử Vi và lưu vào tài khoản. Chiêm tinh đã mở (12/2026): bản đồ sao, hệ nhà Whole Sign; còn thiếu hệ Placidus, nhập toạ độ tùy ý, vận hạn (transit). Tarot đã mở (12/2026): 78 lá, 5 kiểu trải bài, xáo bằng crypto trên trình duyệt; còn thiếu lưu lượt rút vào tài khoản, thêm kiểu trải bài và tranh minh họa riêng cho từng lá. Kinh Dịch đã mở (12/2026): 64 quẻ, gieo xu, nhập quẻ tự gieo, Mai Hoa theo thời gian, quy tắc hào động của Chu Hy; còn thiếu lưu quẻ, cỏ thi, Mai Hoa đầy đủ và Lục Hào. Phong thủy nhà cửa đã mở (12/2026): Bát Trạch theo tuổi, đánh giá hướng nhà bằng hướng hoặc số độ, bố trí từng phòng, màu theo mệnh, năm làm nhà; còn thiếu vẽ mặt bằng, Huyền Không Phi Tinh và lưu kết quả. Phong thủy văn phòng đã mở (12/2026): hướng bàn làm việc theo tuổi và mục tiêu, tự kiểm tra chỗ ngồi theo Tứ tượng, bố trí 7 khu vực, 16 cây hợp mệnh; còn thiếu chọn ngày khai trương, mặt bằng văn phòng và lưu kết quả. Sim số đã mở (12/2026): ý nghĩa từng số, dạng đuôi, cặp số, quẻ Mai Hoa, âm dương, nút, ngũ hành, hợp mệnh, so sánh ba số, đầu số nhà mạng; còn thiếu tra nhà mạng hiện tại khi đã chuyển mạng và lưu kết quả. Biển số xe đã mở (12/2026): đọc biển ô tô, xe máy, dạng số đẹp, nút, quẻ, hợp mệnh, màu xe, so sánh ba biển, mã tỉnh; còn thiếu cập nhật mã tỉnh sau sắp xếp 2025 và lưu kết quả. Đặt tên đã mở (12/2026): gợi ý tên theo ý nghĩa, mệnh, âm điệu; phân tích họ tên; từ điển chữ Hán Việt; còn thiếu mở rộng từ điển (cần người biết chữ Hán rà soát), thống kê độ phổ biến của tên, lưu danh sách tên yêu thích. Lịch vạn niên đã mở (12/2026): lịch tháng, xem ngày, giờ hoàng đạo, trực, nhị thập bát tú, chọn ngày tốt theo việc, 24 tiết khí, ngày lễ; còn thiếu lịch nghỉ Tết cụ thể từng năm, nhắc lịch và xuất .ics. Thứ tự đề xuất tiếp theo: Trợ lý AI, Cửa hàng, rồi các module còn lại. Để mở một module: tạo `src/modules/<tên>`, trang trong `src/app/<slug>`, đổi `status` ở `src/config/services.ts` và `supabase/seed.sql`.

## Cần quyết định kinh doanh

Cửa hàng, Premium và thanh toán; Trợ lý AI (chi phí, và việc gửi dữ liệu ngày sinh ra bên thứ ba cần người dùng đồng ý).
