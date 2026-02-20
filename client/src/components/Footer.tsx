/*
 * MetaBox Footer
 * Design: Dark Financial Tech - minimal footer
 */

const GOLD = "oklch(0.72 0.12 78)";
const FONT = "'Noto Sans KR', sans-serif";

export default function Footer() {
  return (
    <footer className="relative py-10" style={{ background: "oklch(0.08 0.02 260)", borderTop: "1px solid oklch(1 0 0 / 8%)" }}>
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <img
                src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663295583739/GnjZoMzURdmDakgJ.png"
                alt="META BOX 로고"
                className="h-24 lg:h-28 w-auto object-contain"
                style={{ maxWidth: "380px" }}
              />
              <span
                className="text-white font-bold tracking-widest"
                style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(1.4rem, 2.5vw, 2rem)", letterSpacing: "0.12em" }}
              >
                METABOX
              </span>
            </div>
            <p className="text-xs leading-relaxed max-w-xs" style={{ color: "oklch(0.58 0.010 210)", fontFamily: FONT, fontWeight: 300 }}>
              
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs font-bold tracking-widest mb-3" style={{ color: GOLD, fontFamily: "'Orbitron', sans-serif", fontSize: "0.65rem" }}>QUICK LINKS</h4>
            <ul className="space-y-2">
              {[
                { label: "CFD거래란?", href: "#education" },
                { label: "MetaTrader 5", href: "#mt5" },
                { label: "METABOX", href: "#hantech" },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" })}
                    className="text-xs transition-colors duration-200 hover:text-white text-left"
                    style={{ color: '#ffffff', fontFamily: FONT, background: "none", border: "none", cursor: "pointer", padding: 0 }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs font-bold tracking-widest mb-3" style={{ color: GOLD, fontFamily: "'Orbitron', sans-serif", fontSize: "0.65rem" }}>LEGAL</h4>
            <ul className="space-y-2">
              {["이용약관"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-xs transition-colors duration-200 hover:text-white" style={{ color: '#ffffff', fontFamily: FONT }}>{link}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3" style={{ borderTop: "1px solid oklch(1 0 0 / 6%)" }}>
          <p className="text-xs" style={{ color: "oklch(0.48 0.010 210)", fontFamily: FONT }}>
            © 2024 MetaBox. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: "oklch(0.42 0.010 210)", fontFamily: FONT }}>
            ※ 투자에는 원금 손실의 위험이 있습니다.
          </p>
        </div>
      </div>
    </footer>
  );
}
