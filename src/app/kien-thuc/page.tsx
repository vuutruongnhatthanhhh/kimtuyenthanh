import { permanentRedirect } from "next/navigation";

/** Hiện mọi bài kiến thức đều thuộc Tử Vi; tách trang riêng khi có thêm chuyên mục. */
export default function Page() {
  permanentRedirect("/tu-vi/kien-thuc");
}
