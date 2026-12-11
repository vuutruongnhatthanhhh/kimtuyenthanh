import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const control =
  "h-12 w-full rounded-sm border border-line bg-deep/50 px-3.5 text-ink placeholder:text-muted transition-colors hover:border-gold/50 focus:border-gold aria-invalid:border-danger disabled:opacity-50";

interface FieldProps { label: string; hint?: ReactNode; error?: string; className?: string }

function Wrapper({ id, label, hint, error, className, children }: FieldProps & { id: string; children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-soft">{label}</label>
      {children}
      {hint && !error && <p id={`${id}-note`} className="mt-1.5 text-sm text-muted">{hint}</p>}
      {error && <p id={`${id}-note`} role="alert" className="mt-1.5 text-sm text-danger">{error}</p>}
    </div>
  );
}

export function TextField({ label, hint, error, className, ...props }: FieldProps & Omit<ComponentProps<"input">, "className">) {
  const id = useId();
  return (
    <Wrapper {...{ id, label, hint, error, className }}>
      <input id={id} className={control} aria-invalid={!!error} aria-describedby={hint || error ? `${id}-note` : undefined} {...props} />
    </Wrapper>
  );
}

export function SelectField({ label, hint, error, className, children, ...props }: FieldProps & Omit<ComponentProps<"select">, "className">) {
  const id = useId();
  return (
    <Wrapper {...{ id, label, hint, error, className }}>
      <select id={id} className={cn(control, "[&>option]:bg-umber")} aria-invalid={!!error} aria-describedby={hint || error ? `${id}-note` : undefined} {...props}>
        {children}
      </select>
    </Wrapper>
  );
}

/** Nhóm radio hiển thị như các thẻ liền nhau. */
export function SegmentField({ legend, options, error, className, current, ...props }: { legend: string; current?: string; options: { value: string; label: string }[]; error?: string; className?: string } & Omit<ComponentProps<"input">, "className" | "type" | "value">) {
  return (
    <fieldset className={className}>
      <legend className="mb-1.5 text-sm font-medium text-soft">{legend}</legend>
      <div className="flex rounded-sm border border-line bg-deep/50 p-1">
        {options.map((o) => (
          <label key={o.value} className="relative flex-1 cursor-pointer">
            <input type="radio" value={o.value} className="peer sr-only" {...(current === undefined ? {} : { checked: current === o.value })} {...props} />
            <span className="flex h-10 items-center justify-center rounded-sm px-3 text-center text-sm text-soft transition-colors peer-checked:bg-gold peer-checked:font-medium peer-checked:text-deep peer-focus-visible:outline-2 peer-focus-visible:outline-gold-soft">
              {o.label}
            </span>
          </label>
        ))}
      </div>
      {error && <p role="alert" className="mt-1.5 text-sm text-danger">{error}</p>}
    </fieldset>
  );
}
