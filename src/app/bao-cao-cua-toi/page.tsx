import { permanentRedirect } from "next/navigation";

/** Báo cáo của tôi đã gộp vào Hồ sơ của tôi: lá số đã lưu hiện trong trang của từng người. */
export default function Moved() {
  permanentRedirect("/ho-so-cua-toi");
}
