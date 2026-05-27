---
type: foundation-token
category: motion
---

# Motion Tokens

애니메이션의 **속도(duration)** 와 **곡선(easing)**.

## Duration

| Token | Value | 용도 |
|---|---|---|
| `duration-instant` | 0ms    | 즉시 (애니메이션 없음) |
| `duration-fast`    | 150ms  | hover, focus, 작은 상태 변경 |
| `duration-base`    | 250ms  | 기본 transition (대부분) |
| `duration-slow`    | 400ms  | 모달 등장, 큰 컴포넌트 |
| `duration-slower`  | 600ms  | 페이지 전환, 큰 변형 |

## Easing

| Token | Value | 용도 |
|---|---|---|
| `easing-linear`   | `linear`                             | 로딩, 무한 회전 |
| `easing-standard` | `cubic-bezier(0.4, 0, 0.2, 1)`       | **기본** — 들어오고 나가는 일반 transition |
| `easing-enter`    | `cubic-bezier(0, 0, 0.2, 1)`         | 등장 (느리게 시작 → 빨리 끝) |
| `easing-exit`     | `cubic-bezier(0.4, 0, 1, 1)`         | 퇴장 (빠르게 시작 → 느리게 끝) |
| `easing-emphasis` | `cubic-bezier(0.2, 0, 0, 1)`         | 강조, 약간의 오버슛 느낌 |

## Semantic

| Token | → 참조 | 용도 |
|---|---|---|
| `motion-hover`        | `duration-fast` + `easing-standard` | 버튼 hover |
| `motion-focus`        | `duration-fast` + `easing-standard` | 포커스 링 |
| `motion-toggle`       | `duration-base` + `easing-standard` | 체크박스, 스위치 |
| `motion-modal-enter`  | `duration-slow` + `easing-enter`    | 모달 등장 |
| `motion-modal-exit`   | `duration-base` + `easing-exit`     | 모달 퇴장 |
| `motion-page`         | `duration-slower` + `easing-emphasis` | 페이지 전환 |

## 사용 원칙

- **짧을수록 좋다**. 1초 이상은 거의 안 씀.
- 등장은 느리게, 퇴장은 빠르게 (`enter` > `exit`).
- `prefers-reduced-motion` 미디어 쿼리 존중 — 사용자가 모션 줄이기를 설정했다면 transition을 모두 끄거나 0.01ms로.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

관련: [[../README]]
