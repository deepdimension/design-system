---
type: foundation-token
category: radius
---

# Radius Tokens

모서리 둥글기 스케일.

## Primitive

| Token | Value | 용도 예시 |
|---|---|---|
| `radius-none` | 0       | 각진 요소 |
| `radius-xs`   | 2px     | 미세한 둥글기 (체크박스) |
| `radius-sm`   | 4px     | 작은 버튼, 인풋 |
| `radius-md`   | 8px     | **기본 버튼, 카드** |
| `radius-lg`   | 12px    | 큰 카드, 모달 |
| `radius-xl`   | 16px    | 히어로 카드 |
| `radius-2xl`  | 24px    | 큰 모달, 시트 |
| `radius-full` | 9999px  | 칩, 아바타, 원형 버튼 |

## Semantic

| Token | → 참조 |
|---|---|
| `radius-control` | `radius-md` (버튼, 인풋 공통) |
| `radius-card`    | `radius-lg` |
| `radius-modal`   | `radius-2xl` |
| `radius-pill`    | `radius-full` |

## 사용 원칙

- 한 화면에 너무 많은 radius 단계를 섞지 않기. 보통 2~3종이면 충분.
- 로고 D 마크가 입체적이고 살짝 둥근 톤이므로, **8~12px 사이 곡선**을 메인으로 사용 권장.

관련: [[../README]]
