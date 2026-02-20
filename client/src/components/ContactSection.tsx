/*
 * MetaBox ContactSection + Footer
 * Design: Dark Financial Tech
 * TEXT CONTRAST: All body text uses oklch(0.85+) on dark backgrounds
 */

import { useState } from "react";
import { Phone, Mail, MessageSquare, MapPin, Send } from "lucide-react";

const BODY = "oklch(0.85 0.008 210)";
const SUB  = "oklch(0.68 0.010 210)";
const GOLD = "oklch(0.72 0.12 78)";
const FONT = "'Noto Sans KR', sans-serif";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", phone: "", course: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: "", phone: "", course: "", message: "" });
  };

  const inputStyle: React.CSSProperties = {
    background: "oklch(0.14 0.03 258)",
    border: "1px solid oklch(1 0 0 / 14%)",
    color: "oklch(0.92 0.005 210)",
    fontFamily: FONT,
    fontSize: "0.875rem",
    padding: "0.75rem 1rem",
    borderRadius: "2px",
    width: "100%",
    outline: "none",
    transition: "border-color 0.2s ease",
  };

  return (
    <>
      <section id="contact" className="relative py-24 lg:py-32 overflow-hidden" style={{ background: "oklch(0.10 0.025 260)" }}>
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${GOLD}40, transparent)` }} />
        <div
          className="absolute inset-0 opacity-15"
          style={{ backgroundImage: "linear-gradient(oklch(1 0 0 / 4%) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 4%) 1px, transparent 1px)", backgroundSize: "40px 40px" }}
        />

        <div className="relative z-10 container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <span className="inline-block text-xs tracking-widest mb-4 px-3 py-1" style={{ background: `${GOLD}18`, color: GOLD, border: `1px solid ${GOLD}30`, fontFamily: "'Orbitron', sans-serif" }}>
              CONTACT
            </span>
            <h2 className="font-display text-white mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2.5rem, 5vw, 4.5rem)", letterSpacing: "0.05em", lineHeight: 1 }}>
              지금 바로<br />
              <span style={{ color: GOLD }}>무료 상담</span> 신청
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left */}
            <div>
              <p className="text-sm leading-relaxed mb-10" style={{ color: BODY, fontFamily: FONT, fontWeight: 400 }}>
                해외선물 투자에 관심이 있으시다면 지금 바로 무료 상담을 신청하세요.
                전문 컨설턴트가 개인 투자 목표에 맞는 최적의 교육 과정을 안내해드립니다.
              </p>

              <div className="space-y-6 mb-10">
                {[
                  { icon: Phone, label: "전화 상담", value: "1588-0000", sub: "평일 09:00 - 18:00" },
                  { icon: Mail, label: "이메일 문의", value: "info@metabox.co.kr", sub: "24시간 접수 가능" },
                  { icon: MessageSquare, label: "카카오톡 상담", value: "@메타박스", sub: "실시간 채팅 상담" },
                  { icon: MapPin, label: "오피스", value: "서울특별시 강남구 테헤란로", sub: "방문 상담 예약 필수" },
                ].map((contact, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-10 h-10 flex items-center justify-center rounded-sm shrink-0" style={{ background: `${GOLD}12`, border: `1px solid ${GOLD}25` }}>
                      <contact.icon size={16} style={{ color: GOLD }} />
                    </div>
                    <div>
                      <p className="text-xs tracking-wider mb-0.5" style={{ color: SUB, fontFamily: FONT }}>{contact.label}</p>
                      <p className="text-sm font-semibold" style={{ color: "oklch(0.95 0.005 210)", fontFamily: FONT }}>{contact.value}</p>
                      <p className="text-xs mt-0.5" style={{ color: SUB, fontFamily: FONT }}>{contact.sub}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-5 rounded-sm" style={{ background: "oklch(0.14 0.03 258)", border: `1px solid ${GOLD}20` }}>
                <p className="text-xs font-semibold mb-3" style={{ color: GOLD, fontFamily: FONT, letterSpacing: "0.05em" }}>메타박스가 선택받는 이유</p>
                <div className="grid grid-cols-2 gap-3">
                  {["10년+ 교육 경력", "5,000+ 수료생", "MT5 공식 파트너", "한텍마켓 공식 파트너"].map((badge, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: GOLD }} />
                      <span className="text-xs" style={{ color: BODY, fontFamily: FONT }}>{badge}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div>
              <form onSubmit={handleSubmit} className="p-8 rounded-sm" style={{ background: "oklch(0.14 0.03 258)", border: "1px solid oklch(1 0 0 / 10%)" }}>
                <h3 className="text-lg font-bold text-white mb-6" style={{ fontFamily: FONT }}>무료 상담 신청서</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs mb-2 tracking-wider" style={{ color: BODY, fontFamily: FONT }}>이름 *</label>
                    <input type="text" required placeholder="홍길동" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={inputStyle}
                      onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = `${GOLD}60`; }}
                      onBlur={(e) => { (e.target as HTMLInputElement).style.borderColor = "oklch(1 0 0 / 14%)"; }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs mb-2 tracking-wider" style={{ color: BODY, fontFamily: FONT }}>연락처 *</label>
                    <input type="tel" required placeholder="010-0000-0000" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} style={inputStyle}
                      onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = `${GOLD}60`; }}
                      onBlur={(e) => { (e.target as HTMLInputElement).style.borderColor = "oklch(1 0 0 / 14%)"; }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs mb-2 tracking-wider" style={{ color: BODY, fontFamily: FONT }}>관심 과정</label>
                    <select value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} style={{ ...inputStyle, cursor: "pointer" }}
                      onFocus={(e) => { (e.target as HTMLSelectElement).style.borderColor = `${GOLD}60`; }}
                      onBlur={(e) => { (e.target as HTMLSelectElement).style.borderColor = "oklch(1 0 0 / 14%)"; }}
                    >
                      <option value="" style={{ background: "oklch(0.14 0.03 258)" }}>과정을 선택하세요</option>
                      <option value="beginner" style={{ background: "oklch(0.14 0.03 258)" }}>해외선물 기초 이해</option>
                      <option value="intermediate" style={{ background: "oklch(0.14 0.03 258)" }}>실전 매매 전략 교육</option>
                      <option value="advanced" style={{ background: "oklch(0.14 0.03 258)" }}>프로 트레이더 과정</option>
                      <option value="consult" style={{ background: "oklch(0.14 0.03 258)" }}>맞춤 상담 요청</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs mb-2 tracking-wider" style={{ color: BODY, fontFamily: FONT }}>문의 내용</label>
                    <textarea rows={4} placeholder="궁금하신 사항을 자유롭게 작성해주세요." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} style={{ ...inputStyle, resize: "none" }}
                      onFocus={(e) => { (e.target as HTMLTextAreaElement).style.borderColor = `${GOLD}60`; }}
                      onBlur={(e) => { (e.target as HTMLTextAreaElement).style.borderColor = "oklch(1 0 0 / 14%)"; }}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 text-sm font-bold tracking-wider rounded-sm flex items-center justify-center gap-2 transition-all duration-300"
                    style={{
                      background: submitted ? "oklch(0.65 0.15 150)" : `linear-gradient(135deg, oklch(0.68 0.13 78), oklch(0.75 0.11 78))`,
                      color: "oklch(0.10 0.025 260)",
                      fontFamily: FONT,
                    }}
                  >
                    {submitted ? <>접수 완료! 빠른 시일 내 연락드리겠습니다.</> : <><Send size={14} />무료 상담 신청하기</>}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12" style={{ background: "oklch(0.08 0.02 260)", borderTop: "1px solid oklch(1 0 0 / 8%)" }}>
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-10">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-7 h-7 border border-[oklch(0.72_0.12_78/60%)] flex items-center justify-center">
                  <div className="w-3 h-3 bg-[oklch(0.72_0.12_78)]" style={{ clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)" }} />
                </div>
                <span className="font-display text-xl tracking-widest text-white" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.15em" }}>
                  META<span style={{ color: GOLD }}>BOX</span>
                </span>
              </div>
              <p className="text-xs leading-relaxed mb-4 max-w-xs" style={{ color: "oklch(0.60 0.010 210)", fontFamily: FONT, fontWeight: 300 }}>
                메타박스는 MetaTrader 5 플랫폼과 한텍마켓 거래소를 기반으로 한 해외선물 교육 전문 기업입니다.
              </p>
              <p className="text-xs" style={{ color: "oklch(0.52 0.010 210)", fontFamily: FONT }}>
                ※ 투자에는 원금 손실의 위험이 있습니다. 투자 결정은 본인의 판단과 책임 하에 이루어져야 합니다.
              </p>
            </div>
            <div>
              <h4 className="text-xs font-bold tracking-widest mb-4" style={{ color: GOLD, fontFamily: "'Orbitron', sans-serif", fontSize: "0.65rem" }}>QUICK LINKS</h4>
              <ul className="space-y-2">
                {["회사 소개", "해외선물이란?", "MetaTrader 5", "한텍마켓", "문의하기"].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-xs transition-colors duration-200 hover:text-white" style={{ color: "oklch(0.58 0.010 210)", fontFamily: FONT }}>{link}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold tracking-widest mb-4" style={{ color: GOLD, fontFamily: "'Orbitron', sans-serif", fontSize: "0.65rem" }}>LEGAL</h4>
              <ul className="space-y-2">
                {["이용약관", "개인정보처리방침", "투자위험고지", "면책조항"].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-xs transition-colors duration-200 hover:text-white" style={{ color: "oklch(0.58 0.010 210)", fontFamily: FONT }}>{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop: "1px solid oklch(1 0 0 / 6%)" }}>
            <p className="text-xs" style={{ color: "oklch(0.50 0.010 210)", fontFamily: FONT }}>© 2024 MetaBox. All rights reserved. 사업자등록번호: 000-00-00000</p>
            <p className="text-xs" style={{ color: "oklch(0.45 0.010 210)", fontFamily: FONT }}>Powered by MetaTrader 5 × 한텍마켓</p>
          </div>
        </div>
      </footer>
    </>
  );
}
