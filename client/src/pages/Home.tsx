/*
 * MetaBox - Home Page
 * Design: Dark Financial Tech
 * Sections: Navbar → Hero → FuturesInfo(+CFD) → MT5 → Hantech
 */

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FuturesInfoSection from "@/components/FuturesInfoSection";
import MT5Section from "@/components/MT5Section";
import HantechSection from "@/components/HantechSection";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: "oklch(0.10 0.025 260)" }}>
      <Navbar />
      <HeroSection />
      <FuturesInfoSection />
      <MT5Section />
      <HantechSection />
      <Footer />
      <FloatingButtons />
    </div>
  );
}
