import {
  BookOpen, Bot, Building2, CalendarDays, Car, Columns4, Crown, Flame, Gem, GalleryVerticalEnd, Hash, Heart, History, House, LayoutDashboard, Menu,
  Orbit, Package, PenLine, Phone, ScrollText, Settings, ShoppingBag, Sparkles, Star, UsersRound, type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  home: LayoutDashboard, users: UsersRound, scroll: ScrollText, history: History, sparkles: Sparkles, columns: Columns4, hash: Hash, heart: Heart, orbit: Orbit,
  cards: GalleryVerticalEnd, menu: Menu, house: House, building: Building2, flame: Flame, phone: Phone, car: Car, pen: PenLine, calendar: CalendarDays, bot: Bot,
  star: Star, book: BookOpen, gem: Gem, cart: ShoppingBag, package: Package, crown: Crown, settings: Settings,
};
export function NavIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICONS[name];
  return <Icon className={className} strokeWidth={1.5} aria-hidden="true" />;
}
