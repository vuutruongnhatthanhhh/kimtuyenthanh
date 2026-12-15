"use client";

import { Eye, EyeOff } from "lucide-react";
import { useId, useState, type ComponentProps, type ReactNode } from "react";

/** Ô mật khẩu có nút mắt để ẩn hoặc hiện. Ẩn nút có sẵn của Edge để không bị hai nút. */
export function PasswordField({ label, hint, className, ...props }: { label: string; hint?: ReactNode; className?: string } & Omit<ComponentProps<"input">, "className" | "type">) {
  const id = useId();
  const [shown, setShown] = useState(false);
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-soft">{label}</label>
      <div className="relative">
        <input
          id={id}
          type={shown ? "text" : "password"}
          className="h-12 w-full rounded-sm border border-line bg-deep/50 pr-12 pl-3.5 text-ink transition-colors placeholder:text-muted hover:border-gold/50 focus:border-gold disabled:opacity-50 [&::-ms-reveal]:hidden"
          aria-describedby={hint ? `${id}-note` : undefined}
          {...props}
        />
        <button
          type="button"
          onClick={() => setShown(!shown)}
          aria-label={shown ? `Ẩn ${label.toLowerCase()}` : `Hiện ${label.toLowerCase()}`}
          aria-pressed={shown}
          aria-controls={id}
          className="absolute inset-y-0 right-0 grid w-12 place-items-center text-muted hover:text-gold-soft focus-visible:text-gold-soft"
        >
          {shown ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
        </button>
      </div>
      {hint && <p id={`${id}-note`} className="mt-1.5 text-sm text-muted">{hint}</p>}
    </div>
  );
}
