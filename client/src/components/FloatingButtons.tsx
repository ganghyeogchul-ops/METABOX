/*
 * MetaBox FloatingButtons
 * Design: Dark Financial Tech
 * - 우하단 고정 플로팅: 카카오톡, 텔레그램
 * - 전화 연결 버튼: 화면 내 고정 배치 (좌하단 또는 히어로 하단)
 */

export default function FloatingButtons() {
  return (
    <>
      {/* ── 우하단 플로팅 버튼 그룹 ── */}
      <div
        className="fixed z-50 flex flex-col gap-3"
        style={{ bottom: "2rem", right: "1.5rem" }}
      >
        {/* 텔레그램 */}
        <a
          href="https://t.me/METABOXKOREA"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="텔레그램 상담"
          title="텔레그램 상담"
          className="group flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl"
          style={{
            background: "linear-gradient(135deg, #229ED9 0%, #1a7fb5 100%)",
            boxShadow: "0 4px 20px rgba(34,158,217,0.45)",
          }}
        >
          {/* Telegram SVG */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="white"
            className="w-7 h-7"
          >
            <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
          </svg>
          {/* 툴팁 */}
          <span
            className="absolute right-16 whitespace-nowrap text-xs font-semibold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
            style={{
              background: "oklch(0.12 0.02 260)",
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            텔레그램 상담
          </span>
        </a>

        {/* 카카오톡 */}
        <a
          href="https://open.kakao.com/o/sp50Vchi"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="카카오톡 상담"
          title="카카오톡 상담"
          className="group flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl"
          style={{
            background: "linear-gradient(135deg, #FEE500 0%, #f0d800 100%)",
            boxShadow: "0 4px 20px rgba(254,229,0,0.45)",
          }}
        >
          {/* KakaoTalk SVG */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="#3C1E1E"
            className="w-7 h-7"
          >
            <path d="M12 3C6.477 3 2 6.477 2 10.8c0 2.7 1.6 5.1 4.05 6.6L5.1 21l4.5-2.7c.78.12 1.59.18 2.4.18 5.523 0 10-3.477 10-7.8S17.523 3 12 3z" />
          </svg>
          {/* 툴팁 */}
          <span
            className="absolute right-16 whitespace-nowrap text-xs font-semibold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
            style={{
              background: "oklch(0.12 0.02 260)",
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            카카오톡 상담
          </span>
        </a>
      </div>

      {/* ── 화면 하단 고정 전화 연결 버튼 (모바일 친화적) ── */}
      <div
        className="fixed z-50 left-1/2"
        style={{
          bottom: "2rem",
          transform: "translateX(-50%)",
        }}
      >
        <a
          href="tel:07080654171"
          aria-label="대표번호 전화 연결"
          className="flex items-center gap-3 px-6 py-3 rounded-full shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95"
          style={{
            background: "linear-gradient(135deg, oklch(0.18 0.04 260) 0%, oklch(0.14 0.03 260) 100%)",
            border: "1px solid oklch(0.72 0.12 78 / 60%)",
            boxShadow: "0 4px 24px rgba(0,0,0,0.5), 0 0 0 1px oklch(0.72 0.12 78 / 20%)",
          }}
        >
          {/* 전화 아이콘 */}
          <span
            className="flex items-center justify-center w-8 h-8 rounded-full flex-shrink-0"
            style={{ background: "oklch(0.72 0.12 78 / 20%)" }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="oklch(0.72 0.12 78)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4 animate-pulse"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.8a16 16 0 0 0 6.29 6.29l.95-.95a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </span>
          <div className="flex flex-col leading-tight">
            <span
              className="text-xs tracking-widest font-bold"
              style={{ color: "oklch(0.72 0.12 78)", fontFamily: "'Orbitron', sans-serif", fontSize: "0.6rem" }}
            >
              대표번호
            </span>
            <span
              className="text-base font-bold tracking-wider"
              style={{ color: "#ffffff", fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.08em", fontSize: "1.1rem" }}
            >
              070-8065-4171
            </span>
          </div>
        </a>
      </div>
    </>
  );
}
