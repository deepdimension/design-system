---
type: foundation-token
category: typography
---

# Typography Tokens

## 폰트 패밀리

| Token | Font | 용도 |
|---|---|---|
| `font-family-display` | **에이투지체** | 디스플레이, 헤딩, 강조. 로고 D 마크와 톤이 일치 (각진·기하학적). |
| `font-family-body`    | **Freesentation** | 본문, UI, 라벨. 모던 산세리프, 가독성 우수. |
| `font-family-mono`    | `ui-monospace, SFMono-Regular, Menlo, monospace` | 코드, 숫자 |

> 두 폰트 모두 한글+라틴 글리프 지원. weight 1(Thin) ~ 9(Black) 9단계.

## Weight 토큰

| Token | Value | 에이투지체 / Freesentation 파일 |
|---|---|---|
| `font-weight-thin`        | 100 | `-1Thin` |
| `font-weight-extralight`  | 200 | `-2ExtraLight` |
| `font-weight-light`       | 300 | `-3Light` |
| `font-weight-regular`     | 400 | `-4Regular` |
| `font-weight-medium`      | 500 | `-5Medium` |
| `font-weight-semibold`    | 600 | `-6SemiBold` |
| `font-weight-bold`        | 700 | `-7Bold` |
| `font-weight-extrabold`   | 800 | `-8ExtraBold` |
| `font-weight-black`       | 900 | `-9Black` |

## Type Scale

Toss TDS 스타일의 의미 기반 스케일. **레벨이 깊을수록 작아지는** 일관된 명명 규칙.

| Token | Size / Line / Letter | Weight | Family | 용도 |
|---|---|---|---|---|
| `text-display-1`  | 56 / 64 / -1px   | extrabold | display | 랜딩 히어로 |
| `text-display-2`  | 48 / 56 / -1px   | extrabold | display | 큰 헤더 |
| `text-title-1`    | 32 / 40 / -0.5px | bold      | display | 페이지 타이틀 |
| `text-title-2`    | 24 / 32 / -0.3px | bold      | display | 섹션 타이틀 |
| `text-title-3`    | 20 / 28          | semibold  | display | 카드 타이틀 |
| `text-heading-1`  | 18 / 26          | semibold  | body    | 문단 헤딩 |
| `text-heading-2`  | 16 / 24          | semibold  | body    | 소제목 |
| `text-body-1`     | 16 / 26          | regular   | body    | 본문 기본 |
| `text-body-2`     | 14 / 22          | regular   | body    | 보조 본문 |
| `text-label-1`    | 14 / 20          | medium    | body    | UI 라벨, 버튼 |
| `text-label-2`    | 13 / 18          | medium    | body    | 작은 라벨 |
| `text-caption-1`  | 12 / 16          | regular   | body    | 캡션, 메타 |
| `text-caption-2`  | 11 / 14          | regular   | body    | 매우 작은 텍스트 |

### 사용 원칙

- **Display는 절제**: 한 화면에 1~2개만. 너무 자주 쓰면 임팩트가 사라집니다.
- **Heading은 시맨틱 우선**: 시각적 크기보다 문서 구조(h1~h6)에 맞게 선택.
- **Body는 16px 기본**: 모바일/웹 모두 16px이 가독성 sweet spot.
- **줄간격(line-height)**: 본문은 1.6, 헤딩은 1.3~1.4가 기본.
- **자간(letter-spacing)**: 큰 글자는 음수(타이트), 작은 글자는 0 또는 약간 양수.

## CSS @font-face 선언 (참고)

```css
/* Freesentation */
@font-face {
  font-family: 'Freesentation';
  font-weight: 400;
  src: url('../brand/fonts/Freesentation-2.001/Freesentation-4Regular.ttf') format('truetype');
  font-display: swap;
}
/* ... 9개 weight 모두 동일 패턴 */

/* 에이투지체 */
@font-face {
  font-family: 'A2GCH';
  font-weight: 700;
  src: url('../brand/fonts/에이투지체-ttf-v1.001/에이투지체-7Bold.ttf') format('truetype');
  font-display: swap;
}
```

> 실제 웹 배포 시에는 woff2로 변환하고 subsetting(서브셋팅) 적용 권장.

관련: [[color]], [[../README]]
