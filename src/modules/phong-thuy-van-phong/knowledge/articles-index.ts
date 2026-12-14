/** Danh mục bài kiến thức Phong thủy văn phòng. */
export const OFFICE_ARTICLES = [
  { slug: "tu-tuong", title: "Tứ tượng quanh bàn làm việc", summary: "Thanh Long, Bạch Hổ, Chu Tước, Huyền Vũ và chỗ ngồi vững vàng." },
  { slug: "vi-tri-chu-dong", title: "Vị trí chủ động", summary: "Tựa tường, thấy cửa, không thẳng cửa: ba điều cơ bản." },
  { slug: "huong-ngoi-theo-tuoi", title: "Hướng ngồi theo tuổi", summary: "Chọn hướng nhìn khi ngồi theo cung phi và mục tiêu công việc." },
  { slug: "phong-giam-doc", title: "Phòng giám đốc", summary: "Vị trí phòng, chỗ ngồi, bàn ghế và những điều nên tránh." },
  { slug: "cay-xanh-van-phong", title: "Cây xanh văn phòng", summary: "Chọn cây theo mệnh, theo ánh sáng và những lưu ý an toàn." },
  { slug: "lam-viec-tai-nha", title: "Làm việc tại nhà", summary: "Một góc nhỏ trong nhà mà vẫn ra dáng nơi làm việc." },
  { slug: "khoa-hoc-va-van-phong", title: "Điều khoa học nói về chỗ làm việc", summary: "Ánh sáng, tiếng ồn, cây xanh và tư thế ngồi." },
] as const;

export type OfficeArticleSlug = (typeof OFFICE_ARTICLES)[number]["slug"];
