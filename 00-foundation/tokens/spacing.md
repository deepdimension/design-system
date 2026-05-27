---
type: foundation-token
category: spacing
---

# Spacing Tokens

**4px base**의 spacing scale. 모든 여백/간격은 이 스케일 안에서만 선택합니다 (자유값 금지).

## Primitive

| Token | Value | rem |
|---|---|---|
| `space-0`  | 0    | 0       |
| `space-1`  | 2px  | 0.125   |
| `space-2`  | 4px  | 0.25    |
| `space-3`  | 8px  | 0.5     |
| `space-4`  | 12px | 0.75    |
| `space-5`  | 16px | 1       |
| `space-6`  | 20px | 1.25    |
| `space-7`  | 24px | 1.5     |
| `space-8`  | 32px | 2       |
| `space-9`  | 40px | 2.5     |
| `space-10` | 48px | 3       |
| `space-11` | 64px | 4       |
| `space-12` | 80px | 5       |
| `space-13` | 96px | 6       |
| `space-14` | 128px| 8       |

## Semantic (의미 기반)

컴포넌트 내부 여백(inset)과 컴포넌트 사이 간격(stack/inline)을 구분합니다.

### Inset — 컴포넌트 내부 padding

| Token | → 참조 | 예시 |
|---|---|---|
| `space-inset-xs` | `space-2` (4)  | 작은 칩 |
| `space-inset-sm` | `space-3` (8)  | 작은 버튼 |
| `space-inset-md` | `space-5` (16) | 기본 버튼/카드 |
| `space-inset-lg` | `space-7` (24) | 큰 카드 |
| `space-inset-xl` | `space-9` (40) | 모달, 섹션 |

### Stack — 세로 간격 (요소 사이)

| Token | → 참조 | 용도 |
|---|---|---|
| `space-stack-xs` | `space-2` (4)  | 라벨-인풋 |
| `space-stack-sm` | `space-3` (8)  | 폼 필드 그룹 |
| `space-stack-md` | `space-5` (16) | 카드 내부 요소 |
| `space-stack-lg` | `space-7` (24) | 섹션 사이 (가까움) |
| `space-stack-xl` | `space-10`(48) | 섹션 사이 (멂) |
| `space-stack-2xl`| `space-12`(80) | 페이지 블록 사이 |

### Inline — 가로 간격 (나란히)

| Token | → 참조 | 용도 |
|---|---|---|
| `space-inline-xs` | `space-2` (4)  | 아이콘-텍스트 |
| `space-inline-sm` | `space-3` (8)  | 버튼 그룹 |
| `space-inline-md` | `space-5` (16) | 카드 그리드 |
| `space-inline-lg` | `space-7` (24) | 큰 그리드 |

## 사용 원칙

- 모든 spacing은 **4의 배수**. 예외는 `space-1(2px)`뿐 (hairline 조정용).
- 디자인 도구에서 자유값(예: 13px, 17px) 쓰지 않기 — 시스템이 깨집니다.
- 컴포넌트는 **항상 semantic 토큰** (`space-inset-md`) 사용. primitive (`space-5`)는 새 semantic을 만들 때만.

관련: [[../README]]
