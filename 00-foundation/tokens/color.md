---
type: foundation-token
category: color
---

# Color Tokens

딥디멘션의 컬러 시스템. Teal 계열 9단계 + Coral 액센트 + Neutral + Semantic Status.

## 1. Primitive Color

### Brand — Teal (Primary Hue)

브랜드 메인 색조. `#23545b` (Transformative Teal) 를 중심으로 9단계 스케일.

| Token | HEX | 비고 |
|---|---|---|
| `teal-50`  | `#f0f6f7` | 가장 밝음 — 배경 wash |
| `teal-100` | `#c1d9de` | ← Pale Ice Blue |
| `teal-200` | `#9ec1c6` | |
| `teal-300` | `#5c9396` | ← Soft Seafoam |
| `teal-400` | `#297376` | ← Dusty Turquoise |
| `teal-500` | `#23545b` | ← **Transformative Teal / 브랜드 메인** |
| `teal-600` | `#1d4951` | hover/active 상태 |
| `teal-700` | `#174045` | |
| `teal-800` | `#093036` | |
| `teal-900` | `#013137` | ← Midnight Teal — 가장 어두움 |

> **Note** — Ocean Teal `#215e68` 은 `teal-500`과 매우 가까운 톤이라 별도로 두지 않았습니다. 필요하면 `teal-500-alt` 로 보존할 수 있습니다.

### Accent — Coral

포인트 컬러. CTA 강조, 알림, 활성 상태 등 시선을 끌어야 할 때.

| Token | HEX | 비고 |
|---|---|---|
| `coral-100` | `#ffe4e0` | 배경 wash |
| `coral-300` | `#ffa89f` | |
| `coral-500` | `#ff6b5e` | ← **Coral / 브랜드 액센트** |
| `coral-700` | `#d94b3f` | hover |
| `coral-900` | `#8a2e25` | 텍스트 강조 |

### Neutral — Gray (Cool 톤)

텍스트·보더·배경에 쓰는 무채색. **약간 차가운(cool) 톤**으로 Teal과 자연스럽게 어울리게 설계.

| Token | HEX | 비고 |
|---|---|---|
| `gray-0`   | `#ffffff` | White |
| `gray-50`  | `#f7f9fa` | |
| `gray-100` | `#eef1f3` | 배경 |
| `gray-200` | `#dde2e6` | 보더 약함 |
| `gray-300` | `#c2c9d0` | 보더 기본 |
| `gray-400` | `#9aa3ab` | placeholder |
| `gray-500` | `#6b757e` | 보조 텍스트 |
| `gray-600` | `#4d5660` | |
| `gray-700` | `#363d45` | 본문 텍스트 |
| `gray-800` | `#21262b` | 강조 텍스트 |
| `gray-900` | `#0f1316` | 헤딩 |
| `gray-1000`| `#000000` | Black |

### Status

| Token | HEX | 용도 |
|---|---|---|
| `success-100` | `#d8f3e0` | 배경 |
| `success-500` | `#1fa363` | 메인 |
| `success-700` | `#147547` | 텍스트 |
| `warning-100` | `#fff2cc` | 배경 |
| `warning-500` | `#f5a623` | 메인 |
| `warning-700` | `#a86d0f` | 텍스트 |
| `error-100`   | `#ffe1de` | 배경 |
| `error-500`   | `#e53935` | 메인 |
| `error-700`   | `#a8201d` | 텍스트 |
| `info-100`    | `#d6ecfb` | 배경 |
| `info-500`    | `#2b8ee5` | 메인 |
| `info-700`    | `#19609e` | 텍스트 |

## 2. Semantic Color

컴포넌트에서 실제로 참조할 의미 토큰. **반드시 이 레이어를 통해서만 사용**합니다.

### Surface (배경)

| Token | → 참조 | 용도 |
|---|---|---|
| `color-bg-default`     | `gray-0`     | 페이지 기본 배경 |
| `color-bg-subtle`      | `gray-50`    | 카드, 섹션 배경 |
| `color-bg-muted`       | `gray-100`   | 비활성/희미한 영역 |
| `color-bg-brand-subtle`| `teal-50`    | 브랜드 톤 배경 wash |
| `color-bg-inverse`     | `gray-900`   | 다크 영역 |

### Text

| Token | → 참조 | 용도 |
|---|---|---|
| `color-text-strong`    | `gray-900`  | 헤딩, 강조 |
| `color-text-default`   | `gray-700`  | 본문 |
| `color-text-muted`     | `gray-500`  | 보조 |
| `color-text-disabled`  | `gray-400`  | 비활성 |
| `color-text-on-brand`  | `gray-0`    | 브랜드 배경 위 텍스트 |
| `color-text-brand`     | `teal-500`  | 링크, 브랜드 컬러 텍스트 |
| `color-text-accent`    | `coral-500` | 강조 텍스트 |

### Border

| Token | → 참조 | 용도 |
|---|---|---|
| `color-border-subtle`  | `gray-200`  | 약한 구분선 |
| `color-border-default` | `gray-300`  | 기본 보더 |
| `color-border-strong`  | `gray-500`  | 강조 보더 |
| `color-border-brand`   | `teal-500`  | 포커스, 활성 |

### Action (인터랙티브)

| Token | → 참조 | 용도 |
|---|---|---|
| `color-action-primary`         | `teal-500`  | Primary 버튼 배경 |
| `color-action-primary-hover`   | `teal-600`  | Primary 버튼 hover |
| `color-action-primary-active`  | `teal-700`  | Primary 버튼 pressed |
| `color-action-accent`          | `coral-500` | Accent 버튼 |
| `color-action-accent-hover`    | `coral-700` | |
| `color-action-disabled-bg`     | `gray-200`  | |
| `color-action-disabled-text`   | `gray-400`  | |

### Feedback

| Token | → 참조 |
|---|---|
| `color-feedback-success`    | `success-500` |
| `color-feedback-success-bg` | `success-100` |
| `color-feedback-warning`    | `warning-500` |
| `color-feedback-warning-bg` | `warning-100` |
| `color-feedback-error`      | `error-500`   |
| `color-feedback-error-bg`   | `error-100`   |
| `color-feedback-info`       | `info-500`    |
| `color-feedback-info-bg`    | `info-100`    |

## 3. 접근성 (WCAG)

- 본문 텍스트는 배경 대비 **AA 4.5:1 이상** 보장.
- `color-text-default(#363d45)` on `color-bg-default(#fff)` → 대비 11.6:1 ✅
- `color-action-primary(#23545b)` on `gray-0(#fff)` 텍스트 → 대비 8.8:1 ✅
- Coral 위 흰 텍스트는 큰 글자(18px+)만 권장 (대비 약 3.0:1).

관련: [[typography]], [[../README]]
