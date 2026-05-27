---
type: foundation-token
category: shadow
---

# Shadow / Elevation Tokens

그림자는 **z축(깊이)** 을 표현합니다. 딥디멘션 브랜드의 "입체감/3D" 컨셉과 직접 연결되므로 적극 활용하되, 남발하지 않습니다.

## Elevation Scale

| Token | Value | 용도 |
|---|---|---|
| `shadow-0` | none | 평면 (배경과 동일 레벨) |
| `shadow-1` | `0 1px 2px rgba(13, 39, 44, 0.06), 0 1px 1px rgba(13, 39, 44, 0.04)` | 카드 hover 직전, 살짝 떠있음 |
| `shadow-2` | `0 2px 4px rgba(13, 39, 44, 0.08), 0 1px 2px rgba(13, 39, 44, 0.05)` | 카드 기본 |
| `shadow-3` | `0 4px 8px rgba(13, 39, 44, 0.10), 0 2px 4px rgba(13, 39, 44, 0.06)` | 떠있는 버튼, 드롭다운 |
| `shadow-4` | `0 8px 16px rgba(13, 39, 44, 0.12), 0 4px 8px rgba(13, 39, 44, 0.08)` | 팝오버, 토스트 |
| `shadow-5` | `0 16px 32px rgba(13, 39, 44, 0.16), 0 8px 16px rgba(13, 39, 44, 0.10)` | 모달, 다이얼로그 |
| `shadow-6` | `0 24px 48px rgba(13, 39, 44, 0.20), 0 12px 24px rgba(13, 39, 44, 0.12)` | 풀스크린 시트, 강조 |

> 그림자 컬러는 순수 black(`#000`)이 아닌 **brand teal의 가장 어두운 톤**(`#0d272c` ≈ teal-900 근처)을 베이스로 사용합니다. → 화면 전체 톤이 brand에 통합됨.

## Semantic

| Token | → 참조 | 용도 |
|---|---|---|
| `shadow-card`     | `shadow-2` | 카드 기본 |
| `shadow-card-hover`| `shadow-3`| 카드 hover 상태 |
| `shadow-dropdown` | `shadow-3` | 드롭다운, 메뉴 |
| `shadow-popover`  | `shadow-4` | 툴팁, 팝오버 |
| `shadow-modal`    | `shadow-5` | 모달, 다이얼로그 |
| `shadow-focus`    | `0 0 0 3px rgba(35, 84, 91, 0.3)` | 포커스 링 (teal-500 30%) |

## 사용 원칙

- elevation은 **위계(hierarchy)** 를 만드는 도구. 같은 레벨끼리는 같은 shadow.
- hover 시 보통 한 단계 위로 (`shadow-2` → `shadow-3`).
- 다크모드에서는 shadow 대신 **border 강조**로 깊이를 표현 (그림자가 잘 안보임).

관련: [[../README]]
