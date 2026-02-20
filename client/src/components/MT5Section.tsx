/*
 * MetaBox MT5Section
 * Design: Dark Financial Tech
 * TEXT CONTRAST: All body text uses oklch(0.85+) on dark backgrounds
 */

import { useEffect, useRef, useState } from "react";
import { Monitor, Smartphone, BarChart2, Zap, Globe, Lock } from "lucide-react";

const MT5_IMG = "https://private-us-east-1.manuscdn.com/sessionFile/YnKDJDkYNy5x7AghjXnN7S/sandbox/spwphgm8n1roCgAK0fGzMw-img-2_1771480655000_na1fn_bXQ1LXNlY3Rpb24.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvWW5LREpEa1lOeTV4N0FnaGpYbk43Uy9zYW5kYm94L3Nwd3BoZ204bjFyb0NnQUswZkd6TXctaW1nLTJfMTc3MTQ4MDY1NTAwMF9uYTFmbl9iWFExTFhObFkzUnBiMjQuanBnP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=APkNC6JR9N40YdN7uv4yNktpSes8S0qfFzOBV0VHBoOvZmOYa6LO0WJkZfZBbbDlKR2GB2d47ps8fPE6gxExuR9Y7d6GpeOuuHgF5tO0bgzie8zLwwIbMPDLsA3~lXQChWJo2w-juuqOF~mLqTN3MOmXTCfntEMKtFkZFNAFBFpsJKEkauOyGq1JDllXjWW95KJRkYahnvgYTw~d~UxWH9ZTWy3FA31C~cv2rHtihwgV4dEjeMSbz1~KDx85CsUT5dE-pf9buqB25-sykFPaxyezt5KLWfl6Hnyu8ZQp~b1brK86qNem05OWq8lrLNDAYVZcywqXIC5E3~DnNbyzZA__";

const BODY = "oklch(0.93 0.005 210)";
const SUB  = "oklch(0.88 0.008 210)";
const GOLD = "oklch(0.72 0.12 78)";
const BLUE = "oklch(0.78 0.18 210)";
const FONT = "'Noto Sans KR', sans-serif";

const mt5Features = [
  { icon: BarChart2, title: "21개 타임프레임 지원", desc: "M1부터 MN까지 21개의 타임프레임으로 정밀한 시장 분석이 가능합니다." },
  { icon: Zap, title: "초고속 주문 실행", desc: "밀리초 단위의 초고속 주문 처리로 최적의 진입/청산 타이밍을 포착합니다." },
  { icon: Monitor, title: "멀티 차트 분석", desc: "최대 100개의 차트를 동시에 열어 다양한 상품을 실시간으로 모니터링합니다." },
  { icon: Smartphone, title: "모바일 완벽 지원", desc: "iOS, Android 앱으로 언제 어디서나 실시간 매매와 포지션 관리가 가능합니다." },
  { icon: Globe, title: "글로벌 시장 접근", desc: "외환, 주식, 선물, 암호화폐 등 전 세계 금융 시장에 단일 플랫폼으로 접근합니다." },
  { icon: Lock, title: "고급 보안 시스템", desc: "256비트 SSL 암호화와 2단계 인증으로 자산과 거래 데이터를 안전하게 보호합니다." },
];

const mt5Specs = [
  { label: "지원 지표", value: "80+" },
  { label: "분석 도구", value: "44개" },
  { label: "타임프레임", value: "21개" },
  { label: "동시 차트", value: "100개" },
];

