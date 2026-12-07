// 📁 포트폴리오 데이터 — 1교시에 직접 채웁니다.
// 화면(App.jsx)은 이 데이터를 읽어서 그립니다. 내용은 여기서, 모양은 화면 코드에서!
//
// - url:     내 배포 사이트 주소 (GitHub Pages 또는 Netlify) — 직접 접속해서 열리는지 확인한 주소만!
// - code:    내 Fork 저장소 주소 (https://github.com/<내아이디>/<저장소이름>)
// - summary: 이 결과물이 무엇인지 한 줄
// - learned: 이 결과물로 배운 점 한 줄 (그 주차 README 회고를 참고하세요)
// - image:   public/screenshots/ 에 넣은 스크린샷 파일 이름 (예: 'w04-calculator.png')

export const profile = {
  name: '박현진',      // 이름 (또는 닉네임)
  intro: '한국폴리텍대학 강서캠퍼스 사이버보안과에서 웹 기초부터 React·API·웹 보안 도구까지 한 학기 동안 만든 결과물을 모았습니다.',     // 한 줄 소개
  github: 'https://github.com/jack0690',    // https://github.com/<내아이디>
}

export const projects = [
  {
    week: 4, title: '계산기', repo: '26-w04-calculator',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://jack0690.github.io/calculato/',
    code: 'https://github.com/jack0690/26-w04-calculator',
    summary: '사칙연산과 기본 입력을 지원하는 웹 계산기',
    learned: 'Gemini로 만든 HTML·CSS·JS 코드를 직접 읽고 수정해 GitHub Pages로 배포하는 흐름을 익혔습니다.',
    image: 'w04-calculator.png',
  },
  {
    week: 4, title: '반응형 프로필 카드', repo: '26-w04-profilecard',
    tools: ['Gemini', 'GitHub Pages'],
    url: '',
    code: 'https://github.com/jack0690/26-w04-profilecard',
    summary: '화면 크기에 맞춰 배치가 달라지는 자기소개 프로필 카드',
    learned: '모바일과 데스크톱 화면 폭에 따라 레이아웃을 유연하게 구성하는 반응형 기초를 배웠습니다.',
    image: '',
  },
  {
    week: 5, title: '보안회사 웹사이트 (인라인 생성)', repo: '26-w05-web-inline',
    tools: ['Copilot 인라인', 'GitHub Pages'],
    url: 'https://jack0690.github.io/26-w05-web-inline/',
    code: 'https://github.com/jack0690/26-w05-web-inline',
    summary: 'Copilot 인라인 생성 기능으로 제작한 가상의 보안회사 홍보 웹사이트',
    learned: '편집기 안에서 코드를 부분적으로 생성하고 다듬으며 AI와 빠르게 협업하는 방법을 익혔습니다.',
    image: 'w05-web-inline.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (Plan 모드)', repo: '26-w05-web-plan',
    tools: ['Copilot Plan 모드', 'GitHub Pages'],
    url: '',
    code: 'https://github.com/jack0690/26-w05-web-plan',
    summary: '작업 계획을 먼저 세운 뒤 단계별로 구성한 보안회사 웹사이트',
    learned: '인라인 생성과 달리 전체 구조와 요구사항을 먼저 계획하고 구현하는 Plan 모드의 차이를 비교해 보았습니다.',
    image: '',
  },
  {
    week: 6, title: '사과게임', repo: '26-w06-apple',
    tools: ['Copilot Agent', 'PRD', 'GitHub Pages'],
    url: 'https://jack0690.github.io/26-w06-apple/',
    code: 'https://github.com/jack0690/26-w06-apple',
    summary: '드래그로 합이 10이 되는 사과를 선택해 점수를 얻는 웹 퍼즐 게임',
    learned: 'PRD 문서를 바탕으로 게임 규칙과 상태 관리를 설계하고 에이전트 모드로 구현하는 과정을 경험했습니다.',
    image: 'w06-apple.png',
  },
  {
    week: 7, title: '지뢰찾기', repo: '26-w06-minesweeper',
    tools: ['PRD', 'GitHub Pages'],
    url: 'https://jack0690.github.io/26-w06-minesweeper/',
    code: 'https://github.com/jack0690/26-w06-minesweeper',
    summary: '지뢰 배치, 깃발 표시, 연쇄 탐색 기능을 구현한 지뢰찾기 게임',
    learned: '2차원 격자 데이터와 인접 칸 탐색 로직, 승리·패배 판정 같은 게임 상태 분기를 다루었습니다.',
    image: 'w07-minesweeper.png',
  },
  {
    week: 8, title: '투두리스트', repo: '26-w08-todo',
    tools: ['Codespaces', 'Tailwind', 'GitHub Pages'],
    url: 'https://jack0690.github.io/26-w08-todo/',
    code: 'https://github.com/jack0690/26-w08-todo',
    summary: '할 일 추가·완료 체크·삭제가 가능한 일정 관리 웹 앱',
    learned: 'GitHub Codespaces 클라우드 개발 환경과 Tailwind CSS 유틸리티 클래스를 활용해 UI를 빠르게 구성했습니다.',
    image: 'w08-todo.png',
  },
  {
    week: 9, title: '감정 일기', repo: '26-w09-diary',
    tools: ['React', 'Supabase', 'GitHub Pages'],
    url: 'https://jack0690.github.io/26-w09-diary/',
    code: 'https://github.com/jack0690/26-w09-diary',
    summary: '오늘의 감정과 일기를 기록하고 데이터베이스에 저장하는 React 웹 앱',
    learned: 'React 컴포넌트 기반 개발과 Supabase DB 연동, 정적 배포 및 환경변수 설정을 익혔습니다.',
    image: 'w09-diary.png',
  },
  {
    week: 10, title: '날씨·미세먼지 대시보드', repo: '26-w10-weather',
    tools: ['Antigravity', 'Open-Meteo API', 'React'],
    url: 'https://jack0690.github.io/26-w10-weather/',
    code: 'https://github.com/jack0690/26-w10-weather',
    summary: 'Open-Meteo API로 실시간 날씨와 대기질 정보를 시각화한 대시보드',
    learned: '외부 REST API 비동기 요청과 로딩·오류 상태 처리를 구현하고 Antigravity로 화면을 완성했습니다.',
    image: 'w10-weather.png',
  },
  {
    week: 11, title: '모바일 OTP', repo: '26-w11-mobile-otp',
    tools: ['Web Crypto API', 'React'],
    url: 'https://jack0690.github.io/26-w11-mobile-otp/',
    code: 'https://github.com/jack0690/26-w11-mobile-otp',
    summary: '시간 기반 일회용 비밀번호(TOTP)를 생성·검증하는 모바일 OTP 웹 앱',
    learned: '브라우저 내장 Web Crypto API(HMAC-SHA1)로 OTP 인증 원리를 직접 구현해 보며 보안 개념을 체득했습니다.',
    image: 'w11-mobile-otp.png',
  },
  {
    week: 12, title: '비밀번호 보안 도구', repo: '26-w12-password',
    tools: ['Vite 직접 구성', 'Web Crypto API', 'HIBP API'],
    url: 'https://jack0690.github.io/26-w12-password/',
    code: 'https://github.com/jack0690/26-w12-password',
    summary: '비밀번호 강도 점검, 안전 생성, 유출 여부 조회를 제공하는 보안 도구',
    learned: 'k-Anonymity 방식의 HIBP API 조회와 SHA-1 해싱을 적용해 비밀번호를 외부에 노출하지 않고 검증하는 법을 배웠습니다.',
    image: 'w12-password.png',
  },
]
