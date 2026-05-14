"use client";

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import clsx from "clsx";

type Variant = "primary" | "secondary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  fullWidth?: boolean;
};

const base =
  "inline-flex items-center justify-center gap-2 font-display font-semibold tracking-tight rounded-full transition-all duration-200 focus-brand disabled:opacity-50 disabled:cursor-not-allowed";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand text-white shadow-brand hover:shadow-brand-lg hover:-translate-y-0.5 active:translate-y-0",
  secondary:
    "bg-ink text-white hover:bg-ink-700 hover:-translate-y-0.5 active:translate-y-0",
  outline:
    "border border-ink/15 text-ink hover:border-ink/40 hover:bg-ink-50",
  ghost: "text-ink hover:bg-ink-50",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-[15px]",
  lg: "h-14 px-8 text-base",
};

export const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  { variant = "primary", size = "md", className, fullWidth, children, ...rest },
  ref
) {
  return (
    <button
      ref={ref}
      className={clsx(
        base,
        variants[variant],
        sizes[size],
        fullWidth && "w-full",
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
});
