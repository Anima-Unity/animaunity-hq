import { Header } from "../_components/header";
import { Footer } from "../_components/footer";

import { HeroSection } from "./_components/hero-section";
import { ImpactMetrics } from "./_components/impact-metrics";
import { ImpactDashboard } from "./_components/impact-dashboard";
import { RealStories } from "./_components/real-stories";
import { BottomCTA } from "./_components/bottom-cta";

export default function ImpactPage() {
  return (
    <>
      <main className="overflow-hidden bg-white">
        <HeroSection />
        <ImpactMetrics />
        <ImpactDashboard />
        <RealStories />
        <BottomCTA />
      </main>
    </>
  );
}