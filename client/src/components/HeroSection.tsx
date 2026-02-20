/*
 * MetaBox HeroSection
 * Design: Dark Financial Tech - full-screen hero with candlestick chart BG
 * Layout: Asymmetric left-aligned, gold accents, animated stats
 * Image: Low-key dark → white/light text required
 * CHANGES:
 *  - Heading: 해외선물 / 교육 전문 / METABOX → same font size, aligned
 *  - Subtitle: MetaTrader 5 text corrected & aligned
 *  - Button 2: "CFD거래란?" → scrolls to #cfd section
 *  - Stats: only "98% 수강생 만족도" remains
 */

import { useEffect, useRef, useState } from "react";

const HERO_BG = "https://private-us-east-1.manuscdn.com/sessionFile/YnKDJDkYNy5x7AghjXnN7S/sandbox/spwphgm8n1roCgAK0fGzMw-img-1_1771480657000_na1fn_aGVyby1iZw.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvWW5LREpEa1lOeTV4N0FnaGpYbk43Uy9zYW5kYm94L3Nwd3BoZ204bjFyb0NnQUswZkd6TXctaW1nLTFfMTc3MTQ4MDY1NzAwMF9uYTFmbl9hR1Z5YnkxaVp3LmpwZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=UXk7U9Lw~qaALaGOeZUczR3bVcyAdy-mDD3vrPle3xJdLISzRa0gVjcVeHCF0sadj-Z~NJSQFwLEOGLjXDetFvrnDjF8zckrEwTs9k7XNNo1jwBTP1NJKA7bPnQsVxEWPKBnQQbv8VIhgy8jJ2CTYQl2FqwhvOHj2MYKOvp8IES1Hme5qEcTrNWSeSvbC5vzAsiW2TiZuYsly3A0FDXr0-wNLxl7UDGTWYrgVO8CfACcrQ73P2ye0iNAnoMim4VRvI~iXVQcpdB7pfgQ9sXrCiBxllJv5rT-3Cxifrz3KLR9u5jF5sle1qeGRNYMXS5Y8SvJ6G4VXD6Lel94ycsMfg__";

function useCountUp(target: number, duration: number = 2000, start: boolean = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

export default function HeroSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const rate = useCountUp(98, 2200, visible);
  const graduates = useCountUp(530, 2500, visible);

  const FONT = "'Noto Sans KR', sans-serif";
  const GOLD = "oklch(0.72 0.12 78)";
  const FS = "clamp(3.5rem, 8vw, 7rem)";

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "oklch(0.08 0.025 260)" }}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${HERO_BG})`, filter: "brightness(0.35)" }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: "linear-gradient(oklch(1 0 0 / 4%) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 4%) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(105deg, oklch(0.08 0.025 260 / 0.9) 0%, oklch(0.08 0.025 260 / 0.6) 50%, transparent 100%)" }}
      />

      {/* Gold accent line - left edge */}
      <div
        className="absolute left-0 top-0 bottom-0 w-1"
        style={{ background: `linear-gradient(180deg, transparent, ${GOLD}, transparent)` }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-3xl">

          {/* Tag */}
          <div className={`inline-flex items-center gap-2 mb-6 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            <span
              className="text-xs tracking-widest px-3 py-1"
              style={{ background: `${GOLD}18`, color: GOLD, border: `1px solid ${GOLD}30`, fontFamily: "'Orbitron', sans-serif" }}
            >
              OVERSEAS FUTURES EDUCATION
            </span>
          </div>

          {/* Main Heading — all 3 lines same font-size, left-aligned */}
          <h1
            className={`leading-none mb-4 transition-all duration-700 delay-100 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: FS,
              letterSpacing: "0.05em",
              lineHeight: 1.0,
            }}
          >
            {/* Line 1: white */}
            <span style={{ display: "block", color: "oklch(0.97 0.003 210)" }}>metabox</span>
            {/* Line 2: gold */}
            <span style={{ display: "block", color: GOLD }}>MetaTrader 5</span>

          </h1>

          {/* Gold divider */}
          <div
            className={`w-24 h-0.5 mb-6 transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ background: `linear-gradient(90deg, ${GOLD}, transparent)` }}
          />

          {/* Subtitle — MetaTrader 5 corrected */}
          <p
            className={`text-base leading-relaxed mb-8 max-w-xl transition-all duration-700 delay-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ color: "oklch(0.92 0.006 210)", fontFamily: FONT, fontWeight: 400 }}
          >
            Metabox는 MT5 기반 해외거래를 체계적으로 안내하는 교육 플랫폼입니다.<br />
            세팅부터 구조 이해까지, 거래의 기본을 바로잡습니다.
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-wrap gap-4 mb-16 transition-all duration-700 delay-400 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            {/* Primary: 무료 상담 신청 */}
            <button
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-3.5 text-sm font-bold tracking-widest rounded-sm transition-all duration-300"
              style={{
                background: `linear-gradient(135deg, oklch(0.68 0.13 78), oklch(0.75 0.11 78))`,
                color: "oklch(0.10 0.025 260)",
                fontFamily: FONT,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow = `0 8px 30px ${GOLD}40`;
                (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "";
                (e.currentTarget as HTMLButtonElement).style.transform = "";
              }}
            >
              무료 상담 신청
            </button>

          </div>

          {/* Stats */}
          <div
            className={`flex flex-wrap gap-10 transition-all duration-700 delay-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <div className="flex flex-col">
              <span
                className="text-3xl font-bold"
                style={{ fontFamily: "'Orbitron', sans-serif", color: GOLD }}
              >
                {graduates}+
              </span>
              <span
                className="text-xs tracking-widest mt-1"
                style={{ color: "oklch(0.88 0.008 210)", fontFamily: FONT }}
              >
                교육수료생
              </span>
            </div>
            <div className="w-px self-stretch" style={{ background: "oklch(1 0 0 / 12%)" }} />
            <div className="flex flex-col">
              <span
                className="text-3xl font-bold"
                style={{ fontFamily: "'Orbitron', sans-serif", color: GOLD }}
              >
                {rate}%
              </span>
              <span
                className="text-xs tracking-widest mt-1"
                style={{ color: "oklch(0.88 0.008 210)", fontFamily: FONT }}
              >
                수강생 만족도
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs tracking-widest" style={{ color: "oklch(0.75 0.010 210)" }}>SCROLL</span>
        <div className="w-px h-8" style={{ background: `linear-gradient(180deg, ${GOLD}, transparent)` }} />
      </div>
    </section>
  );
}
