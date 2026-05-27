# Foundation

딥디멘션 디자인 시스템의 **기반층(Foundation)**. 모든 컴포넌트가 이 위에 쌓아 올려집니다.

## 토큰 구조

디자인 토큰은 **2단 구조**로 관리합니다.

```
Primitive Token  →  Semantic Token  →  Component
(원시값)            (의미값)            (사용처)

#23545b      →    color-primary    →    Button background
teal-500          (브랜드 메인)          (확정된 사용처)
```

- **Primitive**: 원시 값. `teal-500`, `coral-500`, `space-4` 처럼 값 자체를 기술.
- **Semantic**: 의미와 역할. `color-primary`, `color-text-default`, `space-inset-md` 처럼 "어디에 쓰는지"를 기술.
- 컴포넌트는 **항상 Semantic Token만 참조**합니다. Primitive를 직접 쓰지 않습니다.
  - 이유: 다크모드/리브랜딩 시 Semantic 매핑만 바꾸면 됨.

## 파일

- [[color]] — 컬러 팔레트 + Semantic 매핑
- [[typography]] — 폰트, 타입 스케일
- [[spacing]] — 여백 스케일 (4px base)
- [[radius]] — 모서리 둥글기
- [[shadow]] — 그림자/엘리베이션
- [[motion]] — 애니메이션 duration/easing

## 산출물

- `tokens.json` — W3C Design Tokens Format. Style Dictionary로 CSS variables / Tailwind config 자동 생성용
- `preview.html` — 브라우저에서 토큰 시각 확인용
