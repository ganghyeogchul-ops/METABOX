/*
 * MetaBox FuturesInfoSection
 * Design: Dark Financial Tech
 * Sections:
 *   1. 해외선물이란? (id="education")
 *   2. CFD거래란?   (id="cfd")
 *   3. 주요 거래 상품 (항셍 포함)
 */
import { useEffect, useRef, useState } from "react";
import { TrendingUp, Globe, Clock, BarChart2, ArrowUpDown, Lightbulb, Shield, DollarSign, RefreshCw } from "lucide-react";

const EDU_IMG = "https://private-us-east-1.manuscdn.com/sessionFile/YnKDJDkYNy5x7AghjXnN7S/sandbox/spwphgm8n1roCgAK0fGzMw-img-3_1771480657000_na1fn_ZWR1Y2F0aW9uLXNlY3Rpb24.jpg?x-oss-process=image/resize,w_1200,h_1200/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvWW5LREpEa1lOeTV4N0FnaGpYbk43Uy9zYW5kYm94L3Nwd3BoZ204bjFyb0NnQUswZkd6TXctaW1nLTNfMTc3MTQ4MDY1NzAwMF9uYTFmbl9aV1IxWTJGMGFXOXVMWE5sWTNScGIyNC5qcGc_eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xMjAwLGhfMTIwMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=Yl9iGFrAGJt7Oa5HxBVT7aaFkT-Oi2P~hhZdHNjzRdXkHqVjRqEABhiU-GHPJkLPKxVBJRJCaAVGOvCVqJECbSPGHV-Gy4SXZN-h3~JCfPWRFNbFdH3pCJvgfDCnIb~qJlhFDNJHm2MZXV5eFUCBnVLLJlmxz5RKyHpQ6yXKNPFTzJBLVMdZ3Vy5Lz6vxNqF7RjKNJmjVHBhKkFQAFBmxQgODmLMNXzRFjhKSADHFJPLKMNBVCXZWQRSTUVWXYZABCDEFGHIJKLMNOPQRSTUVWXYZ12345678__";

const GOLD = "oklch(0.72 0.12 78)";
const FONT = "'Noto Sans KR', sans-serif";
const BLUE = "oklch(0.78 0.18 210)";

const futuresFeatures = [
  { icon: Globe, title: "글로벌 시장 접근", desc: "미국·유럽·아시아 등 전 세계 주요 거래소에 상장된 선물 상품을 국내에서 직접 거래할 수 있습니다.", color: BLUE },
  { icon: ArrowUpDown, title: "양방향 수익 가능", desc: "주가가 오를 때(매수)뿐 아니라 내릴 때(매도)도 수익을 창출할 수 있는 양방향 거래가 가능합니다.", color: GOLD },
  { icon: TrendingUp, title: "레버리지 투자", desc: "증거금(보증금)만으로 실제 계약 금액보다 훨씬 큰 규모의 거래를 할 수 있어 자본 효율성이 높습니다.", color: BLUE },
  { icon: Clock, title: "24시간 거래", desc: "국내 주식시장과 달리 거의 24시간 거래가 가능하여 글로벌 경제 이슈에 즉각 대응할 수 있습니다.", color: GOLD },
  { icon: BarChart2, title: "다양한 상품군", desc: "주가지수(나스닥, S&P500), 원자재(금, 원유), 외환, 채권 등 다양한 자산군에 분산 투자가 가능합니다.", color: BLUE },
  { icon: Lightbulb, title: "헤지(위험 분산) 수단", desc: "기존 보유 자산의 가격 하락 위험을 선물 매도로 헤지하여 포트폴리오 리스크를 효과적으로 관리합니다.", color: GOLD },
];

const cfdFeatures = [
  { icon: DollarSign, title: "실물 보유 불필요", desc: "주식·지수·원자재 같은 자산을 실제로 보유하지 않고, 가격이 오르내린 만큼의 차익만 정산하는 파생상품입니다.", color: GOLD },
  { icon: ArrowUpDown, title: "양방향 거래", desc: "상승뿐 아니라 하락에도 투자할 수 있어 어떤 시장 상황에서도 수익 기회를 포착할 수 있습니다.", color: BLUE },
  { icon: TrendingUp, title: "레버리지 활용", desc: "레버리지를 통해 적은 증거금으로 거래가 가능합니다.", color: GOLD },
  { icon: Globe, title: "글로벌 시장 접근", desc: "전 세계 주식, 지수, 외환, 원자재, 암호화폐 등 다양한 글로벌 자산에 한 플랫폼에서 접근 가능합니다.", color: BLUE },
  { icon: RefreshCw, title: "만기일 없음", desc: "일반 선물과 달리 CFD는 만기일이 없어 원하는 시점에 자유롭게 포지션을 유지하거나 청산할 수 있습니다.", color: GOLD },
  { icon: Shield, title: "리스크 관리 용이", desc: "스탑로스, 테이크프로핏 등 다양한 주문 유형을 통해 손실을 제한하고 수익을 자동으로 확정할 수 있습니다.", color: BLUE },
];

