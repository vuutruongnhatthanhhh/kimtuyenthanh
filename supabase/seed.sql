-- Danh mục dịch vụ, khớp src/config/services.ts. Chạy lại nhiều lần vẫn an toàn.
-- Không chứa dữ liệu người dùng.
insert into public.services (slug, name, category, description, status, display_order, is_featured) values
  ('van-han', 'Vận hạn 2027', 'huyen-hoc', 'Năm Đinh Mùi của riêng bạn: sự nghiệp, tiền bạc, tình cảm, sức khỏe và từng tháng.', 'active', -10, true),
  ('tu-vi', 'Tử Vi Đẩu Số', 'huyen-hoc', 'Lập lá số 12 cung và đọc luận giải có cơ sở rõ ràng.', 'active', 0, true),
  ('bat-tu', 'Bát Tự – Tứ Trụ', 'huyen-hoc', 'Bốn trụ năm, tháng, ngày, giờ và tương quan ngũ hành.', 'active', 10, true),
  ('than-so-hoc', 'Thần số học', 'huyen-hoc', 'Ý nghĩa các con số từ ngày sinh và họ tên.', 'active', 20, true),
  ('tinh-duyen', 'Tình duyên – Hôn nhân', 'huyen-hoc', 'Đặt hai lá số cạnh nhau để cùng suy ngẫm.', 'active', 30, true),
  ('phong-thuy', 'Phong thủy', 'phong-thuy', 'Hướng nhà, bố cục và không gian sống.', 'active', 40, true),
  ('lich-van-nien', 'Lịch vạn niên', 'tien-ich', 'Lịch âm dương, can chi, ngày giờ hoàng đạo và chọn ngày tốt.', 'active', 50, true),
  ('dat-ten', 'Đặt tên', 'phong-thuy', 'Gợi ý tên theo ngũ hành và nghĩa Hán Việt.', 'active', 60, true),
  ('chiem-tinh', 'Chiêm tinh học', 'huyen-hoc', 'Bản đồ sao phương Tây lúc bạn chào đời.', 'active', 70, true),
  ('kinh-dich', 'Kinh Dịch', 'huyen-hoc', 'Sáu mươi tư quẻ và lời khuyên của người xưa.', 'active', 80, true),
  ('tarot', 'Tarot', 'huyen-hoc', 'Bảy mươi tám lá bài để tự đối thoại.', 'active', 90, true),
  ('tro-ly-ai', 'Trợ lý AI', 'tien-ich', 'Hỏi đáp dựa trên lá số bạn đã lập.', 'coming_soon', 100, true),
  ('cua-hang', 'Cửa hàng phong thủy', 'cua-hang', 'Trầm hương, đá tự nhiên và vật phẩm trang trí.', 'coming_soon', 110, true),
  ('phong-thuy-van-phong', 'Phong thủy văn phòng', 'phong-thuy', 'Bố trí bàn làm việc và văn phòng.', 'active', 120, false),
  ('sim-so', 'Sim số', 'phong-thuy', 'Ý nghĩa dãy số điện thoại.', 'active', 130, false),
  ('bien-so-xe', 'Biển số xe', 'phong-thuy', 'Ý nghĩa biển số xe.', 'active', 140, false),
  ('gio-hang', 'Giỏ hàng', 'cua-hang', '', 'coming_soon', 150, false),
  ('don-hang', 'Đơn hàng của tôi', 'cua-hang', '', 'coming_soon', 160, false),
  ('premium', 'Mua lượt xem', 'tien-ich', 'Mua lượt để xem kết quả đầy đủ.', 'active', 170, false)
on conflict (slug) do update set name = excluded.name, category = excluded.category, description = excluded.description,
  status = excluded.status, display_order = excluded.display_order, is_featured = excluded.is_featured;
