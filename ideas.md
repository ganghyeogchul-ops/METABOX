# 메타박스 웹사이트 디자인 아이디어

## 방향 1: 다크 파이낸셜 테크 (Dark Financial Tech)

<response>
<text>
**Design Movement**: 다크 테마 핀테크 + 군사적 정밀함 (Dark Fintech + Military Precision)

**Core Principles**:
- 깊은 네이비/차콜 배경에 금색 강조 — 신뢰와 권위
- 데이터 시각화 요소(차트 라인, 그리드)를 장식으로 활용
- 좌측 정렬 비대칭 레이아웃으로 역동성 표현
- 날카로운 모서리와 얇은 선으로 정밀함 강조

**Color Philosophy**:
- 배경: #0A0E1A (딥 네이비 블랙)
- 주조색: #1A2340 (다크 네이비)
- 강조색: #C9A84C (골드)
- 보조 강조: #00D4FF (사이버 블루)
- 텍스트: #E8EDF5 (아이스 화이트)

**Layout Paradigm**:
- 좌측 수직 타임라인 + 우측 콘텐츠 블록
- 풀스크린 히어로에 캔버스 차트 애니메이션 배경
- 섹션 간 대각선 클리핑으로 흐름 연결

**Signature Elements**:
- 배경에 미세한 그리드 패턴 (trading terminal 느낌)
- 골드 라인 구분자와 숫자 카운터 애니메이션
- 글로우 효과가 있는 CTA 버튼

**Interaction Philosophy**:
- 스크롤 시 요소들이 좌→우로 슬라이드인
- 호버 시 카드가 위로 부상하며 골드 테두리 출현
- 숫자 통계 카운터 애니메이션

**Animation**:
- 히어로: 캔들스틱 차트 라인이 서서히 그려지는 SVG 애니메이션
- 섹션 진입: framer-motion으로 좌측에서 페이드인
- 카드 호버: scale(1.02) + 골드 그림자

**Typography System**:
- 헤딩: Bebas Neue (임팩트 있는 디스플레이)
- 서브헤딩: Noto Sans KR Bold
- 본문: Noto Sans KR Regular
- 숫자/통계: Orbitron (미래적 느낌)
</text>
<probability>0.08</probability>
</response>

---

## 방향 2: 프리미엄 코퍼레이트 (Premium Corporate)

<response>
<text>
**Design Movement**: 럭셔리 금융 브랜딩 (Luxury Financial Branding) — Bloomberg/Goldman Sachs 스타일

**Core Principles**:
- 크림/오프화이트 배경에 딥 네이비와 골드 조합
- 넓은 여백과 세리프 타이포그래피로 권위 표현
- 비대칭 2단 레이아웃 (텍스트 좌측 무거움, 이미지 우측)
- 미니멀하지만 정보 밀도 높음

**Color Philosophy**:
- 배경: #F8F6F0 (크림 화이트)
- 주조색: #0D1B3E (딥 네이비)
- 강조색: #B8963E (앤틱 골드)
- 섹션 배경 변주: #1A2340 (다크 섹션)
- 텍스트: #1A1A2E

**Layout Paradigm**:
- 히어로: 전체 화면 분할 (좌 60% 텍스트, 우 40% 이미지)
- 지그재그 섹션 레이아웃 (홀수: 좌텍스트/우이미지, 짝수: 반대)
- 스티키 사이드바 내비게이션

**Signature Elements**:
- 세리프 헤딩 + 골드 언더라인 강조
- 박스 카드에 좌측 골드 보더 액센트
- 배경 텍스처: 미세한 노이즈 그레인

**Interaction Philosophy**:
- 부드러운 페이드인 (opacity + translateY)
- 호버 시 골드 언더라인 슬라이드인
- 스크롤 진행 표시바 (골드)

**Animation**:
- 섹션 진입: 0.6s ease-out translateY(30px) → 0
- 숫자 카운터: 0에서 목표값까지 2초
- 네비게이션: 스크롤 시 배경 블러 추가

**Typography System**:
- 헤딩: Playfair Display (세리프, 권위)
- 서브헤딩: Noto Serif KR
- 본문: Noto Sans KR
- 캡션: Source Sans Pro
</text>
<probability>0.07</probability>
</response>

---

## 방향 3: 사이버 트레이딩 터미널 (Cyber Trading Terminal)

<response>
<text>
**Design Movement**: 네오-브루탈리즘 + 트레이딩 터미널 (Neo-Brutalism + Trading Terminal)

**Core Principles**:
- 완전 다크 배경에 네온 그린/사이안 강조
- 모노스페이스 폰트와 터미널 UI 요소 활용
- 두꺼운 테두리와 날카로운 그림자 (브루탈리즘)
- 실시간 데이터 피드 느낌의 텍스트 애니메이션

**Color Philosophy**:
- 배경: #050A0E (거의 블랙)
- 주조색: #0D1F2D
- 강조색: #00FF88 (네온 그린)
- 보조 강조: #FF6B35 (오렌지 레드)
- 텍스트: #C8D8E8

**Layout Paradigm**:
- 터미널 스타일 그리드 (12컬럼 엄격)
- 섹션마다 터미널 윈도우 프레임
- 좌측 고정 인덱스 패널

**Signature Elements**:
- 타이핑 효과 텍스트 애니메이션
- 스캔라인 오버레이 효과
- 네온 글로우 버튼과 테두리

**Interaction Philosophy**:
- 클릭/호버 시 터미널 비프음 느낌의 시각 피드백
- 마우스 커서 커스텀 (크로스헤어)
- 데이터 로딩 시 타이핑 효과

**Animation**:
- 히어로: 텍스트 타이핑 + 커서 깜빡임
- 카드: 네온 테두리 글로우 펄스
- 배경: 미세한 스캔라인 스크롤

**Typography System**:
- 헤딩: Space Grotesk Bold
- 코드/데이터: JetBrains Mono
- 본문: Noto Sans KR
- 강조: Orbitron
</text>
<probability>0.06</probability>
</response>
