"use client";

import { Menu, X } from "lucide-react";
import { Dialog } from "radix-ui";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { BackToTop } from "./back-to-top";
import { Header } from "./header";
import { Brand, Sidebar, SidebarContent } from "./sidebar";

export function AppShell({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [open, setOpen] = useState(false);
  return (
    <>
      <a href="#noi-dung" className="sr-only z-50 rounded-sm bg-gold px-4 py-2 text-deep focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Bỏ qua điều hướng</a>
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((v) => !v)} />
      <div className={cn("flex min-h-dvh flex-col transition-[padding] duration-300 print:pl-0!", collapsed ? "lg:pl-19" : "lg:pl-72")}>
        <Header
          menu={
            <Dialog.Root open={open} onOpenChange={setOpen}>
              <Dialog.Trigger className="grid size-11 place-items-center rounded-sm text-soft hover:bg-raised lg:hidden" aria-label="Mở menu">
                <Menu className="size-5" aria-hidden="true" />
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-40 bg-deep/80" />
                <Dialog.Content aria-describedby={undefined} className="fixed inset-y-0 left-0 z-50 flex w-[min(20rem,86vw)] flex-col border-r border-line bg-umber shadow-lift">
                  <Dialog.Title className="sr-only">Menu</Dialog.Title>
                  <div className="flex h-18 shrink-0 items-center justify-between px-5">
                    <Brand />
                    <Dialog.Close className="grid size-11 place-items-center text-soft" aria-label="Đóng menu"><X className="size-5" aria-hidden="true" /></Dialog.Close>
                  </div>
                  <SidebarContent onNavigate={() => setOpen(false)} />
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          }
        />
        <main id="noi-dung" tabIndex={-1} className="flex-1 focus:outline-none">{children}</main>
        {footer}
      </div>
      <BackToTop />
    </>
  );
}
