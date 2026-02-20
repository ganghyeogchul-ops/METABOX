/*
 * MetaBox EducationSection
 * Design: Dark Financial Tech - course cards with gold accent
 * Layout: 3-column course cards + curriculum timeline
 */

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Clock, Users, Star } from "lucide-react";

const courses = [
  {
    level: "BEGINNER",
    levelKr: "입문 과정",
    title: "해외선물 기초 완성",
    duration: "4주",
    students: "1,200+",
    rating: "4.9",
    price: "무료 체험",
    highlight: false,
    features: [
      "해외선물 시장 구조 이해",
      "기본 차트 분석 방법",
      "MT5 플랫폼 기초 사용법",
      "한텍마켓 계좌 개설 가이드",
      "리스크 관리 기초 개념",
    ],
    color: "oklch(0.78 0.18 210)",
  },
  {
    level: "INTERMEDIATE",
    levelKr: "중급 과정",
    title: "실전 매매 전략 마스터",
    duration: "8주",
    students: "850+",
    rating: "4.8",
    price: "상담 후 결정",
    highlight: true,
    features: [
      "고급 기술적 분석 (엘리어트파동, 피보나치)",
      "MT5 자동매매 시스템 구축",
      "한텍마켓 전용 매매 전략",
      "포트폴리오 리스크 관리",
      "실전 모의 트레이딩 훈련",
      "1:1 멘토링 세션 포함",
    ],
    color: "oklch(0.72 0.12 78)",
  },
  {
    level: "ADVANCED",
    levelKr: "고급 과정",
    title: "프로 트레이더 양성",
    duration: "12주",
    students: "320+",
    rating: "5.0",
    price: "상담 후 결정",
    highlight: false,
    features: [
      "알고리즘 트레이딩 개발",
      "글로벌 시장 분석 전략",
      "대규모 자금 운용 기법",
      "심리적 트레이딩 마스터",
      "전문 트레이더 네트워크 가입",
    ],
    color: "oklch(0.65 0.15 150)",
  },
];

const curriculum = [
  { week: "1-2주", title: "시장 분석 & 기초", desc: "해외선물 시장 구조, 주요 상품 분석, 기초 차트 패턴 학습" },
  { week: "3-4주", title: "플랫폼 마스터", desc: "MT5 고급 기능 활용, 한텍마켓 거래 시스템 완전 정복" },
  { week: "5-6주", title: "전략 수립", desc: "개인 맞춤형 매매 전략 개발, 백테스팅 및 최적화" },
  { week: "7-8주", title: "실전 트레이딩", desc: "실제 자금으로 진행하는 실전 매매 및 실시간 피드백" },
];

