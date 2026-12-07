# 나의 웹콘텐츠 포트폴리오 (`26-w13-portfolio`)

> 실습 안내와 완성 기준은 [`guide.md`](./guide.md)를 참고하세요.

## 소개

한국폴리텍대학 강서캠퍼스 사이버보안과 1학년 「웹콘텐츠 제작」 수업에서 4주차부터 12주차까지 제작한 11개의 웹 결과물을 한곳에 모은 포트폴리오 사이트입니다.  
모든 결과물 데이터는 `src/data/projects.js`에서 불러오며, 카드 갤러리·주차별 타임라인 보기 전환, 주차/배포 상태 필터, 상세 회고 모달, 시스템 연동 다크 모드를 일반 CSS로 구현했습니다.

## 배포 링크

- GitHub Pages 배포 URL: https://jack0690.github.io/26-w13-portfolio/

## Modern Web Guidance 활용

1. **참고한 가이드 ID**
   - `css/size-aware-styling`, `css/css-layout`, `css/fluid-scaling`
   - `ui-components/card`, `ui-components/dialog`, `ui-behaviors/animate-to-from-top-layer`
   - `visual-design/dark-mode`, `ui-components/dark-mode-toggle`
   - `performance/optimize-image-priority`, `performance/defer-rendering-heavy-content`
   - `accessibility/accessibility`
2. **가이드를 통해 달라진 점**
   - **카드 그리드와 정렬**: 스킬 없이 작성했다면 고정 높이나 미디어 쿼리에 의존했을 텐데, CSS `subgrid`로 카드의 미디어·제목·본문·푸터 높이를 맞추고 `container-type: inline-size` 기반 `@container` 쿼리로 카드 폭에 맞게 버튼 배치가 조정되도록 구현했습니다.
   - **모달 대화상자**: `<div>` 오버레이와 수동 포커스 트랩 대신 네이티브 `<dialog>`(`showModal()`, `Esc` 닫기, `overscroll-behavior: contain` 배경 스크롤 방지, `@starting-style` 진입 전환)를 사용해 접근성과 키보드 조작성을 높였습니다.
   - **다크 모드와 성능**: `<meta name="color-scheme" content="light dark">`와 인라인 초기화 스크립트로 FOUC를 방지하고, `prefers-color-scheme` 폴백과 `light-dark()`를 함께 적용했습니다. 또한 첫 번째 이미지에만 `fetchPriority="high"`, 나머지 이미지에 `loading="lazy"`와 `aspect-ratio`를 지정하고, 초기 화면 아래 영역에 `content-visibility: auto`를 적용했습니다.

## 결과물 점검 결과

- **정상 동작 및 캡처 완료 (8개)**: 4주차 계산기(`calculato`), 5주차 보안회사 웹사이트(인라인), 6주차 사과게임, 7주차 지뢰찾기, 9주차 감정 일기, 10주차 날씨·미세먼지 대시보드, 11주차 모바일 OTP, 12주차 비밀번호 보안 도구는 GitHub Pages 배포 URL에서 화면 동작과 스크린샷 캡처를 확인했습니다.
- **링크 수정 (9~12주차)**: 기존 Netlify 배포 URL 4곳은 비공개(Private) 상태로 접근 제한 화면이 표시되어, 외부에서도 바로 열 수 있는 GitHub Pages URL(`https://jack0690.github.io/...`)로 교체했습니다.
- **추가 확인 필요 (1개)**: 8주차 투두리스트(`https://jack0690.github.io/26-w08-todo/`)는 현재 앱 화면 대신 저장소 `README.md`가 표시되고 있어, 추후 해당 저장소의 GitHub Pages 배포 브랜치 설정을 점검할 예정입니다.
- **준비 중 표시 (2개)**: 4주차 반응형 프로필 카드(`26-w04-profilecard`)와 5주차 보안회사 웹사이트 Plan 모드(`26-w05-web-plan`)는 배포 URL이 확정되지 않아 `url`을 비워 두고 화면에 `준비 중` 배지로 표시했습니다.

## 한 학기 회고

1. **가장 기억에 남는 결과물과 이유**
   - **12주차 비밀번호 보안 도구 (`26-w12-password`)**와 **11주차 모바일 OTP (`26-w11-mobile-otp`)**가 가장 기억에 남습니다. 전공인 사이버보안 개념(TOTP 인증 원리, SHA-1 해싱, k-Anonymity 기반 유출 조회)을 브라우저의 `Web Crypto API`로 직접 동작하는 웹 앱으로 구현해 보면서, 이론과 실제 웹 개발이 어떻게 연결되는지 체감할 수 있었습니다.
2. **AI와 일하는 방식의 변화**
   - 학기 초반에는 Gemini가 만든 코드를 복사·붙여넣기하며 오류를 하나씩 고치는 방식이었지만, 이후 Copilot 인라인 → Plan/Agent 모드 → Antigravity로 넘어오면서 먼저 구조와 요구사항(PRD)을 정리하고, AI가 최신 웹 표준(`modern-web-guidance`)에 맞춰 작성한 코드를 검증·수정하는 협업 방식으로 바뀌었습니다.
3. **4주차의 나와 지금의 나를 비교하면**
   - 처음에는 HTML·CSS·JS 파일 하나를 수정해 GitHub Pages에 올리는 것도 낯설었지만, 지금은 Vite + React 프로젝트 구조를 이해하고, 외부 API·브라우저 보안 API 연동, 반응형 CSS, Git 브랜치·배포·PR 제출까지 스스로 점검할 수 있게 되었습니다.
4. **앞으로 포트폴리오에 추가하고 싶은 결과물**
   - 준비 중으로 남아 있는 결과물들의 배포를 마무리하고, 보안 취약점 점검 체크리스트나 패스키(WebAuthn) 기반 로그인 데모 같은 사이버보안 실습 프로젝트를 추가로 연결하고 싶습니다.
