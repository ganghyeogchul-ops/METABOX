/*
 * MetaBox HantechSection
 * Design: Dark Financial Tech
 * TEXT CONTRAST: All body text uses oklch(0.85+) on dark backgrounds
 */

import { useEffect, useRef, useState } from "react";
import { TrendingUp, DollarSign, Clock, ShieldCheck, Layers, ArrowUpDown } from "lucide-react";

const EXCHANGE_IMG = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663295583739/QEqXIcZXButdXSXx.png";

const BODY = "oklch(0.93 0.005 210)";
const SUB  = "oklch(0.88 0.008 210)";
const GOLD = "oklch(0.72 0.12 78)";
const BLUE = "oklch(0.78 0.18 210)";
const FONT = "'Noto Sans KR', sans-serif";

const hantechFeatures = [
  { icon: DollarSign, title: "MT5 계정 세팅 · 초기 환경 구축", desc: "해외 거래를 처음 시작하시는 분들이 가장 어려워하는 부분이 계좌 개설, 연동, 설정입니다. 거래소 연동부터 MT5 설치, 기본 세팅까지 처음부터 끝까지 함께 안내해드립니다.", color: GOLD },
  { icon: Clock, title: "해외거래 구조 · 비용 · 시스템 교육", desc: "단순히 거래 방법만 알려드리는 것이 아니라, 수수료 구조, 증거금 방식, 출금 흐름 등 실제 돈과 직결되는 핵심 구조를 이해할 수 있도록 체계적으로 설명해드립니다.", color: BLUE },
  { icon: ShieldCheck, title: "개인별 맞춤 관리 · 실전 사용법 코칭", desc: "개인별 투자 성향과 경험 수준에 맞춰 차트 설정, 보조지표 활용, 주문 방법 등 실전에서 바로 활용 가능한 사용법을 전문적으로 지속 관리해드립니다.", color: GOLD },
];

const tradingProducts = [
  { name: "외환 (Forex)", items: ["EUR/USD", "USD/JPY", "GBP/USD", "AUD/USD"], icon: "💱" },
  { name: "주가지수", items: ["S&P 500", "NASDAQ", "DAX 40", "NIKKEI 225"], icon: "📈" },
  { name: "원자재", items: ["금 (XAU/USD)", "은 (XAG/USD)", "원유 (WTI)", "천연가스"], icon: "🏅" },
  { name: "암호화폐", items: ["BTC/USD", "ETH/USD", "LTC/USD", "XRP/USD"], icon: "₿" },
];

