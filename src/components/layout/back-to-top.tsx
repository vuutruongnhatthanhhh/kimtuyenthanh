"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Nút trở về đầu trang, hiện khi đã cuộn xuống quá một màn hình. */
export function BackToTop() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const update = () => setShown(window.scrollY > window.innerHeight * 0.8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    // Chuyển tiêu điểm lên đầu nội dung để người dùng bàn phím không bị lạc khi nút ẩn đi.
    document.getElementById("noi-dung")?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Về đầu trang"
      title="Về đầu trang"
      className={cn(
        "no-print fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 grid size-12 place-items-center rounded-full border border-gold/60 bg-umber/90 text-gold-soft shadow-lift backdrop-blur transition-all duration-300 hover:border-gold hover:bg-raised hover:text-gold sm:right-6 sm:bottom-6",
        shown ? "visible translate-y-0 opacity-100" : "invisible translate-y-3 opacity-0",
      )}
    >
      <ArrowUp className="size-5" aria-hidden="true" />
    </button>
  );
}
