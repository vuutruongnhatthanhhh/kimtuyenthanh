import type { PillarKey } from "@/modules/bat-tu/domain/types";

/** Quan hệ giữa địa chi của năm xem (lưu niên) và địa chi từng trụ trong lá số. */
export type BranchRelation = "xung" | "luc-hop" | "tam-hop" | "hinh" | "hai" | "pha";

export const RELATION_NAMES: Record<BranchRelation, string> = {
  xung: "Xung", "luc-hop": "Lục hợp", "tam-hop": "Bán hợp tam hợp", hinh: "Hình", hai: "Hại", pha: "Phá",
};

/** Mỗi trụ đại diện cho một vùng đời sống (quan niệm Tử Bình phổ biến). */
export const PILLAR_AREA: Record<PillarKey, string> = {
  year: "môi trường xung quanh, gốc gác gia đình và các mối quan hệ xã hội",
  month: "công việc, cơ quan, cha mẹ và nền tảng sự nghiệp",
  day: "bản thân, nơi ở và người bạn đời",
  hour: "con cái, dự định dài hạn và giai đoạn về sau",
};

export const RELATION_TEXT: Record<PillarKey, Record<BranchRelation, string>> = {
  year: {
    xung: "Chi năm sinh của bạn xung chi của năm xem, thường gọi là xung Thái Tuế. Xung gợi ý chuyển động: đổi chỗ ở, đổi môi trường, đổi cách làm. Chủ động đổi sớm và có kế hoạch thường nhẹ nhàng hơn chờ bị đổi.",
    "luc-hop": "Chi năm sinh lục hợp với chi của năm xem: dễ có người giúp, được môi trường xung quanh đón nhận, quan hệ xã hội thêm chặt.",
    "tam-hop": "Chi năm sinh thuộc cùng bộ tam hợp với năm xem, nên năm có cảm giác thuận dòng: bạn dễ tìm được người đồng hành và cơ hội cùng hướng.",
    hinh: "Chi năm sinh hình với chi của năm xem. Hình gợi ý va chạm, thủ tục rắc rối, chuyện giấy tờ hoặc cảm giác bị ràng buộc. Cẩn thận lời nói và các cam kết.",
    hai: "Chi năm sinh hại chi của năm xem. Hại gợi ý những tổn hao ngầm: hiểu lầm, bị làm khó từ người thân thiết, chuyện nhỏ kéo dài. Nên giữ lòng tin ở người đáng tin và nói rõ điều chưa rõ.",
    pha: "Chi năm sinh phá chi của năm xem. Phá gợi ý kế hoạch bị xáo lại giữa chừng; hãy để chỗ trống trong lịch và ngân sách.",
  },
  month: {
    xung: "Chi của năm xung chi tháng sinh: vùng công việc và cha mẹ bị động. Dễ đổi vị trí, đổi sếp, đổi hướng nghề hoặc có thay đổi trong gia đình gốc. Chuẩn bị sớm hồ sơ năng lực và quỹ dự phòng.",
    "luc-hop": "Chi của năm lục hợp chi tháng sinh: công việc có người kéo, dễ có đề nghị hợp tác, quan hệ với cấp trên và cha mẹ ấm lên.",
    "tam-hop": "Chi của năm bán hợp với chi tháng sinh: công việc có đà, nhóm làm việc ăn ý, dễ tìm được mô hình hợp tác phù hợp.",
    hinh: "Chi của năm hình chi tháng sinh: dễ vướng thủ tục, kỷ luật, quy định hoặc va chạm với cấp trên. Làm việc đúng quy trình là cách bảo vệ tốt nhất.",
    hai: "Chi của năm hại chi tháng sinh: dễ bị làm khó ngầm trong công việc hoặc bị hiểu sai ý. Ghi lại thỏa thuận quan trọng bằng văn bản.",
    pha: "Chi của năm phá chi tháng sinh: kế hoạch công việc có thể bị đảo giữa chừng. Giữ phương án dự phòng.",
  },
  day: {
    xung: "Chi của năm xung chi ngày sinh: cung bản thân và hôn nhân bị động. Dễ đổi chỗ ở, đổi nếp sống hoặc có xáo động tình cảm; sức khỏe cũng cần để ý hơn. Xung không đồng nghĩa với chia ly, nó thường báo hiệu một thay đổi mà hai người cần cùng đối diện.",
    "luc-hop": "Chi của năm lục hợp chi ngày sinh: duyên tình cảm được thắt chặt, dễ có tin vui về hôn nhân hoặc nơi ở. Hợp cũng có mặt cần cẩn thận là dễ bị “giữ chân” bởi một mối quan hệ hay nơi chốn mà bạn đã không còn hợp.",
    "tam-hop": "Chi của năm bán hợp với chi ngày sinh: bạn dễ cảm thấy được thuận chiều, quan hệ gần gũi thêm hòa hợp.",
    hinh: "Chi của năm hình chi ngày sinh: tình cảm gần gũi dễ có va chạm vì những điều nhỏ, hoặc có chuyện giấy tờ liên quan nhà cửa, hôn nhân. Nói chuyện sớm, đừng dồn.",
    hai: "Chi của năm hại chi ngày sinh: có thể xuất hiện hiểu lầm hay sự xen vào từ bên ngoài ở chuyện tình cảm. Giữ chuyện riêng tư của hai người cho riêng hai người.",
    pha: "Chi của năm phá chi ngày sinh: kế hoạch về nhà cửa hoặc hôn nhân dễ phải điều chỉnh. Linh hoạt thay vì cố giữ nguyên.",
  },
  hour: {
    xung: "Chi của năm xung chi giờ sinh: vùng con cái, dự định dài hạn và hậu vận bị động. Kế hoạch dài hơi có thể phải sửa; chuyện con cái cần quan tâm và lắng nghe nhiều hơn.",
    "luc-hop": "Chi của năm lục hợp chi giờ sinh: dự định dài hạn có người giúp, quan hệ với con cái và người trẻ ấm lên.",
    "tam-hop": "Chi của năm bán hợp với chi giờ sinh: kế hoạch dài hạn có đà tốt, con cái và người đi sau thuận hòa.",
    hinh: "Chi của năm hình chi giờ sinh: chuyện con cái hay kế hoạch dài hạn có thể nảy sinh rắc rối nhỏ. Dành thời gian lắng nghe thay vì áp đặt.",
    hai: "Chi của năm hại chi giờ sinh: dễ hao tâm vì con cái hoặc dự định chưa rõ. Đặt kỳ vọng thực tế.",
    pha: "Chi của năm phá chi giờ sinh: dự định dài hạn có thể phải thay phương án.",
  },
};

