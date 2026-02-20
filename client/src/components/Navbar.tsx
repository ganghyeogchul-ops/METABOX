/*
 * MetaBox Navbar
 * Design: Dark Financial Tech - sticky nav with blur, gold accent on scroll
 */

import { useState, useEffect } from "react";

const LOGO_URL = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663295583739/GnjZoMzURdmDakgJ.png";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "CFD거래란?", href: "#education" },
    { label: "MetaTrader 5", href: "#mt5" },
    { label: "METABOX", href: "#hantech" },
  ];

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[oklch(0.10_0.025_260/0.95)] backdrop-blur-md border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-24 lg:h-32">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img
              src={LOGO_URL}
              alt="META BOX 로고"
              className="h-24 lg:h-28 w-auto object-contain"
              style={{ maxWidth: "380px" }}
            />
            <span
              className="text-white font-bold tracking-widest hidden sm:block"
              style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(1.4rem, 2.5vw, 2rem)", letterSpacing: "0.12em" }}
            >
              METABOX
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className="text-sm font-medium tracking-wider transition-colors duration-200 relative group"
                style={{ color: "oklch(0.82 0.008 210)", fontFamily: "'Noto Sans KR', sans-serif", background: "none", border: "none" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "oklch(0.72 0.12 78)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "oklch(0.82 0.008 210)"; }}
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[oklch(0.72_0.12_78)] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="메뉴 열기"
          >
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[oklch(0.12_0.03_260/0.98)] backdrop-blur-md border-t border-white/5">
          <div className="container py-4 flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className="text-left px-4 py-3 text-sm font-medium hover:bg-white/5 transition-all duration-200 tracking-wider"
                style={{ color: "oklch(0.82 0.008 210)", fontFamily: "'Noto Sans KR', sans-serif", background: "none", border: "none" }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