export default function MT5Section() {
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
    <section id="mt5" ref={ref} className="relative py-24 lg:py-32 overflow-hidden" style={{ background: "oklch(0.10 0.025 260)" }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${BLUE}40, transparent)` }} />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-5 blur-3xl pointer-events-none" style={{ background: BLUE }} />

      <div className="relative z-10 container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="inline-block text-xs tracking-widest mb-4 px-3 py-1" style={{ background: `${BLUE}18`, color: BLUE, border: `1px solid ${BLUE}30`, fontFamily: "'Orbitron', sans-serif" }}>
            PLATFORM
          </span>
          <h2 className="font-display text-white" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2.5rem, 5vw, 4.5rem)", letterSpacing: "0.05em", lineHeight: 1 }}>
            MetaTrader 5<br />
            <span style={{ color: BLUE }}>세계 최고의</span>{" "}
            <span style={{ color: GOLD }}>트레이딩 플랫폼</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          {/* Left: Image */}
          <div className={`relative transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}>
            <div className="relative rounded-sm overflow-hidden" style={{ border: `1px solid ${BLUE}25` }}>
              <img src={MT5_IMG} alt="MetaTrader 5 플랫폼" className="w-full h-auto" style={{ filter: "brightness(0.9)" }} />
              <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 60%, oklch(0.10 0.025 260 / 0.6) 100%)" }} />
            </div>
            <div className="grid grid-cols-4 gap-2 mt-4">
              {mt5Specs.map((spec, i) => (
                <div key={i} className="p-3 rounded-sm text-center" style={{ background: "oklch(0.14 0.03 258)", border: `1px solid ${BLUE}20` }}>
                  <div className="font-orbitron text-lg font-bold" style={{ color: BLUE, fontFamily: "'Orbitron', sans-serif" }}>{spec.value}</div>
                  <div className="text-xs mt-1" style={{ color: "oklch(0.92 0.006 210)", fontFamily: FONT, fontSize: "0.75rem" }}>{spec.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Features */}
          <div className={`transition-all duration-700 delay-400 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
            <p className="text-base leading-relaxed mb-8" style={{ color: BODY, fontFamily: FONT, fontWeight: 400 }}>
              MetaTrader 5(MT5)는 MetaQuotes Software가 개발한 세계 최고의 멀티에셋 트레이딩 플랫폼입니다.
              전 세계 1,000개 이상의 브로커가 채택하고 있으며, 고급 기술적 분석 도구와 자동화 거래 시스템을
              제공합니다. 메타박스는 MT5 플랫폼을 기반으로 한 전문 교육을 통해 수강생들이 플랫폼의
              모든 기능을 완벽하게 활용할 수 있도록 지원합니다.
            </p>
            <div className="space-y-3">
              {mt5Features.map((feature, i) => (
                <div
                  key={i}
                  className="flex gap-4 p-4 rounded-sm transition-all duration-300"
                  style={{ background: "oklch(0.14 0.03 258)", border: "1px solid oklch(1 0 0 / 8%)", transitionDelay: `${i * 50}ms` }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = `${BLUE}35`;
                    (e.currentTarget as HTMLDivElement).style.background = "oklch(0.16 0.04 258)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = "oklch(1 0 0 / 8%)";
                    (e.currentTarget as HTMLDivElement).style.background = "oklch(0.14 0.03 258)";
                  }}
                >
                  <div className="w-9 h-9 flex items-center justify-center rounded-sm shrink-0" style={{ background: `${BLUE}12`, border: `1px solid ${BLUE}25` }}>
                    <feature.icon size={16} style={{ color: BLUE }} />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold mb-1" style={{ color: "oklch(0.97 0.003 210)", fontFamily: FONT }}>{feature.title}</h4>
                    <p className="text-sm leading-relaxed" style={{ color: SUB, fontFamily: FONT, fontWeight: 400 }}>{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Banner */}
        <div
          className={`p-8 rounded-sm transition-all duration-700 delay-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ background: "linear-gradient(135deg, oklch(0.14 0.04 258), oklch(0.16 0.05 240))", border: `1px solid ${BLUE}20` }}
        >
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: FONT }}>MT5 플랫폼 무료 체험</h3>
              <p className="text-base" style={{ color: BODY, fontFamily: FONT, fontWeight: 400 }}>
                메타박스 교육 수강생에게는 MT5 데모 계좌와 전용 교육 자료를 무료로 제공합니다.
              </p>
            </div>
            <button
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="px-6 py-3 text-sm font-bold tracking-wider rounded-sm shrink-0"
              style={{ background: `linear-gradient(135deg, oklch(0.68 0.13 78), oklch(0.75 0.11 78))`, color: "oklch(0.10 0.025 260)", fontFamily: FONT }}
            >
              무료 체험 신청
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
