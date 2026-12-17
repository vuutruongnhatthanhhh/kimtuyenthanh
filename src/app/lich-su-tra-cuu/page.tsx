import { permanentRedirect } from "next/navigation";

/** Lịch sử tra cứu đã gộp vào Hồ sơ của tôi: lá số đã lưu hiện trong trang của từng người. */
export default function Moved() {
  permanentRedirect("/ho-so-cua-toi");
}
