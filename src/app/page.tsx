'use client';

import React from 'react';
import { Navbar } from '@/components/header/Navbar';
import { Hero1Section } from '@/components/hero/Hero1Section';
import { InteractiveSuiteSection } from '@/components/suite/InteractiveSuiteSection';
import { BentoGridSection } from '@/components/features/BentoGridSection';
import { SolutionsSection } from '@/components/solutions/SolutionsSection';
import { Hero2Section } from '@/components/hero/Hero2Section';
import { OnboardingStepsSection } from '@/components/onboarding/OnboardingStepsSection';
import { TestimonialsSection } from '@/components/testimonials/TestimonialsSection';
import { FaqSection } from '@/components/faq/FaqSection';
import { ContactSection } from '@/components/contact/ContactSection';
import { Footer } from '@/components/footer/Footer';
import { FloatingQuickContact } from '@/components/ui/FloatingQuickContact';
import { ScrollProgressBar } from '@/components/ui/ScrollProgressBar';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function HomePage() {
  useScrollReveal();

  return (
    <>
      <ScrollProgressBar />
      <Navbar />

      <main className="max-w-[1536px] mx-auto flex flex-col gap-6 sm:gap-10 md:gap-12 lg:gap-14 relative px-2.5 sm:px-6 lg:px-8 pb-4 sm:pb-6 md:pb-6 lg:pb-6">
        <Hero1Section />
        <InteractiveSuiteSection />
        <BentoGridSection />
        <SolutionsSection />
        <Hero2Section />
        <OnboardingStepsSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
        <Footer />
      </main>

      <FloatingQuickContact />
    </>
  );
}