/** Can năm với Nhật chủ. */
export const STEM_RELATION_TEXT = {
  hop: "Can của năm hợp với Nhật chủ của bạn: năm nay có sự gắn bó đặc biệt, bạn dễ bị cuốn vào những mối quan hệ, dự án hay cam kết mới. Hợp mang lại duyên nhưng cũng có thể làm bạn thay đổi cách làm quen thuộc, nên chọn lọc điều mình gắn bó.",
  xung: "Can của năm khắc trực tiếp lên Nhật chủ của bạn: cảm giác bị thúc ép, nhiều yêu cầu từ bên ngoài. Hãy chọn lọc việc nhận và giữ nhịp nghỉ.",
} as const;

/** Năm xem so với tuổi (chi năm sinh) theo cách gọi dân gian “phạm Thái Tuế”. */
export type TaiTueKind = "tri" | "xung" | "hinh" | "hai" | "pha";
export const TAI_TUE_NAMES: Record<TaiTueKind, string> = { tri: "Trị Thái Tuế", xung: "Xung Thái Tuế", hinh: "Hình Thái Tuế", hai: "Hại Thái Tuế", pha: "Phá Thái Tuế" };
export const TAI_TUE_TEXT: Record<TaiTueKind, string> = {
  tri: "Bạn tuổi trùng với năm (trị Thái Tuế, còn gọi là năm tuổi). Theo quan niệm dân gian đây là năm nhiều biến động, vừa là thử thách vừa là cơ hội đổi mới. Cách đón nhận thường là chủ động làm điều mới có kế hoạch, giữ sức khỏe và thận trọng khi quyết định lớn.",
  xung: "Tuổi của bạn đối xung với năm (xung Thái Tuế). Theo quan niệm dân gian đây là năm dễ có thay đổi lớn về nơi ở, công việc hoặc mối quan hệ. Chủ động thay đổi có kế hoạch được xem là cách hóa giải tốt hơn chờ biến cố đến.",
  hinh: "Tuổi của bạn hình với năm (hình Thái Tuế). Theo quan niệm dân gian, đây là năm cần cẩn thận lời nói, thủ tục và giao kèo. Mọi thỏa thuận nên rõ ràng bằng văn bản.",
  hai: "Tuổi của bạn hại với năm (hại Thái Tuế). Theo quan niệm dân gian, những tổn hao đến từ chuyện nhỏ tích tụ và những hiểu lầm âm thầm. Giữ liên lạc cởi mở với người thân giúp giảm nhiều.",
  pha: "Tuổi của bạn phá với năm (phá Thái Tuế). Theo quan niệm dân gian, kế hoạch dễ phải điều chỉnh giữa chừng. Linh hoạt và có phương án dự phòng là cách đón năm này.",
};
