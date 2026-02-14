import { CtaSection } from "../components/landing/CtaSection";
import { FeaturesSection } from "../components/landing/FeaturesSection";
import { GamesSection } from "../components/landing/GamesSection";
import { HeroSection } from "../components/landing/HeroSection";
import { LandingFooter } from "../components/landing/LandingFooter";
import { LandingHeader } from "../components/landing/LandingHeader";
import { TickerStrip } from "../components/landing/TickerStrip";

export default function Page() {
  return (
    <main className="theme-shell">
      <LandingHeader />
      <HeroSection />
      <TickerStrip />
      <GamesSection />
      <FeaturesSection />
      <CtaSection />
      <LandingFooter />
    </main>
  );
}
