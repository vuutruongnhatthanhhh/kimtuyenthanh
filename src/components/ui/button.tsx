import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm font-medium transition-[background-color,border-color,box-shadow,color] duration-200 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        gold: "bg-linear-to-b from-gold-soft to-gold text-deep shadow-[inset_0_1px_0_#f0d9a4,0_6px_18px_-8px_#c6a15b] hover:shadow-[inset_0_1px_0_#f0d9a4,0_6px_28px_-4px_#c6a15b]",
        outline: "border border-gold/60 text-gold-soft hover:border-gold hover:bg-gold/10",
        ghost: "text-soft hover:bg-raised hover:text-ink",
        sepia: "bg-sepia text-parchment hover:bg-night",
        danger: "border border-danger/50 text-danger hover:bg-danger/10",
      },
      size: { md: "h-11 px-5 text-[0.95rem]", lg: "h-13 px-7 text-base", sm: "h-9 px-3.5 text-sm", icon: "size-11" },
    },
    defaultVariants: { variant: "gold", size: "md" },
  },
);

export function Button({ className, variant, size, asChild, ...props }: ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
