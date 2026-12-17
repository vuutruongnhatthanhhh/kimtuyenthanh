import { permanentRedirect } from "next/navigation";

/** Báo cáo của tôi đã bỏ: mọi thứ nằm ở Hồ sơ của tôi. */
export default function Moved() {
  permanentRedirect("/ho-so-cua-toi");
}
