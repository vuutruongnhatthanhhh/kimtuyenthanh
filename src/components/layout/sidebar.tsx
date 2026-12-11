"use client";

import { LogIn, LogOut, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_GROUPS } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { signOut } from "@/modules/account/actions";
import { NavIcon } from "./nav-icon";
import { useUser } from "./use-user";

export function Brand({ compact }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="Mệnh An, về Dashboard">
      <svg viewBox="0 0 40 40" className="size-9 shrink-0 text-gold" fill="none" stroke="currentColor" aria-hidden="true">
        <circle cx="20" cy="20" r="18.5" strokeWidth="1.2" />
        <circle cx="20" cy="20" r="14" strokeWidth=".6" strokeDasharray="1.5 2.5" />
        <path d="M20 9a11 11 0 0 1 0 22 5.500 5.500 0 0 1 0-11 5.500 5.500 0 0 0 0-11z" fill="currentColor" stroke="none" />
        <circle cx="20" cy="20" r="11" strokeWidth=".8" />
      </svg>
      {!compact && <span className="font-display text-2xl tracking-wide text-ink">Mệnh An</span>}
    </Link>
  );
}

const rowClass = "group flex h-10 w-full items-center gap-3 rounded-sm px-3 text-[0.89rem] transition-colors";

export function SidebarContent({ collapsed, onNavigate }: { collapsed?: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  const user = useUser();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

  return (
    <nav aria-label="Điều hướng chính" className="flex-1 overflow-y-auto px-3 pb-6 [scrollbar-color:var(--color-line)_transparent] [scrollbar-width:thin]">
      {NAV_GROUPS.map((group) => (
        <div key={group.title} className="mt-5 first:mt-2">
          <p className={cn("mb-1 px-3 text-xs text-muted", collapsed && "sr-only")}>{group.title}</p>
          <ul>
            {group.items.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href + item.label}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    title={collapsed ? item.label : undefined}
                    className={cn(rowClass, active ? "bg-linear-to-r from-gold/20 to-transparent text-gold-soft" : "text-soft hover:bg-raised/70 hover:text-ink", collapsed && "justify-center px-0")}
                  >
                    <NavIcon name={item.icon} className={cn("size-[1.15rem] shrink-0", active ? "text-gold" : "text-muted group-hover:text-gold-soft")} />
                    <span className={cn("truncate", collapsed && "sr-only")}>{item.label}</span>
                    {item.soon && !collapsed && <span className="ml-auto shrink-0 text-xs text-muted">Sắp có</span>}
                  </Link>
                </li>
              );
            })}
            {group.title === "Tài khoản" && (
              <li>
                {user ? (
                  <form action={signOut}>
                    <button className={cn(rowClass, "text-soft hover:bg-raised/70 hover:text-ink", collapsed && "justify-center px-0")} title={collapsed ? "Đăng xuất" : undefined}>
                      <LogOut className="size-[1.15rem] text-muted" strokeWidth={1.5} aria-hidden="true" />
                      <span className={cn(collapsed && "sr-only")}>Đăng xuất</span>
                    </button>
                  </form>
                ) : (
                  <Link href="/dang-nhap" onClick={onNavigate} className={cn(rowClass, "text-soft hover:bg-raised/70 hover:text-ink", collapsed && "justify-center px-0")} title={collapsed ? "Đăng nhập" : undefined}>
                    <LogIn className="size-[1.15rem] text-muted" strokeWidth={1.5} aria-hidden="true" />
                    <span className={cn(collapsed && "sr-only")}>Đăng nhập</span>
                  </Link>
                )}
              </li>
            )}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function Sidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const Icon = collapsed ? PanelLeftOpen : PanelLeftClose;
  return (
    <aside className={cn("no-print fixed inset-y-0 left-0 z-30 hidden flex-col border-r border-line/70 bg-deep/80 transition-[width] duration-300 lg:flex", collapsed ? "w-19" : "w-72")}>
      <div className={cn("flex h-20 shrink-0 items-center px-5", collapsed && "justify-center px-0")}>
        <Brand compact={collapsed} />
      </div>
      <SidebarContent collapsed={collapsed} />
      <button onClick={onToggle} className="flex h-12 shrink-0 items-center justify-center gap-2 border-t border-line/70 text-sm text-muted hover:text-ink">
        <Icon className="size-4" aria-hidden="true" />
        <span className={cn(collapsed && "sr-only")}>{collapsed ? "Mở rộng thanh bên" : "Thu gọn"}</span>
      </button>
    </aside>
  );
}