export default function EducationSection() {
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
    <section
      id="education"
      ref={ref}
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: "oklch(0.12 0.028 258)" }}
    >
      {/* Top divider */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, oklch(0.72 0.12 78 / 40%), transparent)" }} />

      <div className="relative z-10 container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span
            className="inline-block text-xs tracking-widest mb-4 px-3 py-1"
            style={{
              background: "oklch(0.72 0.12 78 / 15%)",
              color: "oklch(0.72 0.12 78)",
              border: "1px solid oklch(0.72 0.12 78 / 30%)",
              fontFamily: "'Orbitron', sans-serif",
            }}
          >
            EDUCATION PROGRAM
          </span>
          <h2
            className="font-display text-white mb-4"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              letterSpacing: "0.05em",
            }}
          >
            단계별 교육 과정
          </h2>
          <p
            className="text-white/80 max-w-xl mx-auto text-base leading-relaxed"
            style={{ fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 300 }}
          >
            입문부터 전문가까지, 수준에 맞는 체계적인 커리큘럼으로
            <br />
            해외선물 트레이딩의 모든 것을 마스터하세요.
          </p>
        </div>

        {/* Course Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {courses.map((course, i) => (
            <div
              key={i}
              className={`relative rounded-sm overflow-hidden transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
              style={{
                background: course.highlight ? "oklch(0.16 0.04 258)" : "oklch(0.14 0.03 258)",
                border: course.highlight
                  ? `1px solid oklch(0.72 0.12 78 / 50%)`
                  : "1px solid oklch(1 0 0 / 8%)",
                transitionDelay: `${i * 120}ms`,
                boxShadow: course.highlight ? "0 0 40px oklch(0.72 0.12 78 / 12%)" : "none",
              }}
            >
              {course.highlight && (
                <div
                  className="absolute top-0 left-0 right-0 h-0.5"
                  style={{ background: "linear-gradient(90deg, oklch(0.72 0.12 78), oklch(0.82 0.10 78))" }}
                />
              )}
              {course.highlight && (
                <div
                  className="absolute top-4 right-4 text-xs px-2 py-0.5 font-bold tracking-wider"
                  style={{
                    background: "oklch(0.72 0.12 78)",
                    color: "oklch(0.10 0.025 260)",
                    fontFamily: "'Orbitron', sans-serif",
                    fontSize: "0.6rem",
                  }}
                >
                  POPULAR
                </div>
              )}

              <div className="p-6">
                {/* Level badge */}
                <span
                  className="text-xs font-bold tracking-widest mb-3 inline-block"
                  style={{
                    color: course.color,
                    fontFamily: "'Orbitron', sans-serif",
                    fontSize: "0.65rem",
                  }}
                >
                  {course.level}
                </span>
                <h3
                  className="text-lg font-bold text-white mb-1"
                  style={{ fontFamily: "'Noto Sans KR', sans-serif" }}
                >
                  {course.title}
                </h3>
                <p
                  className="text-xs mb-4"
                  style={{ color: course.color, fontFamily: "'Noto Sans KR', sans-serif" }}
                >
                  {course.levelKr}
                </p>

                {/* Meta info */}
                <div className="flex gap-4 mb-5 pb-5" style={{ borderBottom: "1px solid oklch(1 0 0 / 8%)" }}>
                  <div className="flex items-center gap-1.5">
                    <Clock size={12} style={{ color: "oklch(0.85 0.010 210)" }} />
                    <span className="text-xs" style={{ color: "oklch(0.85 0.010 210)" }}>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users size={12} style={{ color: "oklch(0.85 0.010 210)" }} />
                    <span className="text-xs" style={{ color: "oklch(0.85 0.010 210)" }}>{course.students}명</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Star size={12} style={{ color: "oklch(0.72 0.12 78)" }} />
                    <span className="text-xs" style={{ color: "oklch(0.72 0.12 78)" }}>{course.rating}</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-2.5 mb-6">
                  {course.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2.5">
                      <CheckCircle2 size={13} className="mt-0.5 shrink-0" style={{ color: course.color }} />
                      <span
                        className="text-sm leading-relaxed"
                        style={{ color: "oklch(0.90 0.006 210)", fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 400 }}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Price & CTA */}
                <div className="flex items-center justify-between">
                  <span
                    className="text-sm font-bold"
                    style={{ color: course.color, fontFamily: "'Noto Sans KR', sans-serif" }}
                  >
                    {course.price}
                  </span>
                  <button
                    onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                    className="px-4 py-2 text-xs font-bold tracking-wider rounded-sm transition-all duration-300"
                    style={{
                      background: course.highlight
                        ? "linear-gradient(135deg, oklch(0.68 0.13 78), oklch(0.75 0.11 78))"
                        : "transparent",
                      color: course.highlight ? "oklch(0.10 0.025 260)" : course.color,
                      border: course.highlight ? "none" : `1px solid ${course.color}40`,
                      fontFamily: "'Noto Sans KR', sans-serif",
                    }}
                  >
                    신청하기
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Curriculum Timeline */}
        <div
          className={`transition-all duration-700 delay-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <h3
            className="text-center font-display text-white mb-10"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
              letterSpacing: "0.05em",
            }}
          >
            중급 과정 <span style={{ color: "oklch(0.72 0.12 78)" }}>주차별 커리큘럼</span>
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {curriculum.map((item, i) => (
              <div
                key={i}
                className="relative p-5 rounded-sm"
                style={{
                  background: "oklch(0.14 0.03 258)",
                  border: "1px solid oklch(1 0 0 / 8%)",
                }}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-0.5"
                  style={{ background: `linear-gradient(90deg, oklch(0.72 0.12 78 / ${60 - i * 10}%), transparent)` }}
                />
                <span
                  className="text-xs font-bold tracking-widest block mb-2"
                  style={{ color: "oklch(0.72 0.12 78)", fontFamily: "'Orbitron', sans-serif", fontSize: "0.65rem" }}
                >
                  {item.week}
                </span>
                <h4
                  className="text-base font-bold text-white mb-2"
                  style={{ fontFamily: "'Noto Sans KR', sans-serif" }}
                >
                  {item.title}
                </h4>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "oklch(0.88 0.008 210)", fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 400 }}
                >
                  {item.desc}
                </p>
                <div
                  className="absolute -right-px top-1/2 -translate-y-1/2 w-px h-8 hidden lg:block"
                  style={{
                    background: i < 3 ? "linear-gradient(180deg, transparent, oklch(0.72 0.12 78 / 30%), transparent)" : "none",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
