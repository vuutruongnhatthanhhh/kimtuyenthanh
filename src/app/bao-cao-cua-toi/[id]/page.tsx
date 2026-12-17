import { permanentRedirect } from "next/navigation";

/** Trang lá số đã lưu đã bỏ: mọi thứ nằm ở Hồ sơ của tôi. */
export default function Moved() {
  permanentRedirect("/ho-so-cua-toi");
}
