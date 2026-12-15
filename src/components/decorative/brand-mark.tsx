import { useId } from "react";

/** Thân rắn bên trái, quấn quanh đồng tiền; rắn bên phải là ảnh đối xứng qua trục dọc. */
const BODY = "M28.2 31.5C24.2 35 13.4 33.6 10.2 26C7.8 19.6 10 12.4 15.2 9.6";
const MIRROR = "matrix(-1 0 0 1 40 0)";
const HOLE = "var(--color-night)";

function Snake({ tongue }: { tongue?: boolean }) {
  return (
    <>
      <path d={BODY} stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      {/* Vảy: chuỗi chấm dọc sống lưng. */}
      <path d={BODY} stroke={HOLE} strokeWidth=".55" strokeDasharray=".1 1.5" strokeLinecap="round" />
      <path d="M14.2 8.4C16.4 7.3 18.4 8 18.6 9.3C18.4 10.6 16.3 11.2 14.6 10.6Z" fill="currentColor" />
      <circle cx="16.6" cy="8.9" r=".45" fill={HOLE} />
      {tongue && <path d="M18.6 9.3 19.6 9.3M19.6 9.3 20 8.9M19.6 9.3 20 9.7" stroke="currentColor" strokeWidth=".35" strokeLinecap="round" />}
    </>
  );
}

/**
 * Logo Kim Tuyền Thanh: hai con rắn quấn quanh đồng tiền cổ lỗ vuông.
 * Người xưa gọi tiền là "tuyền" (泉), nên "kim tuyền" cũng là tiền vàng.
 * Chỗ hai đuôi bắt chéo được khoét bằng mask nên hiển thị đúng trên mọi màu nền.
 */
export function BrandMark({ className }: { className?: string }) {
  const mask = useId();
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="40" height="40">
          <rect width="40" height="40" fill="white" />
          <path d={BODY} transform={MIRROR} stroke="black" strokeWidth="4.4" strokeLinecap="round" />
        </mask>
      </defs>
      <circle cx="20" cy="20" r="18.6" stroke="currentColor" strokeWidth="1" />
      <circle cx="20" cy="21" r="6.4" fill="currentColor" />
      <circle cx="20" cy="21" r="5" stroke={HOLE} strokeWidth=".5" />
      <rect x="18.1" y="19.1" width="3.8" height="3.8" fill={HOLE} />
      <g mask={`url(#${mask})`}><Snake tongue /></g>
      <g transform={MIRROR}><Snake /></g>
    </svg>
  );
}