export default function HantechSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="hantech" ref={ref} className="relative py-24 lg:py-32 overflow-hidden" style={{ background: "oklch(0.12 0.028 258)" }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${GOLD}40, transparent)` }} />
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-5 blur-3xl pointer-events-none" style={{ background: GOLD }} />

      <div className="relative z-10 container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="inline-block text-xs tracking-widest mb-4 px-3 py-1" style={{ background: `${GOLD}18`, color: GOLD, border: `1px solid ${GOLD}30`, fontFamily: "'Orbitron', sans-serif" }}>
            EXCHANGE
          </span>
          <h2 className="font-display text-white mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2.5rem, 5vw, 4.5rem)", letterSpacing: "0.05em", lineHeight: 1 }}>
            METABOX<br />
            <span style={{ color: GOLD }}>눈높이를 맞춘</span>{" "}
            <span className="text-white">체계적인 교육 시스템</span>
          </h2>
          <div className="w-16 h-0.5 mb-6" style={{ background: `linear-gradient(90deg, ${GOLD}, transparent)` }} />
          <p className="text-base leading-relaxed max-w-2xl" style={{ color: BODY, fontFamily: FONT, fontWeight: 400 }}>
            METABOX는 글로벌 거래 플랫폼 MT5 교육 및 구조 이해를 전문으로 하는 교육 브랜드입니다.
            복잡한 해외거래를 보다 명확하고 안전하게 이해할 수 있도록 돕습니다.
          </p>
        </div>

        {/* Features + Image */}
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 mb-16">
          <div className={`lg:col-span-3 grid grid-cols-1 gap-5 transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            {hantechFeatures.map((f, i) => (
              <div
                key={i}
                className="p-7 rounded-sm transition-all duration-300 flex items-start gap-6"
                style={{ background: "oklch(0.14 0.03 258)", border: "1px solid oklch(1 0 0 / 10%)", transitionDelay: `${i * 60}ms`, borderLeft: `3px solid ${f.color}` }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = `${f.color}80`;
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "oklch(1 0 0 / 10%)";
                  (e.currentTarget as HTMLDivElement).style.borderLeftColor = f.color;
                  (e.currentTarget as HTMLDivElement).style.transform = "";
                }}
              >
                <div className="w-14 h-14 flex items-center justify-center shrink-0 rounded-sm" style={{ background: `${f.color}15`, border: `1px solid ${f.color}30` }}>
                  <f.icon size={26} style={{ color: f.color }} />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-2" style={{ color: "oklch(0.97 0.003 210)", fontFamily: FONT }}>{f.title}</h4>
                  <p className="text-base leading-relaxed" style={{ color: SUB, fontFamily: FONT, fontWeight: 400 }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className={`lg:col-span-2 transition-all duration-700 delay-400 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
            <div className="relative rounded-sm overflow-hidden h-full min-h-64" style={{ border: `1px solid ${GOLD}25` }}>
              <img src={EXCHANGE_IMG} alt="한텍마켓 거래소" className="w-full h-full object-cover" style={{ filter: "brightness(0.75)", minHeight: "300px" }} />
              <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 30%, oklch(0.10 0.025 260 / 0.92) 100%)" }} />
            </div>
          </div>
        </div>

        {/* Contact Buttons - Full Width */}
        <div
          id="contact"
          className={`mt-12 p-8 rounded-sm transition-all duration-700 delay-600 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ background: "linear-gradient(135deg, oklch(0.14 0.04 258), oklch(0.16 0.035 255))", border: `1px solid ${GOLD}25`, position: "relative", overflow: "hidden" }}
        >
          <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: `linear-gradient(90deg, ${GOLD}, ${BLUE}, ${GOLD})` }} />
          <p className="text-xs font-bold mb-6 text-center" style={{ color: GOLD, fontFamily: "'Orbitron', sans-serif", letterSpacing: "0.15em" }}>CONTACT US</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* 카카오톡 */}
            <a
              href="https://open.kakao.com/o/sp50Vchi"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 px-6 py-4 rounded-sm transition-all duration-200"
              style={{ background: "#FEE500", color: "#3A1D1D" }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = "0.88"; (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = "1"; (e.currentTarget as HTMLAnchorElement).style.transform = ""; }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="#3A1D1D">
                <path d="M12 3C6.477 3 2 6.477 2 10.5c0 2.636 1.607 4.954 4.03 6.35L5 21l4.5-2.5c.82.15 1.66.25 2.5.25 5.523 0 10-3.477 10-7.75S17.523 3 12 3z"/>
              </svg>
              <span className="text-sm font-bold" style={{ fontFamily: FONT }}>카카오톡 상담 연결</span>
            </a>
            {/* 텔레그램 */}
            <a
              href="https://t.me/METABOXKOREA"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 px-6 py-4 rounded-sm transition-all duration-200"
              style={{ background: "#229ED9", color: "#fff" }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = "0.88"; (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = "1"; (e.currentTarget as HTMLAnchorElement).style.transform = ""; }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8l-1.68 7.92c-.12.56-.46.7-.93.43l-2.57-1.9-1.24 1.19c-.14.14-.26.26-.53.26l.19-2.67 4.86-4.39c.21-.19-.05-.29-.32-.1L7.9 14.47l-2.5-.78c-.54-.17-.55-.54.12-.8l9.77-3.77c.45-.16.84.11.35.68z"/>
              </svg>
              <span className="text-sm font-bold" style={{ fontFamily: FONT }}>텔레그램 상담 연결</span>
            </a>
            {/* 전화 */}
            <a
              href="tel:07080654171"
              className="flex items-center justify-center gap-3 px-6 py-4 rounded-sm transition-all duration-200"
              style={{ background: `${GOLD}18`, border: `1px solid ${GOLD}50`, color: GOLD }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = `${GOLD}35`; (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = `${GOLD}18`; (e.currentTarget as HTMLAnchorElement).style.transform = ""; }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
              </svg>
              <span className="text-sm font-bold text-center" style={{ fontFamily: FONT }}>대표번호 바로연결<br />070-8065-4171</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
