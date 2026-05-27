import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";

const buttonVariants = cva(
  // base — tokens via CSS vars from @deepdimension/tokens
  [
    "inline-flex items-center justify-center gap-2 select-none whitespace-nowrap",
    "font-medium",
    "transition-colors duration-150 ease-[var(--easing-standard)]",
    "focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus)]",
    "disabled:cursor-not-allowed disabled:bg-[var(--action-disabled-bg)] disabled:text-[var(--action-disabled-text)] disabled:hover:bg-[var(--action-disabled-bg)]",
  ].join(" "),
  {
    variants: {
      variant: {
        primary: [
          "bg-[var(--action-primary)] text-[var(--text-on-brand)]",
          "hover:bg-[var(--action-primary-hover)]",
          "active:bg-[var(--action-primary-active)]",
        ].join(" "),
        secondary: [
          "bg-transparent text-[var(--text-default)]",
          "border border-[var(--border-default)]",
          "hover:bg-[var(--bg-muted)]",
        ].join(" "),
        tertiary: [
          "bg-transparent text-[var(--text-brand)]",
          "hover:bg-[var(--bg-brand-subtle)]",
        ].join(" "),
        accent: [
          "bg-[var(--action-accent)] text-[var(--text-on-brand)]",
          "hover:bg-[var(--action-accent-hover)]",
        ].join(" "),
        destructive: [
          "bg-[var(--color-error-500)] text-[var(--text-on-brand)]",
          "hover:bg-[var(--color-error-700)]",
        ].join(" "),
        ghost: [
          "bg-transparent text-[var(--text-default)]",
          "hover:bg-[var(--bg-muted)]",
        ].join(" "),
      },
      size: {
        sm: "h-8 px-3 text-[13px] rounded-[var(--radius-md)]",
        md: "h-10 px-4 text-sm rounded-[var(--radius-md)]",
        lg: "h-12 px-5 text-base rounded-[var(--radius-md)]",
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
