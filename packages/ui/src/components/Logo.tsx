import * as React from "react";
import { cn } from "../lib/cn";

/* ------------------------------------------------------------------
 *  DeepDimension brand mark — placeholder
 *
 *  The production logo is a 3D gradient D in deep teal (see
 *  brand/logo.pdf). This component renders a simplified isometric
 *  approximation good enough for navbars, headers, and demo UI.
 *
 *  Replace with the real SVG export when the designer ships it:
 *    1. brand/svg/mark.svg → real isometric D
 *    2. Either inline-port the new paths into <Mark />, or switch to
 *       loading the file via Vite's `?react` or an `<img>` tag.
 * -------------------------------------------------------------------- */

interface MarkProps extends Omit<React.SVGProps<SVGSVGElement>, "children"> {
  size?: number | string;
}

export const Mark = React.forwardRef<SVGSVGElement, MarkProps>(
  ({ size = 32, className, ...props }, ref) => {
    const id = React.useId();
    return (
      <svg
        ref={ref}
        viewBox="0 0 100 100"
        width={size}
        height={size}
        role="img"
        aria-label="DeepDimension"
        className={cn("inline-block flex-shrink-0", className)}
        {...props}
      >
        <defs>
          <linearGradient id={`${id}-front`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#297376" />
            <stop offset="100%" stopColor="#013137" />
          </linearGradient>
          <linearGradient id={`${id}-side`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#c1d9de" />
            <stop offset="100%" stopColor="#5c9396" />
          </linearGradient>
          <linearGradient id={`${id}-top`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5c9396" />
            <stop offset="100%" stopColor="#093036" />
          </linearGradient>
        </defs>
        <path d="M 0 18 L 14 8 L 14 92 L 0 82 Z" fill={`url(#${id}-side)`} />
        <path
          d="M 14 8 L 60 8 Q 92 8 92 50 L 78 50 Q 78 22 60 22 L 14 22 Z"
          fill={`url(#${id}-top)`}
        />
        <path
          d="M 14 22 L 60 22 Q 92 22 92 60 Q 92 92 60 92 L 14 92 Z M 28 36 L 28 78 L 60 78 Q 78 78 78 60 Q 78 36 60 36 Z"
          fill={`url(#${id}-front)`}
          fillRule="evenodd"
        />
      </svg>
    );
  },
);
Mark.displayName = "Mark";

/* ------------------------------------------------------------------
 *  Wordmark — full lockup
 * -------------------------------------------------------------------- */

export type WordmarkLang = "en" | "ko";
export type WordmarkLayout = "horizontal" | "stacked";

export interface WordmarkProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Language of the wordmark text. */
  lang?: WordmarkLang;
  /** Side-by-side ("horizontal") or stacked ("stacked"). */
  layout?: WordmarkLayout;
  /** Drop the "3D AI VISUAL SOLUTION" tagline. */
  hideTagline?: boolean;
  /** Pixel size of the mark. Wordmark text scales relative to it. */
  markSize?: number;
}

const TAGLINE = "3D AI VISUAL SOLUTION";

export const Wordmark = React.forwardRef<HTMLDivElement, WordmarkProps>(
  (
    {
      lang = "en",
      layout = "horizontal",
      hideTagline = false,
      markSize = 56,
      className,
      ...props
    },
    ref,
  ) => {
    const isHorizontal = layout === "horizontal";
    const name = lang === "ko" ? "딥 디멘션" : "DEEP DIMENSION";

    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex",
          isHorizontal ? "flex-row items-center gap-4" : "flex-col items-center gap-3",
          className,
        )}
        role="img"
        aria-label={`${name} — ${TAGLINE}`}
        {...props}
      >
        <Mark size={markSize} aria-hidden />
        <div
          className={cn(
            "flex flex-col",
            isHorizontal ? "items-start" : "items-center",
          )}
        >
          <span
            style={{
              fontFamily: "에이투지체, A2GCH, system-ui, sans-serif",
              fontWeight: 900,
              fontSize: lang === "ko" ? markSize * 0.72 : markSize * 0.56,
              letterSpacing: lang === "ko" ? "-0.04em" : "-0.02em",
              lineHeight: 1,
              color: "#013137",
            }}
          >
            {name}
          </span>
          {!hideTagline && (
            <span
              style={{
                fontFamily: "Freesentation, system-ui, sans-serif",
                fontWeight: 600,
                fontSize: markSize * 0.18,
                letterSpacing: "0.22em",
                marginTop: markSize * 0.12,
                color: "#23545b",
              }}
            >
              {TAGLINE}
            </span>
          )}
        </div>
      </div>
    );
  },
);
Wordmark.displayName = "Wordmark";

/* ------------------------------------------------------------------
 *  Convenience: <Logo /> exposes the most common variant inline.
 * -------------------------------------------------------------------- */

export interface LogoProps extends WordmarkProps {
  variant?: "mark" | "wordmark";
}

export const Logo = React.forwardRef<HTMLDivElement, LogoProps>(
  ({ variant = "wordmark", markSize, ...props }, ref) => {
    if (variant === "mark") {
      return (
        <Mark
          size={markSize ?? 40}
          // span wrapper purely so refs work uniformly; consumers usually
          // want the SVG itself, so we forward to a div wrapping it.
          {...(props as Omit<MarkProps, "size">)}
        />
      ) as unknown as React.ReactElement;
    }
    return <Wordmark ref={ref} markSize={markSize} {...props} />;
  },
);
Logo.displayName = "Logo";
