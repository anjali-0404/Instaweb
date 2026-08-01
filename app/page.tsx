"use client";

import { useState } from "react";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import FeaturesShowcase from "@/components/sections/FeaturesShowcase";
import IntegrationWall from "@/components/sections/IntegrationWall";
import BentoGrid from "@/components/sections/BentoGrid";
import Testimonials from "@/components/sections/Testimonials";
import CTASection from "@/components/sections/CTASection";
import Footer from "@/components/sections/Footer";

export default function Home() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  const handleOpenDemoModal = () => setIsDemoModalOpen(true);
  const handleCloseDemoModal = () => setIsDemoModalOpen(false);

  return (
    <main className="min-h-screen bg-background text-slate-100 relative">
      <Navbar onOpenDemoModal={handleOpenDemoModal} />
      
      <Hero onOpenDemoModal={handleOpenDemoModal} />
      
      <FeaturesShowcase onOpenDemoModal={handleOpenDemoModal} />
      
      <IntegrationWall />
      
      <BentoGrid />
      
      <Testimonials />
      
      <CTASection
        isModalOpen={isDemoModalOpen}
        onCloseModal={handleCloseDemoModal}
        onOpenModal={handleOpenDemoModal}
      />
      
      <Footer />
    </main>
  );
}
