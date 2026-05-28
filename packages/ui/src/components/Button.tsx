import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";

// Inset top highlight gives filled buttons a subtle glossy edge.
const INSET_HIGHLIGHT = "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.10)]";
const FOCUS_RING =
  "focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus),inset_0_1px_0_0_rgba(255,255,255,0.10)]";

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 select-none whitespace-nowrap",
    "font-medium",
    "transition-[background,color,box-shadow,transform] duration-150 ease-[var(--easing-emphasis)]",
    "active:scale-[0.97]",
    "disabled:active:scale-100",
    FOCUS_RING,
    "disabled:cursor-not-allowed disabled:bg-none disabled:bg-[var(--action-disabled-bg)] disabled:text-[var(--action-disabled-text)] disabled:shadow-none disabled:hover:bg-[var(--action-disabled-bg)]",
  ].join(" "),
  {
    variants: {
      variant: {
        primary: [
          INSET_HIGHLIGHT,
          "text-[var(--text-on-brand)]",
          "bg-[linear-gradient(180deg,#2a626a_0%,var(--action-primary)_100%)]",
          "hover:bg-[linear-gradient(180deg,var(--action-primary)_0%,var(--action-primary-hover)_100%)]",
          "active:bg-[var(--action-primary-active)] active:bg-none",
        ].join(" "),
        secondary: [
          "bg-[var(--bg-default)] text-[var(--text-default)]",
          "border border-[var(--border-default)]",
          "hover:bg-[var(--bg-muted)] hover:border-[var(--border-strong)]",
          "active:bg-[var(--bg-subtle)]",
        ].join(" "),
        tertiary: [
          "bg-transparent text-[var(--text-brand)]",
          "hover:bg-[var(--bg-brand-subtle)]",
          "active:bg-[color-mix(in_srgb,var(--bg-brand-subtle)_80%,var(--color-teal-100))]",
        ].join(" "),
        accent: [
          INSET_HIGHLIGHT,
          "text-[var(--text-on-brand)]",
          "bg-[linear-gradient(180deg,#ff8275_0%,var(--action-accent)_100%)]",
          "hover:bg-[linear-gradient(180deg,var(--action-accent)_0%,var(--action-accent-hover)_100%)]",
          "active:bg-[var(--action-accent-hover)] active:bg-none",
        ].join(" "),
        destructive: [
          INSET_HIGHLIGHT,
          "text-[var(--text-on-brand)]",
          "bg-[linear-gradient(180deg,#ef5651_0%,var(--color-error-500)_100%)]",
          "hover:bg-[linear-gradient(180deg,var(--color-error-500)_0%,var(--color-error-700)_100%)]",
          "active:bg-[var(--color-error-700)] active:bg-none",
        ].join(" "),
        ghost: [
          "bg-transparent text-[var(--text-default)]",
          "hover:bg-[var(--bg-muted)]",
          "active:bg-[var(--bg-subtle)]",
        ].join(" "),
      },
      size: {
        sm: "h-8 px-3 text-[13px] rounded-[var(--radius-md)]",
        md: "h-10 px-4 text-sm rounded-[var(--radius-md)]",
        lg: "h-12 px-6 text-[17px] tracking-[-0.2px] font-extrabold rounded-[var(--radius-md)] [font-family:에이투지체,A2GCH,system-ui,sans-serif]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, type, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : (type ?? "button")}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { buttonVariants };
