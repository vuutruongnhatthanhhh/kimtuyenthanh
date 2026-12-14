import type { RoomGuide } from "@/modules/phong-thuy/data/principles";

/** Bố trí văn phòng theo khu vực. Mỗi điều gồm quan niệm và lý do thực tế. */
export const OFFICE_SPACES: RoomGuide[] = [
  {
    id: "cua-le-tan", name: "Cửa chính và lễ tân", intro: "Ấn tượng đầu tiên của khách và nhân viên mỗi sáng.",
    items: [
      { title: "Cửa chính rộng, sáng, không bị chắn", belief: "Cửa là miệng hút khí; cửa thoáng thì khí và khách dễ vào.", practical: "Lối vào rõ ràng giúp khách tìm đường, an toàn khi thoát hiểm." },
      { title: "Quầy lễ tân đặt gần cửa, quay mặt ra cửa", belief: "Lễ tân là người “đón khí” cho cả văn phòng.", practical: "Khách được chào ngay, lễ tân kiểm soát được người ra vào." },
      { title: "Không thấy thẳng nhà vệ sinh từ cửa", belief: "Khu ô uế đối cửa làm hỏng khí vào.", practical: "Giữ hình ảnh chỉn chu với khách." },
      { title: "Bảng tên, logo sáng rõ, sạch", belief: "Bảng hiệu là bộ mặt, cần sáng và ngay ngắn.", practical: "Khách dễ nhận ra, tăng sự tin cậy." },
    ],
  },
  {
    id: "giam-doc", name: "Phòng giám đốc, người quản lý", intro: "Nơi ra quyết định, cần vững và kín.",
    items: [
      { title: "Đặt ở vị trí sâu bên trong, xa cửa chính", belief: "Vị trí sâu là nơi khí tụ, hợp với người cầm trịch.", practical: "Ít bị làm phiền, tiện cho các cuộc trao đổi riêng." },
      { title: "Ngồi tựa tường, nhìn ra cửa phòng nhưng không thẳng cửa", belief: "Có chỗ dựa (Huyền Vũ) và thấy được người đến là vị trí chủ động.", practical: "Thấy người vào mà không bị lộ màn hình, giấy tờ." },
      { title: "Bàn rộng vừa phải, phía trước có khoảng trống", belief: "Minh đường rộng thì tầm nhìn xa.", practical: "Đủ chỗ cho ghế khách và lối đi." },
      { title: "Không ngồi dưới xà, không quay lưng ra cửa sổ lớn", belief: "Sau lưng trống là thiếu chỗ dựa.", practical: "Ánh sáng sau lưng làm người đối diện khó nhìn mặt mình và gây chói màn hình." },
      { title: "Hướng ngồi theo tuổi người dùng phòng", belief: "Chọn hướng Sinh Khí hoặc một hướng tốt theo cung phi.", practical: "Khi không chọn được hướng, ưu tiên vị trí tựa tường và thấy cửa." },
    ],
  },
  {
    id: "khu-chung", name: "Khu làm việc chung", intro: "Nơi phần lớn mọi người dành tám tiếng mỗi ngày.",
    items: [
      { title: "Lối đi thông, không chặn bởi thùng hàng", belief: "Khí lưu thông thì công việc trôi chảy.", practical: "Đi lại an toàn, thoát hiểm nhanh." },
      { title: "Tránh hai bàn đối diện sát nhau", belief: "Ngồi đối mặt trực diện dễ sinh va chạm.", practical: "Ít bị nhìn chằm chằm, ít nghe tiếng nói trực tiếp, dễ tập trung." },
      { title: "Không xếp bàn thành dãy dài thẳng cửa", belief: "Dãy thẳng như mũi tên dẫn khí đi quá nhanh.", practical: "Giảm tiếng ồn và gió lùa dọc phòng." },
      { title: "Có vách thấp hoặc cây ngăn giữa các nhóm", belief: "Vách thấp giúp khí tụ ở từng nhóm.", practical: "Giảm tiếng ồn, tạo cảm giác riêng tư mà vẫn thông thoáng." },
    ],
  },
  {
    id: "phong-hop", name: "Phòng họp", intro: "Nơi bàn bạc, cần cân bằng và tập trung.",
    items: [
      { title: "Bàn họp tròn hoặc oval cho họp nội bộ", belief: "Bàn tròn không có góc nhọn, tượng trưng cho sự hòa hợp.", practical: "Mọi người nhìn thấy nhau, ít cảm giác thứ bậc." },
      { title: "Người chủ trì ngồi tựa tường, đối diện cửa", belief: "Vị trí chủ tọa cần chỗ dựa.", practical: "Thấy được người ra vào, bao quát cả phòng." },
      { title: "Ánh sáng đủ, không chói màn chiếu", belief: "Phòng sáng thì ý tưởng sáng.", practical: "Rèm và đèn điều chỉnh được giúp trình chiếu rõ." },
    ],
  },
  {
    id: "ban-ca-nhan", name: "Bàn làm việc cá nhân", intro: "Phần bạn tự quyết được nhiều nhất.",
    items: [
      { title: "Lưng tựa, nhìn thấy cửa, không thẳng cửa", belief: "Ba điều cơ bản của vị trí chủ động.", practical: "Ít giật mình, ít bị làm phiền, dễ tập trung." },
      { title: "Trái cao, phải thấp", belief: "Thanh Long bên trái nên cao hơn Bạch Hổ bên phải.", practical: "Đồ ít dùng (tủ, đèn) bên trái; đồ hay dùng bên tay phải cho người thuận tay phải." },
      { title: "Màn hình ngang tầm mắt, cách một sải tay", belief: "Phía trước (Chu Tước) nên thoáng, không bị đè.", practical: "Giảm mỏi cổ và mắt." },
      { title: "Bàn gọn, dây điện gom lại", belief: "Dây rối là khí rối.", practical: "Tránh vấp, dễ lau dọn." },
    ],
  },
  {
    id: "cay-nuoc-tranh", name: "Cây, nước và tranh", intro: "Những thứ làm văn phòng sống động hơn.",
    items: [
      { title: "Cây xanh khỏe, thay ngay cây héo", belief: "Cây sống là sinh khí; cây chết là tử khí.", practical: "Cây khỏe làm không gian dễ chịu; cây héo trông thiếu chăm chút." },
      { title: "Bể cá, đài nước đặt ở khu chung, không sau lưng người ngồi", belief: "Nước tượng trưng tài lộc; nước sau lưng là “thủy xung bối”.", practical: "Tiếng nước sát sau lưng gây phân tâm; nước cần sạch và chảy." },
      { title: "Tranh phong cảnh có chiều sâu, tươi sáng", belief: "Tranh núi đặt sau lưng là chỗ dựa; tranh sông nước đặt phía trước.", practical: "Tranh có chiều sâu giúp mắt nghỉ, nhất là khi ngồi đối diện tường." },
    ],
  },
  {
    id: "lam-o-nha", name: "Góc làm việc tại nhà", intro: "Khi phòng ngủ, phòng khách cũng là văn phòng.",
    items: [
      { title: "Tách góc làm việc khỏi giường", belief: "Phòng ngủ thuộc âm (nghỉ), làm việc thuộc dương (động).", practical: "Não dễ phân biệt giờ làm và giờ nghỉ, ngủ ngon hơn." },
      { title: "Không ngồi quay lưng ra cửa phòng", belief: "Vẫn là nguyên tắc chỗ dựa.", practical: "Tránh bị giật mình khi người nhà đi vào, nhất là lúc họp trực tuyến." },
      { title: "Phông nền gọn, có ánh sáng trước mặt khi họp", belief: "Mặt sáng là khí sáng.", practical: "Khuôn mặt rõ trên camera; đèn sau lưng làm mặt tối." },
      { title: "Cuối ngày cất đồ làm việc", belief: "Thu dọn để khí nghỉ ngơi.", practical: "Giúp “tan ca” về mặt tâm lý." },
    ],
  },
];
