# Accessibility Guidelines

Baseline target: **WCAG 2.2 Level AA**. Components ship a11y-correct on day one; this document defines what that means.

---

## Color & contrast

| Surface | Minimum contrast ratio | Where it applies |
|---|---|---|
| Body text on background | 4.5:1 | `--text-default` on `--bg-default`/`--bg-subtle` |
| Large text (≥18px or ≥14px bold) | 3:1 | Headings, titles |
| Non-text UI (borders, icons, focus indicators) | 3:1 | All visible borders, focus rings, status dots |
| Disabled UI | exempt | But must still read as "disabled" not "missing" |

**Verified pairings** (from token defaults):

- `--text-strong` (#0f1316) on `--bg-default` (#ffffff): **20.5:1** ✓
- `--text-default` (#363d45) on `--bg-default`: **10.4:1** ✓
- `--text-default` on `--bg-subtle` (#f7f9fa): **9.7:1** ✓
- `--text-muted` (#6b757e) on `--bg-default`: **4.7:1** ✓
- `--text-on-brand` (#ffffff) on `--action-primary` (#23545b): **9.1:1** ✓
- `--text-on-brand` on `--action-accent` (#ff6b5e): **2.7:1** ✗ — only use accent for ≥18px bold or icons

**The coral accent fails AA on small text.** When using coral as a fill (`--action-accent`), the foreground text must be ≥18px and bold/extrabold, or use an icon-only target. This is intentional: coral is for emphasis, not body type.

---

## Keyboard

- Every interactive element must be reachable with `Tab`, in visual order.
- Focus state must be visible against every legitimate background. We ship `--shadow-focus` (2-stop ring) for this.
- `Esc` closes the topmost dismissible surface (modal, popover, dropdown).
- `Enter` or `Space` activates buttons; arrow keys move within lists, menus, tabs.

**Common bugs to refuse:**

- ❌ Removing the focus outline ("it looks ugly") — replace it with a better visible state, don't remove it.
- ❌ `tabIndex={-1}` on an interactive element just to skip it in tab order — if it's interactive, it must be reachable.
- ❌ Custom dropdown without arrow-key navigation.

---

## Focus indicator

Components in `@deepdimension/ui` use:

```css
focus-visible:shadow-[var(--shadow-focus)]
```

`--shadow-focus` is a 2-stop ring: 2px white inner gap + 3px teal outer halo. This stays visible on every surface in our palette (light backgrounds, branded surfaces, dark inverse sections).

Do not rely on `:focus` (mouse + keyboard). Use `:focus-visible` to avoid the ring appearing on mouse clicks.

---

## Touch targets

Minimum **44 × 44px** hit area on touch devices.

- Button `sm` (32h) is **desktop-only**. Components automatically promote `sm` → `md` (40h) below the `md` breakpoint.
- Icon-only buttons must have wrapper padding to reach 44 × 44, even if the icon is 24 × 24.

---

## Semantics & labels

- Use the semantically correct element. Not every clickable thing is a `<button>` — links go to URLs, buttons trigger actions.
- Form controls must be associated with a `<label>`. `aria-label` is a fallback, not a default.
- Headings (`<h1>`–`<h6>`) follow document order. One `<h1>` per page.
- Decorative SVGs: `aria-hidden="true"`. Meaningful SVGs: `role="img"` + `aria-label`.
- Status colors must carry a non-color indicator (icon, text, or dot) — color alone is not accessible.

---

## Motion

- All transitions respect `prefers-reduced-motion`. Use:

  ```css
  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
  ```

- Avoid auto-playing animation loops on entrance. Tossish motion is short (150–250ms) and triggered by user action.
- Parallax, infinite scroll loops, and decorative carousels should all expose a pause/stop control.

---

## Forms

- Errors are communicated with **all of**: red border (`--color-error-500`), visible helper text, and `aria-invalid="true"` + `aria-describedby` pointing at the error text.
- Required fields are marked in the label (e.g. `이메일 *`) and on the input (`required`, `aria-required="true"`).
- Disabled state must still be readable (`--text-disabled`, `--action-disabled-bg`) — do not vanish.

---

## Korean-specific notes

- Line-height for Korean body text should be ≥1.5× font-size. Our `body-1` uses 26/16 = 1.625; `body-2` uses 22/14 ≈ 1.57. ✓
- Avoid right-aligned Korean body text — left-align is the standard.
- Letter-spacing on Korean text is risky; negative tracking only on display/title sizes where the visual rhythm benefits. Never on body.
- For mixed 한글 + Latin runs, the body font (Freesentation) and display font (에이투지체) both ship Latin glyphs — no fallback chain needed within a single string.

---

## Tooling

- The Storybook catalog (`apps/docs`) ships `@storybook/addon-a11y` — every story is auto-audited. Address any violations before merging.
- Manual screen-reader checks: VoiceOver (macOS), TalkBack (Android), NVDA (Windows) — once per release at minimum.
- Contrast checker: built into Chrome DevTools, Figma, or `npm:wcag-contrast`.

---

## When in doubt

If a change might reduce accessibility — even a little — assume it does until proven otherwise. The principle is in [`90-meta/principles.md`](../90-meta/principles.md) §6: *Accessibility is the default, not the override*.
