export interface LegalPage { title: string; lead: string; updated?: string; /** Hiện thẻ Facebook, Zalo, TikTok, email ở đầu trang. */ contact?: boolean; sections: { h: string; p: string[] }[] }

/** Ngày hiệu lực của bản chính sách hiện tại. Sửa nội dung thì cập nhật ngày này. */
const UPDATED = "18/12/2026";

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
    lead: "Những điều bạn đồng ý khi dùng Kim Tuyền Thanh.",
    updated: UPDATED,
    sections: [
      { h: "Mục đích của nội dung", p: ["Nội dung phục vụ tham khảo, tìm hiểu văn hóa và suy ngẫm cá nhân, không phải lời tiên đoán hay lời khuyên chuyên môn. Bạn tự chịu trách nhiệm về các quyết định của mình. Xem thêm trang Giới hạn trách nhiệm."] },
      { h: "Độ tuổi", p: ["Bạn cần từ 16 tuổi trở lên để tạo tài khoản và mua lượt xem. Người chưa đủ 16 tuổi chỉ dùng khi có cha mẹ hoặc người giám hộ đồng ý và hướng dẫn."] },
      { h: "Tài khoản", p: ["Bạn không cần tài khoản để nhập thông tin và xem phần tóm tắt. Để xem kết quả đầy đủ cần tài khoản và lượt xem. Hãy dùng email của chính bạn và giữ mật khẩu an toàn; mọi lượt dùng từ tài khoản của bạn được tính cho bạn."] },
      { h: "Lượt xem và thanh toán", p: ["Mỗi tài khoản mới được tặng 1 lượt. Giá, cách dùng lượt và điều kiện hoàn tiền nằm trong Chính sách thanh toán, là một phần của điều khoản này."] },
      { h: "Thông tin của người khác", p: ["Chỉ nhập và lưu ngày giờ sinh, họ tên của người khác khi họ đồng ý; với trẻ em, khi bạn là cha mẹ hoặc người giám hộ."] },
      { h: "Sử dụng hợp lý", p: ["Không dùng công cụ tự động để gửi yêu cầu ồ ạt hay sao chép hàng loạt nội dung, không tìm cách truy cập dữ liệu của người khác hoặc vượt qua cơ chế lượt xem, không dùng nội dung để đe dọa, lừa đảo hay trục lợi."] },
      { h: "Tạm khóa tài khoản", p: ["Khi tài khoản vi phạm các điều trên, chúng tôi có thể tạm khóa hoặc chấm dứt tài khoản. Lượt và gói tháng của tài khoản bị chấm dứt do vi phạm không được hoàn tiền."] },
      { h: "Bản quyền", p: ["Văn bản luận giải, hình lá bài, giao diện và mã nguồn thuộc về Kim Tuyền Thanh. Bạn được trích dẫn ngắn cho mục đích cá nhân, không được sao chép để kinh doanh khi chưa có sự đồng ý."] },
      { h: "Thay đổi điều khoản", p: ["Khi điều khoản hoặc chính sách thay đổi, ngày cập nhật ở đầu trang sẽ đổi theo. Thay đổi không áp dụng ngược cho lượt và gói tháng bạn đã mua trước đó."] },
      { h: "Luật áp dụng", p: ["Điều khoản này áp dụng theo pháp luật Việt Nam. Tranh chấp trước hết được giải quyết bằng thương lượng; nếu không thành, các bên có quyền đưa ra cơ quan có thẩm quyền theo quy định."] },
    ],
  },
  "chinh-sach-bao-mat": {
    title: "Chính sách bảo mật",
    lead: "Ngày giờ sinh là thông tin riêng tư. Chúng tôi giữ càng ít càng tốt.",
    updated: UPDATED,
    sections: [
      { h: "Khi bạn lập lá số mà không đăng nhập", p: ["Ngày giờ sinh được gửi tới máy chủ để tính rồi trả kết quả về. Chúng tôi không lưu lại trên máy chủ, không ghi vào nhật ký và không đưa vào đường dẫn."] },
      { h: "Công cụ tính trên trình duyệt", p: ["Một số công cụ (Thần số học, Tarot, Kinh Dịch, Phong thủy, Sim số, Biển số xe, Đặt tên, Lịch vạn niên…) tính hoàn toàn trên máy bạn. Ngày sinh, năm sinh, câu hỏi, họ tên, số điện thoại và biển số bạn nhập vào các công cụ này không được gửi tới máy chủ và không đưa vào đường dẫn."] },
      { h: "Kết quả đang xem trong thẻ trình duyệt", p: ["Để tải lại trang không mất kết quả, kết quả bạn đang xem được giữ trong bộ nhớ phiên (sessionStorage) của chính thẻ trình duyệt đó. Đóng thẻ hoặc đăng xuất là bị xóa. Chúng tôi không dùng bộ nhớ lâu dài (localStorage) hay cookie cho việc này."] },
      { h: "Khi mở kết quả bằng lượt", p: ["Để bạn xem lại một kết quả đã mở mà không tốn thêm lượt, trình duyệt chỉ gửi lên máy chủ một mã băm SHA-256 của thông tin đã nhập, không gửi bản thân thông tin đó. Máy chủ băm thêm một lần với khóa bí mật và mã tài khoản rồi mới lưu, nên từ mã này không dò ngược ra được ngày sinh, họ tên hay câu hỏi.", "Khi bạn mua lượt, chúng tôi lưu mã đơn, gói, số tiền và trạng thái thanh toán. Việc thanh toán diễn ra trên trang thanh toán của đối tác cổng thanh toán được cấp phép; chúng tôi không nhận và không lưu thông tin thẻ hay tài khoản ngân hàng của bạn."] },
      { h: "Khi bạn chọn lưu", p: ["Chúng tôi chỉ lưu sau khi bạn bấm đồng ý. Dữ liệu gồm họ tên trong hồ sơ, quan hệ với bạn (bản thân, con, bố mẹ…), ngày giờ sinh, nơi sinh nếu bạn nhập, giới tính dùng để tính. Mục đích duy nhất là để bạn mở lại các công cụ mà không phải nhập lại. Kết quả xem từ hồ sơ (lá số, các con số, hướng nhà…) được tính lại mỗi lần mở và không được lưu.", "Mỗi tài khoản chỉ đọc được dữ liệu của chính mình; quy tắc này được thực thi ngay trong cơ sở dữ liệu."] },
      { h: "Tài khoản", p: ["Chúng tôi lưu email để đăng nhập. Mật khẩu do dịch vụ xác thực Supabase xử lý và chúng tôi không đọc được. Nếu bạn chọn Tiếp tục với Google, Google gửi cho chúng tôi email, tên và ảnh đại diện của tài khoản Google; chúng tôi chỉ dùng email để đăng nhập và liên hệ về tài khoản, không lấy danh bạ, lịch hay dữ liệu nào khác, và không đăng gì lên tài khoản Google của bạn. Email xác nhận đăng ký và đặt lại mật khẩu được gửi từ hộp thư của Kim Tuyền Thanh qua máy chủ thư (SMTP); địa chỉ email của bạn chỉ được dùng để gửi những thư đó. Trình duyệt giữ cookie phiên đăng nhập."] },
      { h: "Cookie quảng cáo (Meta Pixel)", p: [
        "Chỉ khi bạn bấm Đồng ý ở thông báo cookie, website mới tải Meta Pixel của Meta (Facebook) để đo hiệu quả quảng cáo. Từ chối hoặc chưa chọn thì không tải gì của Meta. Bạn đổi ý bất cứ lúc nào bằng nút Cài đặt cookie quảng cáo ở chân trang; lựa chọn được lưu trong bộ nhớ trình duyệt (localStorage) của bạn.",
        "Pixel chỉ hoạt động ở các trang chung: trang chủ, bảng giá, giới thiệu, liên hệ, các trang chính sách và trang kết quả thanh toán. Không hoạt động ở các trang công cụ, kết quả luận giải, kiến thức theo chủ đề, hồ sơ, tài khoản hay quản trị.",
        "Sự kiện gửi đi: xem trang (ở các trang chung kể trên), hoàn tất đăng ký (sau khi xác minh email), bắt đầu thanh toán và thanh toán thành công, kèm số tiền của đơn (VNĐ). Không gửi họ tên, email, số điện thoại, ngày giờ sinh, giới tính, lá số, câu hỏi, tên công cụ hay kết quả luận giải. Tự động so khớp nâng cao và tự động thu thập nội dung trang, biểu mẫu đều bị tắt. Meta xử lý dữ liệu này theo chính sách của Meta.",
      ] },
      { h: "Nơi lưu trữ và chia sẻ", p: ["Chúng tôi không bán dữ liệu và không gửi ngày giờ sinh cho dịch vụ AI bên thứ ba. Dữ liệu tài khoản, hồ sơ và đơn mua nằm trên hạ tầng của Supabase; máy chủ của dịch vụ này có thể đặt ở ngoài Việt Nam. Chúng tôi chỉ cung cấp dữ liệu cho cơ quan nhà nước khi pháp luật yêu cầu."] },
      { h: "Giữ dữ liệu bao lâu", p: ["Hồ sơ được giữ đến khi bạn xóa. Mã kết quả đã mở và lịch sử đơn mua được giữ trong thời gian tài khoản còn hoạt động."] },
      { h: "Quyền của bạn", p: ["Bạn xem, sửa hoặc xóa được từng hồ sơ bất cứ lúc nào, và có thể rút lại sự đồng ý lưu dữ liệu bằng cách xóa hồ sơ. Bạn có quyền khiếu nại về việc xử lý dữ liệu cá nhân qua trang Liên hệ hoặc tới cơ quan có thẩm quyền."] },
    ],
  },
  "chinh-sach-thanh-toan": {
    title: "Chính sách thanh toán",
    lead: "Giá lượt xem, cách dùng lượt và điều kiện hoàn tiền.",
    updated: UPDATED,
    sections: [
      { h: "Miễn phí và trả phí", p: ["Nhập thông tin và xem phần tóm tắt của mọi công cụ đều miễn phí. Kiến thức, lịch âm dương, ngày lễ, tiết khí và tra cứu nhanh ngũ hành, cung mệnh luôn miễn phí. Xem kết quả đầy đủ cần 1 lượt."] },
      { h: "Bảng giá", p: ["1 lượt: 20.000đ. 10 lượt: 100.000đ. Gói tháng: 149.000đ, không giới hạn số lượt xem trong 30 ngày kể từ lúc thanh toán: mở bao nhiêu kết quả cũng được, ở mọi công cụ, không bị trừ lượt. Giá là số tiền bạn chuyển, không thu thêm phí nào khác; không có gia hạn tự động.", "Mỗi tài khoản mới được tặng 1 lượt. Giá có thể thay đổi; thay đổi không ảnh hưởng tới lượt và gói tháng đã mua."] },
      { h: "Cách tính lượt", p: ["Mở một kết quả dùng 1 lượt. Xem lại kết quả đó với đúng thông tin đã nhập không tốn thêm lượt. Đổi thông tin (ví dụ ngày giờ sinh khác, người khác, lần trải bài mới) là một kết quả mới. Khi gói tháng còn hạn, mở kết quả không trừ lượt.", "Lượt mua không hết hạn và không chuyển được sang tài khoản khác."] },
      { h: "Thanh toán", p: ["Thanh toán bằng chuyển khoản ngân hàng qua mã VietQR. Kim Tuyền Thanh không nhận và không lưu thông tin thẻ hay tài khoản ngân hàng. Lượt được cộng tự động khi hệ thống xác nhận đã nhận đủ tiền.", "Kim Tuyền Thanh không xuất hóa đơn giá trị gia tăng (VAT) cho các gói lượt xem."] },
      { h: "Hoàn tiền", p: ["Lượt đã mua (kể cả lượt chưa dùng) và gói tháng không được hoàn tiền, vì nội dung được mở ngay khi bạn dùng và lượt không hết hạn.", "Trường hợp ngoại lệ do lỗi hệ thống: bạn đã chuyển tiền mà không được cộng lượt, bị trừ tiền hai lần cho cùng một đơn, hoặc chuyển dư so với giá gói. Hãy liên hệ qua trang Liên hệ kèm mã đơn và ảnh chụp giao dịch. Chúng tôi kiểm tra và cộng lượt hoặc hoàn tiền về đúng tài khoản đã chuyển trong vòng 7 ngày làm việc kể từ khi nhận đủ thông tin."] },
      { h: "Nội dung mua là gì", p: ["Bạn trả tiền cho việc xem đầy đủ nội dung tham khảo, tìm hiểu văn hóa. Kim Tuyền Thanh không bán dịch vụ hóa giải, cải vận hay cam kết bất kỳ kết quả nào trong đời sống."] },
    ],
  },
  "gioi-han-trach-nhiem": {
    title: "Giới hạn trách nhiệm",
    lead: "Tử Vi, Bát Tự, Thần số học, chiêm tinh, tarot, Kinh Dịch, phong thủy, xem tuổi, chọn ngày và ý nghĩa con số, tên gọi là những hệ thống quan niệm truyền thống, chưa được khoa học chứng minh có khả năng dự đoán tương lai.",
    updated: UPDATED,
    sections: [
      { h: "Không phải lời tiên đoán", p: ["Kết quả không cho biết chắc chắn điều gì sẽ xảy ra. Đừng đưa ra quyết định lớn như chuyện học hành, công việc, hôn nhân, mua nhà, chọn ngày hay đặt tên chỉ vì một nhận định trên Kim Tuyền Thanh."] },
      { h: "Không thay thế chuyên gia", p: ["Nội dung không phải tư vấn y tế, tâm lý, pháp lý, tài chính, đầu tư hay xây dựng. Khi cần, hãy tìm người có chuyên môn."] },
      { h: "Khác biệt giữa các trường phái", p: ["Mỗi môn có nhiều trường phái và sách vở khác nhau. Kết quả ở đây tính theo quy tắc chúng tôi ghi rõ trên từng trang; nơi khác tính theo quy tắc khác có thể cho kết quả khác. Chúng tôi cố gắng tính đúng nhưng không bảo đảm nội dung hoàn toàn không có sai sót."] },
      { h: "Dịch vụ", p: ["Website được cung cấp theo hiện trạng. Chúng tôi cố gắng để website hoạt động liên tục nhưng không bảo đảm không bao giờ gián đoạn, nhất là khi bảo trì, khi nhà cung cấp hạ tầng gặp sự cố hoặc vì lý do bất khả kháng."] },
      { h: "Mức trách nhiệm", p: ["Trong phạm vi pháp luật cho phép, Kim Tuyền Thanh không chịu trách nhiệm về thiệt hại phát sinh từ việc bạn dựa vào nội dung để ra quyết định. Nếu có trách nhiệm bồi thường, mức tối đa bằng số tiền bạn đã trả cho Kim Tuyền Thanh trong 30 ngày trước khi phát sinh sự việc. Điều này không làm mất các quyền của người tiêu dùng mà pháp luật bảo đảm."] },
      { h: "Nếu nội dung làm bạn lo lắng", p: ["Hãy dừng đọc và nói chuyện với người bạn tin. Nếu nỗi lo kéo dài, hãy gặp bác sĩ hoặc chuyên gia tâm lý."] },
    ],
  },
  "lien-he": {
    title: "Liên hệ",
    lead: "Nhắn cho Kim Tuyền Thanh qua Facebook, Zalo hoặc gửi email tới contact@kimtuyenthanh.com. Theo dõi TikTok @kimtuyenthanh2026 để xem video mới.",
    contact: true,
    sections: [
      { h: "Thanh toán chưa được cộng lượt", p: ["Hãy gửi mã đơn (nằm trong nội dung chuyển khoản, dạng KTT…) và ảnh chụp giao dịch. Chúng tôi kiểm tra và xử lý trong vòng 7 ngày làm việc."] },
      { h: "Dữ liệu cá nhân", p: ["Xóa từng hồ sơ bạn làm được ngay trong trang Hồ sơ của tôi. Câu hỏi hay khiếu nại về dữ liệu cá nhân, hãy nhắn qua một trong các kênh trên."] },
      { h: "Lưu ý an toàn", p: ["Kim Tuyền Thanh không bao giờ hỏi mật khẩu hay mã OTP, và không nhận chuyển khoản ngoài trang thanh toán của website. Không bán vật phẩm hay dịch vụ hóa giải qua tin nhắn."] },
    ],
  },
};
