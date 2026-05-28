import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";

const inputVariants = cva(
  [
    "block w-full font-[inherit]",
    "bg-[var(--bg-default)] text-[var(--text-default)] tabular-nums",
    "border border-[var(--border-default)] rounded-[var(--radius-md)]",
    "placeholder:text-[var(--text-muted)]",
    "transition-[border-color,box-shadow,background] duration-200 ease-[var(--easing-emphasis)]",
    "hover:border-[var(--border-strong)]",
    "focus:outline-none focus:border-[var(--border-brand)] focus:shadow-[var(--shadow-focus)]",
    "disabled:bg-[var(--bg-muted)] disabled:text-[var(--text-disabled)] disabled:cursor-not-allowed disabled:hover:border-[var(--border-default)]",
    "aria-[invalid=true]:border-[var(--color-error-500)] aria-[invalid=true]:focus:shadow-[0_0_0_2px_#ffffff,0_0_0_5px_rgba(229,57,53,0.32)]",
  ].join(" "),
  {
    variants: {
      size: {
        sm: "h-8 px-3 text-[13px]",
        md: "h-10 px-3 text-sm",
        lg: "h-12 px-4 text-base",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputVariants> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, size, type = "text", ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        className={cn(inputVariants({ size }), className)}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export { inputVariants };