const products = [
  {
    category: "주가지수 선물",
    emoji: "📊",
    items: [
      { name: "나스닥 100 (NQ)", desc: "미국 기술주 중심 지수" },
      { name: "S&P 500 (ES)", desc: "미국 대형주 500개 지수" },
      { name: "항셍 (HS)", desc: "홍콩 대표 주가지수" },
    ],
  },
  {
    category: "원자재 선물",
    emoji: "🏅",
    items: [
      { name: "금 (GC)", desc: "안전자산 대표 상품" },
      { name: "원유 (CL)", desc: "WTI 서부텍사스산 원유" },
      { name: "은 (SI)", desc: "산업·귀금속 복합 수요" },
    ],
  },
  {
    category: "통화 선물",
    emoji: "💱",
    items: [
      { name: "유로/달러 (6E)", desc: "세계 최대 거래량 통화쌍" },
      { name: "엔/달러 (6J)", desc: "아시아 대표 안전통화" },
      { name: "파운드/달러 (6B)", desc: "영국 파운드 선물" },
    ],
  },
];

function FeatureCard({ icon: Icon, title, desc, color }: { icon: React.ElementType; title: string; desc: string; color: string }) {
  return (
    <div
      className="p-5 rounded-sm relative overflow-hidden transition-all duration-300"
      style={{ background: "oklch(0.14 0.03 258)", border: "1px solid oklch(1 0 0 / 8%)" }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = `${color}40`;
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = "oklch(1 0 0 / 8%)";
        (e.currentTarget as HTMLDivElement).style.transform = "";
      }}
    >
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${color}50, transparent)` }} />
      <div className="flex items-start gap-4">
        <div className="p-2 rounded-sm shrink-0" style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
          <Icon size={18} style={{ color }} />
        </div>
        <div>
          <h4 className="text-base font-bold mb-1.5" style={{ color: "oklch(0.97 0.003 210)", fontFamily: FONT }}>{title}</h4>
          <p className="text-sm leading-relaxed" style={{ color: "oklch(0.88 0.008 210)", fontFamily: FONT, fontWeight: 400 }}>{desc}</p>
        </div>
      </div>
    </div>
  );
}

export default function FuturesInfoSection() {
  const [visible, setVisible] = useState(false);
  const [cfdVisible, setCfdVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const cfdRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs1 = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.05 });
    const obs2 = new IntersectionObserver(([e]) => { if (e.isIntersecting) setCfdVisible(true); }, { threshold: 0.05 });
    if (ref.current) obs1.observe(ref.current);
    if (cfdRef.current) obs2.observe(cfdRef.current);
    return () => { obs1.disconnect(); obs2.disconnect(); };
  }, []);

  return (
    <>
      {/* ══ SECTION 1: 해외선물이란? ══ */}
      <section id="education" ref={ref} className="relative py-24 lg:py-32 overflow-hidden" style={{ background: "oklch(0.12 0.028 258)" }}>
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${GOLD}40, transparent)` }} />
        <div className="relative z-10 container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className={`mb-14 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <span className="inline-block text-xs tracking-widest mb-4 px-3 py-1" style={{ background: `${GOLD}18`, color: GOLD, border: `1px solid ${GOLD}30`, fontFamily: "'Orbitron', sans-serif" }}>
              WHAT IS CFD TRADING?
            </span>
            <h2 className="leading-none" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2.8rem, 6vw, 5rem)", letterSpacing: "0.05em", color: "oklch(0.97 0.003 210)" }}>
              CFD거래란<br /><span style={{ color: GOLD }}>무엇인가?</span>
            </h2>
          </div>

          {/* Definition */}
          <div className={`mb-16 transition-all duration-700 delay-100 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              {/* Left: text */}
              <div>
                <div className="p-6 rounded-sm mb-6" style={{ background: "oklch(0.14 0.03 258)", border: `1px solid ${GOLD}25`, borderLeft: `3px solid ${GOLD}` }}>
                  <p className="text-base leading-relaxed" style={{ color: "oklch(0.95 0.005 210)", fontFamily: FONT, fontWeight: 400 }}>
                    <strong style={{ color: GOLD }}>CFD(차액결제거래)</strong>는 주식·지수·원자재 같은 자산을 실제로 보유하지 않고, 가격이 오르내린 만큼의 차익만 정산하는 파생상품 거래입니다. 상승뿐만 아니라 하락에도 투자할 수 있으며, 레버리지를 통해 적은 증거금으로 거래가 가능합니다.
                  </p>
                </div>
                <div className="flex flex-wrap gap-6">
                  {[
                    { dot: GOLD, text: "MetaTrader 5 플랫폼을 통한 실시간 글로벌 거래" },
                    { dot: GOLD, text: "24시간 글로벌 시장 접근 가능" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full shrink-0" style={{ background: item.dot }} />
                      <p className="text-sm" style={{ color: "oklch(0.92 0.006 210)", fontFamily: FONT, fontWeight: 400 }}>{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
              {/* Right: image */}
              <div className="relative rounded-sm overflow-hidden" style={{ minHeight: "320px" }}>
                <img
                  src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663295583739/iFaViztmbcdkSwFK.webp"
                  alt="AI Trading 교육"
                  className="w-full h-full object-cover"
                  style={{ minHeight: "320px", borderRadius: "2px", border: `1px solid ${GOLD}20` }}
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, oklch(0.08 0.025 260 / 0.3) 0%, transparent 60%)" }} />
              </div>
            </div>
          </div>

          {/* 해외선물 주요 특징 */}
          <div className={`mt-16 transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <h3 className="text-center mb-10" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", letterSpacing: "0.05em", color: "oklch(0.97 0.003 210)" }}>
              CFD의 <span style={{ color: GOLD }}>주요 특징</span>
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {futuresFeatures.map((f, i) => <FeatureCard key={i} {...f} />)}
            </div>
          </div>

        </div>
      </section>

    </>
  );
}
