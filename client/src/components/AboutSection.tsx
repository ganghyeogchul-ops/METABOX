/*
 * MetaBox AboutSection
 * Design: Dark Financial Tech - asymmetric layout with gold accents
 * TEXT CONTRAST: All body text uses oklch(0.85+) on dark backgrounds
 */

import { useEffect, useRef, useState } from "react";
import { TrendingUp, Shield, BookOpen, Award, Users, Target } from "lucide-react";

const EDU_BG = "https://private-us-east-1.manuscdn.com/sessionFile/YnKDJDkYNy5x7AghjXnN7S/sandbox/spwphgm8n1roCgAK0fGzMw-img-3_1771480659000_na1fn_ZWR1Y2F0aW9uLXNlY3Rpb24.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvWW5LREpEa1lOeTV4N0FnaGpYbk43Uy9zYW5kYm94L3Nwd3BoZ204bjFyb0NnQUswZkd6TXctaW1nLTNfMTc3MTQ4MDY1OTAwMF9uYTFmbl9aV1IxWTJGMGFXOXVMWE5sWTNScGIyNC5qcGc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=PeArCQ5BDd2GD14Be4bpkkvRTFg9u9tKRkv26iW4kAzNDt5JgFTHOGUCdySjZJHl6EEM-pf~um3WxQZfj77247id-l14yCeIxrrazLqglbnG7lNqC~jMUPd0RsoLkn39CHyfiktlfFstRy7BW1sE19k2n27Ib98pBZts-OzNWvchzaJnoLv3oKXf2Q5ppZyULtQ330dD575J3A7lTJzarpG5tVpFOpT~nme-DNoo88vFELVYbT-D7fhJYWJkjHmgY7I6nTJvZdAIuEb5-fkAb0exEuuoulUZdF165AkbF85tnRtOHpHs6hZlas3U6JE0DsFVRB6kvSYEI8GjDgP0HA__";

const features = [
  { icon: BookOpen, title: "체계적 커리큘럼", desc: "입문부터 실전까지 단계별로 설계된 해외선물 교육 과정으로 누구나 쉽게 시작할 수 있습니다." },
  { icon: TrendingUp, title: "실전 매매 교육", desc: "이론에 그치지 않고 실제 시장 환경에서의 매매 전략과 리스크 관리를 직접 체험합니다." },
  { icon: Shield, title: "리스크 관리 전문", desc: "손실을 최소화하고 수익을 극대화하는 체계적인 리스크 관리 기법을 전수합니다." },
  { icon: Award, title: "전문 강사진", desc: "10년 이상의 해외선물 실전 경험을 보유한 전문 트레이더들이 직접 교육합니다." },
  { icon: Users, title: "1:1 맞춤 코칭", desc: "개인별 투자 성향과 목표에 맞는 맞춤형 코칭으로 빠른 성장을 지원합니다." },
  { icon: Target, title: "수익 목표 달성", desc: "명확한 수익 목표 설정과 달성 전략을 통해 지속 가능한 트레이딩 습관을 형성합니다." },
];

const BODY = "oklch(0.85 0.008 210)";
const SUB = "oklch(0.70 0.010 210)";
const GOLD = "oklch(0.72 0.12 78)";
const FONT = "'Noto Sans KR', sans-serif";

