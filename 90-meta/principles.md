# Design Principles

These are the **decision-making heuristics** for the DeepDimension Design System. They are not aesthetic statements — they are tie-breakers we reach for when two reasonable choices are on the table.

When a design decision feels hard, scan this list. The principle that resolves the tie wins.

---

## 1. 한글 우선 (Korean first)

We are a Korean brand. Every visual decision is evaluated against Korean text first, Latin second. Line-height, letter-spacing, font weight, and white-space all answer to 한글 readability.

**Tie-break:** A choice that hurts Korean readability to improve Latin readability is the wrong choice.

---

## 2. 명확함이 화려함보다 우선 (Clarity over flair)

Whitespace, hierarchy, and a single accent will outperform multiple colors, shadows, and animations every time. Reach for the loudest tool last.

**Tie-break:** If you can remove an element and the screen still does its job, remove it.

---

## 3. 사용자의 시간을 존중 (Respect the user's time)

Faster, fewer clicks, fewer decisions. Comfortable density beats both dense and airy. Empty states are explanations, not apologies.

**Tie-break:** A flow that adds a step "to be safe" is not safer — it is slower.

---

## 4. 따뜻한 정밀함 (Warm precision)

We are Toss-leaning, not enterprise-cold. Soft radii, generous spacing, gentle motion — but structured, never sloppy. Every margin has a reason.

**Tie-break:** When in doubt between "tight and technical" vs "rounded and human," choose human.

---

## 5. 토큰으로 결정하라 (Decisions live in tokens)

If a value matters across more than one screen, it belongs in `tokens.json`. If a decision is repeated by accident in two components, it is a token waiting to be born.

**Tie-break:** Never hardcode a hex, px, or duration that already exists as a token. Never add a value that doesn't fit the scale without changing the scale.

---

## 6. 접근성은 기본값 (Accessibility is the default, not the override)

WCAG AA contrast, keyboard reachable, visible focus, screen-reader meaningful — these are the baseline. Components ship a11y-correct on day one. We don't fix it later.

**Tie-break:** A "more beautiful" choice that lowers contrast or removes focus is the worse choice.

---

## 7. 살아있는 시스템 (A living system)

The design system is a product, not a deliverable. It evolves with our products. The job is never done; the job is to keep it relevant.

**Tie-break:** A rule that has been overridden twice in real screens is the rule that needs updating, not the screens.

---

## How to use these principles

When reviewing a design or a PR, ask:

1. Does the most senior principle (한글 우선) hold?
2. Does this make the user's path shorter or longer?
3. Does this introduce a token, follow a token, or break a token?
4. Could this be removed without losing meaning?
5. Is this still accessible after the change?

If any answer is "no" or "not sure," fix that first.
