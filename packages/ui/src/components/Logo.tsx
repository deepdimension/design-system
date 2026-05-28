import * as React from "react";
import { cn } from "../lib/cn";

import lockupEnHorizontal from "../assets/lockup-en-horizontal.png";
import lockupEnStacked from "../assets/lockup-en-stacked.png";
import lockupKoHorizontal from "../assets/lockup-ko-horizontal.png";
import lockupKoStacked from "../assets/lockup-ko-stacked.png";

/* ------------------------------------------------------------------
 *  DeepDimension brand lockup
 *
 *  Renders the production PNG lockups from brand/logo_png/. Each
 *  lockup ships at 3840px native resolution; consumers control the
 *  display size via the `height` prop (width follows aspect ratio).
 *
 *  Variants:
 *    lang     "en" — DEEP DIMENSION + tagline
 *             "ko" — 딥 디멘션 + tagline
 *    layout   "horizontal" — D mark on the left, name on the right
 *             "stacked"    — D mark on top, name and tagline below
 *
 *  Tagline (baked into the artwork): "3D AI VISUAL SOLUTION"
 *
 *  We do not currently ship a standalone D mark asset; if you need
 *  a square mark (favicon, app icon, badge), ask the designer to
 *  export it and add it as `brand/logo_png/mark.png` + a <Mark />
 *  export here.
 * -------------------------------------------------------------------- */

export type LogoLang = "en" | "ko";
export type LogoLayout = "horizontal" | "stacked";

const SRC: Record<`${LogoLang}-${LogoLayout}`, string> = {
  "en-horizontal": lockupEnHorizontal,
  "en-stacked": lockupEnStacked,
  "ko-horizontal": lockupKoHorizontal,
  "ko-stacked": lockupKoStacked,
};

const LABEL: Record<LogoLang, string> = {
  en: "DeepDimension — 3D AI Visual Solution",
  ko: "딥디멘션 — 3D AI Visual Solution",
};

export interface LogoProps
  extends Omit<
    React.ImgHTMLAttributes<HTMLImageElement>,
    "src" | "alt" | "width" | "height"
  > {
  /** Wordmark language. Defaults to "en". */
  lang?: LogoLang;
  /** Lockup orientation. Defaults to "horizontal". */
  layout?: LogoLayout;
  /** Display height in pixels. Width scales to preserve aspect ratio. */
  height?: number | string;
  /** Override the auto-generated accessible label. */
  alt?: string;
}

export const Logo = React.forwardRef<HTMLImageElement, LogoProps>(
  (
    { lang = "en", layout = "horizontal", height = 56, alt, className, ...props },
    ref,
  ) => {
    const src = SRC[`${lang}-${layout}`];
    return (
      <img
        ref={ref}
        src={src}
        alt={alt ?? LABEL[lang]}
        className={cn("block select-none", className)}
        style={{ height, width: "auto", ...props.style }}
        draggable={false}
        {...props}
      />
    );
  },
);
Logo.displayName = "Logo";

/**
 * Wordmark is an alias of Logo for naming continuity. Reach for
 * <Logo> in new code; <Wordmark> exists so older imports continue
 * to work after the SVG → PNG migration.
 */
export const Wordmark = Logo;