export default function AboutSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: "oklch(0.10 0.025 260)" }}
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "linear-gradient(oklch(1 0 0 / 4%) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 4%) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span
            className="inline-block text-xs tracking-widest mb-4 px-3 py-1"
            style={{ background: "oklch(0.72 0.12 78 / 15%)", color: GOLD, border: "1px solid oklch(0.72 0.12 78 / 30%)", fontFamily: "'Orbitron', sans-serif" }}
          >
            ABOUT METABOX
          </span>
          <h2
            className="font-display text-white mt-3 mb-4"
            style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2.5rem, 5vw, 4.5rem)", letterSpacing: "0.05em", lineHeight: 1 }}
          >
            해외선물 교육의<br />
            <span style={{ color: GOLD }}>새로운 기준</span>
          </h2>
          <div className="w-16 h-0.5 mb-6" style={{ background: `linear-gradient(90deg, ${GOLD}, transparent)` }} />
          <p
            className="text-base leading-relaxed max-w-2xl"
            style={{ color: BODY, fontFamily: FONT, fontWeight: 400 }}
          >
            메타박스는 해외선물 교육 전문 기업으로, MetaTrader 5 플랫폼과 한텍마켓 거래소를 기반으로
            체계적이고 실전 중심의 교육 서비스를 제공합니다. 단순한 이론 교육을 넘어 실제 시장에서
            수익을 창출할 수 있는 전문 트레이더 양성을 목표로 합니다.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: Image + key points */}
          <div className={`transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}>
            <div className="relative rounded-sm overflow-hidden mb-8" style={{ aspectRatio: "16/10" }}>
              <img src={EDU_BG} alt="메타박스 교육 환경" className="w-full h-full object-cover" style={{ filter: "brightness(0.8)" }} />
              <div
                className="absolute bottom-4 left-4 right-4 p-4 rounded-sm"
                style={{ background: "oklch(0.10 0.025 260 / 0.92)", border: "1px solid oklch(0.72 0.12 78 / 30%)" }}
              >
                <p className="text-sm font-medium" style={{ color: GOLD, fontFamily: FONT }}>
                  "실전에서 통하는 교육만이 진정한 교육입니다"
                </p>
                <p className="text-xs mt-1" style={{ color: SUB }}>— MetaBox 교육 철학</p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { num: "01", title: "MetaTrader 5 공식 교육 파트너", desc: "MT5 플랫폼의 모든 기능을 활용한 전문 교육" },
                { num: "02", title: "한텍마켓 전용 교육 커리큘럼", desc: "한텍마켓 거래소 특화 매매 전략 및 시스템 교육" },
                { num: "03", title: "24시간 실시간 지원 시스템", desc: "교육 수료 후에도 지속적인 멘토링 서비스 제공" },
              ].map((item) => (
                <div
                  key={item.num}
                  className="flex gap-4 p-4 rounded-sm transition-all duration-300 hover:bg-white/5"
                  style={{ borderLeft: "2px solid oklch(0.72 0.12 78 / 50%)" }}
                >
                  <span className="font-orbitron text-xs font-bold mt-0.5 shrink-0" style={{ color: GOLD, fontFamily: "'Orbitron', sans-serif" }}>
                    {item.num}
                  </span>
                  <div>
                    <p className="text-sm font-semibold mb-1" style={{ color: "oklch(0.95 0.005 210)", fontFamily: FONT }}>{item.title}</p>
                    <p className="text-xs leading-relaxed" style={{ color: SUB, fontFamily: FONT, fontWeight: 300 }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Feature cards */}
          <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 transition-all duration-700 delay-400 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
            {features.map((f, i) => (
              <div
                key={i}
                className="p-5 rounded-sm transition-all duration-300 cursor-default"
                style={{ background: "oklch(0.14 0.03 258)", border: "1px solid oklch(1 0 0 / 10%)", transitionDelay: `${i * 60}ms` }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "oklch(0.72 0.12 78 / 40%)";
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 24px oklch(0.72 0.12 78 / 10%)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "oklch(1 0 0 / 10%)";
                  (e.currentTarget as HTMLDivElement).style.transform = "";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "";
                }}
              >
                <div className="w-10 h-10 flex items-center justify-center mb-3 rounded-sm" style={{ background: "oklch(0.72 0.12 78 / 12%)", border: "1px solid oklch(0.72 0.12 78 / 25%)" }}>
                  <f.icon size={18} style={{ color: GOLD }} />
                </div>
                <h3 className="text-sm font-semibold mb-2" style={{ color: "oklch(0.95 0.005 210)", fontFamily: FONT }}>{f.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: SUB, fontFamily: FONT, fontWeight: 300 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
