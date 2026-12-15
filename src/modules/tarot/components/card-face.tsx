import {
  BellRing, BookOpen, Coins, Crown, Droplets, Flame, Flower2, Footprints, Globe, Heart, Hourglass, Lamp, Landmark, Link, Moon, Scale,
  Shield, ShipWheel, Sprout, Star, Sun, Sword, Wand, Wine, Zap, type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { TarotCard } from "../data/deck";

const ICONS: Record<string, LucideIcon> = { BellRing, BookOpen, Coins, Crown, Droplets, Flame, Flower2, Footprints, Globe, Heart, Hourglass, Lamp, Landmark, Link, Moon, Scale, Shield, ShipWheel, Sprout, Star, Sun, Sword, Wand, Wine, Zap };
const SUIT_TINT: Record<string, string> = { gay: "text-[#a2401f]", coc: "text-[#2f5d7c]", kiem: "text-[#5b5f6b]", tien: "text-[#7a5a16]" };
const PIPS: Record<string, number> = { at: 1, "2": 2, "3": 3, "4": 4, "5": 5, "6": 6, "7": 7, "8": 8, "9": 9, "10": 10 };

/** Mặt bài do Kim Tuyền Thanh tự thiết kế: số hoặc bậc ở trên, biểu tượng ở giữa, tên ở dưới. */
export function CardFace({ card, reversed = false, className }: { card: TarotCard; reversed?: boolean; className?: string }) {
  const Icon = ICONS[card.icon] ?? Star;
  const rank = card.slug.split("-")[0];
  const pips = card.arcana === "minor" ? PIPS[rank] : undefined;
  const tint = card.suit ? SUIT_TINT[card.suit] : "text-[#8a3f1d]";
  return (
    <div className={cn("parchment relative flex aspect-[7/12] flex-col items-center justify-between overflow-hidden rounded-md border border-[#8b6535]/60 p-[6%] text-[#3b2616] shadow-lift", className)}>
      <div className={cn("flex h-full w-full flex-col items-center justify-between rounded-sm border border-[#8b6535]/40 px-[6%] py-[8%]", reversed && "rotate-180")}>
        <span className="font-display text-[0.9em] font-semibold tracking-wider">{card.label}</span>
        {pips && pips > 1 ? (
          <span className={cn("grid w-full grid-cols-2 place-items-center gap-[4%]", pips > 6 && "grid-cols-3", tint)} aria-hidden="true">
            {Array.from({ length: pips }, (_, i) => <Icon key={i} className="size-[1.15em]" strokeWidth={1.6} />)}
          </span>
        ) : (
          <span className={cn("relative flex aspect-square w-[62%] items-center justify-center rounded-full border border-[#8b6535]/40", tint)} aria-hidden="true">
            <Icon className="size-[55%]" strokeWidth={1.3} />
          </span>
        )}
        <span className="text-center font-display text-[0.85em] leading-tight">{card.name}</span>
      </div>
    </div>
  );
}

export function CardBack({ className }: { className?: string }) {
  return (
    <div className={cn("relative aspect-[7/12] overflow-hidden rounded-md border border-gold/50 bg-umber shadow-lift", className)} aria-hidden="true">
      <div className="absolute inset-[6%] rounded-sm border border-gold/40 bg-[radial-gradient(circle_at_center,rgba(201,162,92,0.25)_0,transparent_60%),repeating-linear-gradient(45deg,rgba(201,162,92,0.12)_0_2px,transparent_2px_9px),repeating-linear-gradient(-45deg,rgba(201,162,92,0.12)_0_2px,transparent_2px_9px)]" />
      <Star className="absolute top-1/2 left-1/2 size-[30%] -translate-1/2 text-gold/70" strokeWidth={1.2} />
    </div>
  );
}
