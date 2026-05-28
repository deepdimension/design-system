import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";

const badgeVariants = cva(
  [
    "inline-flex items-center gap-1.5 select-none",
    "font-medium whitespace-nowrap tabular-nums",
    "rounded-[var(--radius-full)]",
    "border",
  ].join(" "),
  {
    variants: {
      variant: {
        neutral: [
          "bg-[var(--bg-muted)] text-[var(--text-default)]",
          "border-[var(--border-subtle)]",
        ].join(" "),
        brand: [
          "bg-[var(--bg-brand-subtle)] text-[var(--text-brand)]",
          "border-[color-mix(in_srgb,var(--color-teal-500)_18%,transparent)]",
        ].join(" "),
        accent: [
          "bg-[var(--color-coral-100)] text-[var(--color-coral-900)]",
          "border-[color-mix(in_srgb,var(--color-coral-500)_22%,transparent)]",
        ].join(" "),
        success: [
          "bg-[var(--color-success-100)] text-[var(--color-success-700)]",
          "border-[color-mix(in_srgb,var(--color-success-500)_22%,transparent)]",
        ].join(" "),
        warning: [
          "bg-[var(--color-warning-100)] text-[var(--color-warning-700)]",
          "border-[color-mix(in_srgb,var(--color-warning-500)_30%,transparent)]",
        ].join(" "),
        error: [
          "bg-[var(--color-error-100)] text-[var(--color-error-700)]",
          "border-[color-mix(in_srgb,var(--color-error-500)_22%,transparent)]",
        ].join(" "),
        info: [
          "bg-[var(--color-info-100)] text-[var(--color-info-700)]",
          "border-[color-mix(in_srgb,var(--color-info-500)_22%,transparent)]",
        ].join(" "),
        solid: [
          "bg-[var(--action-accent)] text-[var(--text-on-brand)]",
          "border-transparent",
          "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.18)]",
        ].join(" "),
      },
      size: {
        sm: "h-5 px-2 text-[11px] leading-none",
        md: "h-6 px-2.5 text-[12px] leading-none",
      },
    },
    defaultVariants: {
      variant: "neutral",
      size: "md",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  dot?: boolean;
}

const dotColor: Record<NonNullable<BadgeProps["variant"]>, string> = {
  neutral: "var(--color-gray-500)",
  brand: "var(--color-teal-500)",
  accent: "var(--color-coral-500)",
  success: "var(--color-success-500)",
  warning: "var(--color-warning-500)",
  error: "var(--color-error-500)",
  info: "var(--color-info-500)",
  solid: "rgba(255,255,255,0.92)",
};

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, size, dot = false, children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(badgeVariants({ variant, size }), className)}
        {...props}
      >
        {dot && (
          <span
            aria-hidden
            className="inline-block rounded-full"
            style={{
              width: 6,
              height: 6,
              background: dotColor[variant ?? "neutral"],
            }}
          />
        )}
        {children}
      </span>
    );
  },
);
Badge.displayName = "Badge";

export { badgeVariants };
