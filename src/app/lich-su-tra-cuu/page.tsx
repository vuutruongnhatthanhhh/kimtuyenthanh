import { permanentRedirect } from "next/navigation";

/** Lịch sử tra cứu đã bỏ: mọi thứ nằm ở Hồ sơ của tôi. */
export default function Moved() {
  permanentRedirect("/ho-so-cua-toi");
}
