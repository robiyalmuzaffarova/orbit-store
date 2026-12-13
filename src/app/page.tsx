import React from "react";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { CosmicCanvas } from "@/components/CosmicCanvas";
import { Navbar } from "@/components/Navbar";
import { SectionRail } from "@/components/SectionRail";
import { ScrollRingShowcase } from "@/components/ScrollRingShowcase";
import { EditorialPillarsSection } from "@/components/EditorialPillarsSection";
import { CompanionAppSection } from "@/components/CompanionAppSection";
import { UnboxingSection } from "@/components/UnboxingSection";
import { OrbitStoreSection } from "@/components/OrbitStoreSection";
import { SpecsAndFaqSection } from "@/components/SpecsAndFaqSection";
import { WaitlistSection } from "@/components/WaitlistSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-obsidian text-lavender-mist">
      <SmoothScrollProvider />
      <CosmicCanvas />
      <Navbar />
      <SectionRail />
      <main className="relative z-10 overflow-x-clip">
        <ScrollRingShowcase />
        <EditorialPillarsSection />
        <CompanionAppSection />
        <UnboxingSection />
        <OrbitStoreSection />
        <SpecsAndFaqSection />
        <WaitlistSection />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
