export interface LegalPage { title: string; lead: string; sections: { h: string; p: string[] }[] }

/** Bản thảo do đội phát triển soạn theo cách hệ thống đang vận hành; cần luật sư rà soát trước khi thương mại hóa. */
export const LEGAL_PAGES: Record<string, LegalPage> = {
  "gioi-thieu": {
    title: "Giới thiệu Kim Tuyền Thanh",
    lead: "Một nơi để tìm hiểu kiến thức phương Đông theo cách rõ ràng và bình tĩnh.",
    sections: [
      { h: "Chúng tôi làm gì", p: ["Kim Tuyền Thanh tự động tính và giải thích lá số Tử Vi Đẩu Số, Bát Tự – Tứ Trụ, các con số Thần số học, bản đồ sao chiêm tinh, so tình duyên hai người, và cung cấp công cụ rút bài tarot, gieo quẻ Kinh Dịch, xem hướng nhà và hướng bàn làm việc theo phong thủy Bát Trạch, đọc ý nghĩa sim số và biển số xe theo quan niệm dân gian, gợi ý và phân tích tên, tra lịch vạn niên và chọn ngày theo lịch vạn sự. Bạn nhập ngày giờ sinh (và họ tên, nếu tính Thần số học), hệ thống tính theo quy tắc truyền thống và trình bày kết quả kèm cơ sở của từng nhận định."] },
      { h: "Cách chúng tôi làm việc", p: ["Vị trí các sao do một bộ máy tính toán thực hiện, không do AI tự nghĩ ra. Cùng một ngày giờ sinh luôn cho cùng một lá số.", "Những điểm các trường phái chưa thống nhất được ghi rõ trên lá số. Những gì chưa đủ nguồn thì chưa hiển thị."] },
      { h: "Điều chúng tôi không làm", p: ["Kim Tuyền Thanh không hứa đổi vận, không giải hạn, không dự đoán tai họa, bệnh tật hay tuổi thọ, và không dùng nỗi sợ để bán hàng."] },
    ],
  },
  "dieu-khoan": {
    title: "Điều khoản sử dụng",
    lead: "Những điều bạn nên biết khi dùng Kim Tuyền Thanh.",
    sections: [
      { h: "Mục đích của nội dung", p: ["Nội dung phục vụ tham khảo, tìm hiểu văn hóa và suy ngẫm cá nhân. Bạn tự chịu trách nhiệm về các quyết định của mình."] },
      { h: "Tài khoản", p: ["Bạn không cần tài khoản để nhập thông tin và xem phần tóm tắt. Để xem kết quả đầy đủ cần tài khoản và lượt xem. Nếu tạo tài khoản, hãy giữ mật khẩu an toàn và dùng email của chính bạn."] },
      { h: "Lượt xem", p: ["Mỗi tài khoản mới được tặng 1 lượt. Giá, cách dùng lượt và điều kiện hoàn tiền nằm trong Chính sách thanh toán."] },
      { h: "Thông tin của người khác", p: ["Chỉ nhập và lưu ngày giờ sinh của người khác khi họ đồng ý."] },
      { h: "Sử dụng hợp lý", p: ["Không dùng công cụ tự động để gửi yêu cầu ồ ạt, không tìm cách truy cập dữ liệu của người khác, không dùng nội dung để đe dọa hay trục lợi."] },
    ],
  },
  "chinh-sach-bao-mat": {
    title: "Chính sách bảo mật",
    lead: "Ngày giờ sinh là thông tin riêng tư. Chúng tôi giữ càng ít càng tốt.",
    sections: [
      { h: "Khi bạn lập lá số mà không đăng nhập", p: ["Ngày giờ sinh được gửi tới máy chủ để tính rồi trả kết quả về. Chúng tôi không lưu lại trên máy chủ, không ghi vào nhật ký và không đưa vào đường dẫn."] },
      { h: "Công cụ tính trên trình duyệt", p: ["Một số công cụ (Thần số học, Tarot, Kinh Dịch, Phong thủy, Sim số, Biển số xe, Đặt tên, Lịch vạn niên…) tính hoàn toàn trên máy bạn. Ngày sinh, năm sinh, câu hỏi, họ tên, số điện thoại và biển số bạn nhập vào các công cụ này không được gửi tới máy chủ và không đưa vào đường dẫn."] },
      { h: "Kết quả đang xem trong thẻ trình duyệt", p: ["Để tải lại trang không mất kết quả, kết quả bạn đang xem được giữ trong bộ nhớ phiên (sessionStorage) của chính thẻ trình duyệt đó. Đóng thẻ hoặc đăng xuất là bị xóa. Chúng tôi không dùng bộ nhớ lâu dài (localStorage) hay cookie cho việc này."] },
      { h: "Khi mở kết quả bằng lượt", p: ["Để bạn xem lại một kết quả đã mở mà không tốn thêm lượt, trình duyệt chỉ gửi lên máy chủ một mã băm SHA-256 của thông tin đã nhập, không gửi bản thân thông tin đó. Máy chủ băm thêm một lần với khóa bí mật và mã tài khoản rồi mới lưu, nên từ mã này không dò ngược ra được ngày sinh, họ tên hay câu hỏi.", "Khi bạn mua lượt, chúng tôi lưu mã đơn, gói, số tiền và trạng thái thanh toán. Việc thanh toán diễn ra trên trang của payOS; chúng tôi không nhận và không lưu thông tin thẻ hay tài khoản ngân hàng của bạn."] },
      { h: "Khi bạn chọn lưu", p: ["Chúng tôi chỉ lưu sau khi bạn bấm đồng ý. Dữ liệu gồm họ tên trong hồ sơ, quan hệ với bạn (bản thân, con, bố mẹ…), ngày giờ sinh, nơi sinh nếu bạn nhập, giới tính dùng để tính. Mục đích duy nhất là để bạn mở lại các công cụ mà không phải nhập lại. Kết quả xem từ hồ sơ (lá số, các con số, hướng nhà…) được tính lại mỗi lần mở và không được lưu.", "Mỗi tài khoản chỉ đọc được dữ liệu của chính mình; quy tắc này được thực thi ngay trong cơ sở dữ liệu."] },
      { h: "Tài khoản", p: ["Chúng tôi lưu email để đăng nhập. Mật khẩu do dịch vụ xác thực Supabase xử lý và chúng tôi không đọc được. Email xác nhận đăng ký và đặt lại mật khẩu được gửi từ hộp thư của Kim Tuyền Thanh qua máy chủ thư (SMTP); địa chỉ email của bạn chỉ được dùng để gửi những thư đó. Trình duyệt giữ cookie phiên đăng nhập, không có cookie quảng cáo."] },
      { h: "Chia sẻ", p: ["Chúng tôi không bán dữ liệu và không gửi ngày giờ sinh cho dịch vụ AI bên thứ ba. Khi bật lưu trữ, dữ liệu nằm trên hạ tầng của Supabase."] },
      { h: "Quyền của bạn", p: ["Bạn sửa hoặc xóa được từng hồ sơ bất cứ lúc nào. Trong phần Cài đặt tài khoản, bạn có thể xóa toàn bộ dữ liệu và yêu cầu xóa tài khoản."] },
    ],
  },
  "chinh-sach-thanh-toan": {
    title: "Chính sách thanh toán",
    lead: "Giá lượt xem, cách dùng lượt và điều kiện hoàn tiền.",
    sections: [
      { h: "Miễn phí và trả phí", p: ["Nhập thông tin và xem phần tóm tắt của mọi công cụ đều miễn phí. Kiến thức, lịch âm dương, ngày lễ, tiết khí và tra cứu nhanh ngũ hành, cung mệnh luôn miễn phí. Xem kết quả đầy đủ cần 1 lượt."] },
      { h: "Bảng giá", p: ["1 lượt: 20.000đ. 10 lượt: 100.000đ. Gói tháng: 149.000đ, xem đầy đủ không giới hạn trong 30 ngày kể từ lúc thanh toán. Giá đã gồm các khoản phí; không có gia hạn tự động.", "Mỗi tài khoản mới được tặng 1 lượt."] },
      { h: "Cách tính lượt", p: ["Mở một kết quả dùng 1 lượt. Xem lại kết quả đó với đúng thông tin đã nhập không tốn thêm lượt. Đổi thông tin (ví dụ ngày giờ sinh khác, người khác, lần trải bài mới) là một kết quả mới. Khi gói tháng còn hạn, mở kết quả không trừ lượt.", "Lượt mua không hết hạn và không chuyển được sang tài khoản khác."] },
      { h: "Thanh toán", p: ["Thanh toán qua cổng payOS bằng chuyển khoản hoặc mã QR ngân hàng. Kim Tuyền Thanh không nhận và không lưu thông tin thẻ hay tài khoản ngân hàng. Lượt được cộng khi payOS xác nhận đã nhận đủ tiền."] },
      { h: "Hoàn tiền", p: ["Nếu bạn đã bị trừ tiền mà không được cộng lượt, hoặc bị trừ hai lần cho cùng một đơn, hãy liên hệ kèm mã đơn. Chúng tôi kiểm tra với payOS và cộng lượt hoặc hoàn tiền về tài khoản đã chuyển.", "Lượt đã dùng và gói tháng đã kích hoạt không được hoàn tiền, vì nội dung đã được mở ngay khi dùng."] },
      { h: "Nội dung mua là gì", p: ["Bạn trả tiền cho việc xem đầy đủ nội dung tham khảo, tìm hiểu văn hóa. Kim Tuyền Thanh không bán dịch vụ hóa giải, cải vận hay cam kết bất kỳ kết quả nào trong đời sống."] },
    ],
  },
  "gioi-han-trach-nhiem": {
    title: "Giới hạn trách nhiệm",
    lead: "Tử Vi là quan niệm truyền thống, chưa được khoa học chứng minh có khả năng dự đoán tương lai.",
    sections: [
      { h: "Không thay thế chuyên gia", p: ["Nội dung không phải tư vấn y tế, tâm lý, pháp lý, tài chính hay đầu tư. Khi cần, hãy tìm người có chuyên môn."] },
      { h: "Không phải lời tiên đoán", p: ["Lá số không cho biết chắc chắn điều gì sẽ xảy ra. Đừng đưa ra quyết định lớn chỉ vì một nhận định trong lá số."] },
      { h: "Nếu nội dung làm bạn lo lắng", p: ["Hãy dừng đọc và nói chuyện với người bạn tin. Nếu nỗi lo kéo dài, hãy gặp bác sĩ hoặc chuyên gia tâm lý."] },
    ],
  },
  "lien-he": {
    title: "Liên hệ",
    lead: "Kênh liên hệ đang được thiết lập.",
    sections: [{ h: "Sẽ sớm có", p: ["Địa chỉ hỗ trợ sẽ được công bố tại đây trước khi website mở rộng rãi. Nếu cần xóa dữ liệu, bạn làm được ngay trong phần Cài đặt tài khoản."] }],
  },
};
