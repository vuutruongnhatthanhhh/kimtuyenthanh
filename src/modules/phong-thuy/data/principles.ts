/**
 * Nguyên tắc bố trí theo từng không gian. Mỗi điều gồm quan niệm truyền thống và lý do thực tế,
 * để người đọc tự cân nhắc. Không có điều nào là bắt buộc.
 */
export interface Principle { title: string; belief: string; practical: string }
export interface RoomGuide { id: string; name: string; intro: string; items: Principle[] }

export const ROOMS: RoomGuide[] = [
  {
    id: "cong-cua", name: "Cổng và cửa chính", intro: "Cửa chính được ví như miệng của ngôi nhà, nơi khí và người đi vào.",
    items: [
      { title: "Cửa chính mở về hướng tốt của chủ nhà", belief: "Theo Bát Trạch, cửa chính nên nằm ở một trong bốn hướng tốt, ưu tiên Sinh Khí.", practical: "Khi không đổi được hướng nhà, có thể chỉnh hướng cổng hoặc hướng mở cửa." },
      { title: "Trước cửa thoáng, không bị chắn", belief: "Cột điện, gốc cây lớn, góc nhọn của nhà đối diện chĩa thẳng vào cửa bị coi là “sát khí”.", practical: "Lối vào thông thoáng thì an toàn, dễ đi lại, nhà sáng và thông gió hơn." },
      { title: "Cửa chính không thẳng hàng với cửa sau", belief: "Hai cửa thẳng một đường thì khí vào rồi ra ngay, không tụ lại.", practical: "Tránh gió lùa thẳng qua nhà và giữ sự kín đáo. Có thể đặt bình phong, kệ hoặc cây để chuyển hướng." },
      { title: "Cửa không đối thẳng cầu thang hay nhà vệ sinh", belief: "Cầu thang dốc thẳng ra cửa làm “khí trôi”; nhà vệ sinh đối cửa là kém.", practical: "Người vào nhà không nhìn thẳng vào khu vệ sinh; tránh mùi và va chạm ở chân cầu thang." },
      { title: "Cửa chính cân đối với nhà", belief: "Cửa quá nhỏ thì khí khó vào, quá lớn thì khó giữ.", practical: "Cửa vừa với mặt tiền dễ đi lại, dễ đóng mở và cách nhiệt tốt hơn." },
    ],
  },
  {
    id: "phong-khach", name: "Phòng khách", intro: "Nơi tụ họp, nên sáng sủa, rộng rãi và gọn gàng.",
    items: [
      { title: "Sofa tựa vào tường chắc", belief: "Ghế chính có “chỗ dựa” thì người ngồi vững vàng.", practical: "Ngồi tựa tường, nhìn ra cửa giúp người ta thấy thoải mái và an toàn hơn." },
      { title: "Không đặt gương đối diện cửa chính", belief: "Gương đối cửa “đẩy” khí tốt ra ngoài.", practical: "Tránh giật mình khi bước vào và tránh chói nắng phản xạ." },
      { title: "Giữ khu vực giữa nhà thông thoáng", belief: "Trung cung là tim ngôi nhà, nên sạch và nhẹ.", practical: "Lối đi rộng, dễ dọn dẹp, ánh sáng đi được khắp nhà." },
      { title: "Cây xanh khỏe, tươi", belief: "Cây sống tượng trưng cho sinh khí; cây héo, hoa khô nên bỏ.", practical: "Cây làm dịu mắt và tạo cảm giác dễ chịu; cây chết dễ sinh côn trùng." },
    ],
  },
  {
    id: "phong-ngu", name: "Phòng ngủ", intro: "Không gian nghỉ ngơi, nên yên tĩnh và kín đáo.",
    items: [
      { title: "Đầu giường hướng về hướng tốt", belief: "Đầu giường quay về Thiên Y hoặc Diên Niên của người nằm được coi là tốt.", practical: "Quan trọng không kém là đầu giường tựa tường chắc, không kê sát cửa sổ gió lùa." },
      { title: "Giường không nằm dưới xà ngang", belief: "Xà ngang đè trên giường tạo cảm giác bị “ép”.", practical: "Nhiều người thấy khó ngủ khi có vật nặng phía trên; đóng trần giả là cách đơn giản." },
      { title: "Không đặt gương chiếu thẳng vào giường", belief: "Gương chiếu giường làm phòng ngủ bất an.", practical: "Thức giấc nửa đêm thấy bóng mình trong gương dễ giật mình." },
      { title: "Chân giường không chĩa thẳng ra cửa", belief: "Tư thế này bị kiêng trong dân gian.", practical: "Giường lệch khỏi trục cửa thì kín đáo hơn khi cửa mở." },
      { title: "Hạn chế thiết bị điện quanh giường", belief: "Phòng ngủ thuộc âm, cần tĩnh.", practical: "Ít màn hình, ít đèn nháy giúp dễ ngủ hơn." },
    ],
  },
  {
    id: "bep", name: "Bếp", intro: "Bếp giữ lửa của gia đình. Bát Trạch có nguyên tắc riêng là “tọa hung hướng cát”.",
    items: [
      { title: "Tọa hung hướng cát", belief: "Bếp đặt ở khu vực ứng với một hướng xấu để “đè” cái xấu, còn hướng bếp nhìn về một hướng tốt. Có nhiều cách hiểu hướng bếp: hướng miệng lò, hoặc hướng lưng người đứng nấu.", practical: "Dù theo cách nào, bếp nên ở chỗ thoáng, dễ thoát khói và tiện đi lại." },
      { title: "Bếp không đối diện bồn rửa hay tủ lạnh sát cạnh", belief: "Thủy và hỏa đặt sát hoặc đối nhau là xung khắc.", practical: "Để khoảng cách giữa bếp và bồn rửa giúp bếp gọn, không bắn nước vào bếp nóng." },
      { title: "Sau lưng bếp là tường chắc", belief: "Bếp cần “tựa”, không đặt dưới cửa sổ.", practical: "Gió từ cửa sổ làm lửa chập chờn, tốn gas và dễ nguy hiểm." },
      { title: "Bếp không đối thẳng cửa chính hay cửa nhà vệ sinh", belief: "Lửa bếp lộ ra ngoài hoặc đối khu ô uế là kém.", practical: "Kín đáo hơn và vệ sinh hơn cho khu nấu ăn." },
    ],
  },
  {
    id: "ve-sinh", name: "Nhà vệ sinh", intro: "Nơi cần thoáng và sạch nhất trong nhà.",
    items: [
      { title: "Đặt ở khu vực hướng xấu", belief: "Nhà vệ sinh ở hướng xấu giúp “trấn” cái xấu, không làm hỏng hướng tốt.", practical: "Thường là góc khuất, ít ánh sáng, hợp với chức năng phụ." },
      { title: "Không đặt giữa nhà", belief: "Vệ sinh ở trung cung là điều kiêng kỵ lớn.", practical: "Giữa nhà khó thông gió, mùi dễ lan khắp nơi." },
      { title: "Luôn đóng cửa, có thông gió", belief: "Giữ khí ô uế không lan ra.", practical: "Quạt hút và cửa sổ nhỏ giúp khô ráo, tránh nấm mốc." },
    ],
  },
  {
    id: "ban-tho", name: "Bàn thờ", intro: "Nơi trang nghiêm nhất trong nhà Việt.",
    items: [
      { title: "Đặt ở vị trí cao, yên tĩnh, hướng tốt", belief: "Bàn thờ thường quay về một hướng tốt của gia chủ, phía sau là tường chắc.", practical: "Vị trí cao và ít người qua lại giúp giữ sự trang nghiêm và an toàn với nhang đèn." },
      { title: "Không đặt sát nhà vệ sinh, bếp hay dưới xà", belief: "Tránh khu ô uế và nơi nóng, ồn.", practical: "Tránh khói, mùi và nguy cơ cháy." },
      { title: "Gọn gàng, ít đồ", belief: "Bàn thờ quá nhiều đồ là bày biện thừa.", practical: "Dễ lau chùi, giảm nguy cơ cháy nến." },
    ],
  },
  {
    id: "cau-thang", name: "Cầu thang", intro: "Đường dẫn khí giữa các tầng.",
    items: [
      { title: "Không đặt giữa nhà", belief: "Cầu thang ở trung cung “cắt đôi” ngôi nhà.", practical: "Đặt lệch một bên giúp không gian liền mạch hơn." },
      { title: "Bậc cầu thang chắc, đủ sáng", belief: "Bậc hở, tối tăm là kém.", practical: "An toàn cho trẻ nhỏ và người già." },
    ],
  },
  {
    id: "lam-viec", name: "Góc làm việc, học tập", intro: "Nơi cần tập trung.",
    items: [
      { title: "Ngồi nhìn về hướng Sinh Khí hoặc Phục Vị", belief: "Sinh Khí cho công việc, Phục Vị cho học tập và sự tập trung.", practical: "Quan trọng hơn: ánh sáng đến từ bên cạnh, không chói vào màn hình." },
      { title: "Lưng tựa tường, nhìn thấy cửa", belief: "Có chỗ dựa thì có quý nhân nâng đỡ.", practical: "Không bị giật mình vì người đi vào từ phía sau." },
    ],
  },
  {
    id: "anh-sang", name: "Ánh sáng, không khí, cây và nước", intro: "Những nguyên tắc chung, đúng với mọi ngôi nhà.",
    items: [
      { title: "Nhà sáng, thoáng, sạch", belief: "Khí tốt cần lưu thông và không bị tù đọng.", practical: "Đây cũng là điều kiến trúc và y tế khuyến nghị." },
      { title: "Bể cá, đài phun nước đặt đúng chỗ", belief: "Nước tượng trưng cho tài lộc; thường đặt ở phía trước hoặc bên trái nhà (nhìn từ trong ra), tránh phòng ngủ.", practical: "Nước cần sạch và chảy; nước tù dễ sinh muỗi." },
      { title: "Dọn đồ hỏng, đồ thừa", belief: "Đồ vỡ, đồng hồ chết, đồ không dùng làm khí trì trệ.", practical: "Nhà gọn thì dễ sống, dễ dọn và dễ chịu hơn." },
    ],
  },
];
