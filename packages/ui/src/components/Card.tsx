import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";

// Soft inset top highlight gives the surface a subtle "lit from above" feel.
const SURFACE_HIGHLIGHT =
  "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.55)_50%,transparent_100%)] before:rounded-t-[inherit]";

const cardVariants = cva(
  [
    "relative",
    "bg-[var(--bg-default)] text-[var(--text-default)]",
    "border border-[var(--border-subtle)]",
    "rounded-[var(--radius-lg)]",
    "p-6",
    SURFACE_HIGHLIGHT,
  ].join(" "),
  {
    variants: {
      elevation: {
        flat: "shadow-none",
        rest: "shadow-[var(--shadow-1)]",
        raised: "shadow-[var(--shadow-3)]",
      },
      interactive: {
        true: [
          "cursor-pointer",
          "transition-[transform,box-shadow] duration-200 ease-[var(--easing-emphasis)]",
          "hover:shadow-[var(--shadow-4)] hover:-translate-y-0.5",
          "active:translate-y-0 active:shadow-[var(--shadow-2)]",
          "focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus)]",
        ].join(" "),
        false: "",
      },
    },
    defaultVariants: {
      elevation: "rest",
      interactive: false,
    },
  },
);

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, elevation, interactive, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(cardVariants({ elevation, interactive }), className)}
        {...props}
      />
    );
  },
);
Card.displayName = "Card";

export const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col gap-1.5 pb-4", className)}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

export const CardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn("text-title-2 text-[var(--text-strong)]", className)}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

export const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn(
      "text-[var(--text-muted)] text-sm leading-[22px]",
      className,
    )}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

export const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("", className)} {...props} />
));
CardContent.displayName = "CardContent";

export const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center gap-3 pt-4", className)}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";

export { cardVariants };
