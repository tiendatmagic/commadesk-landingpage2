'use client';

import React from 'react';
import { HeroDualOrbit } from './HeroDualOrbit';
import { TextBlurWipe } from '@/components/ui/TextBlurWipe';
import { useLanguage } from '@/i18n/LanguageContext';

export function Hero2Section() {
  const { t, language } = useLanguage();

  return (
    <section
      id="hero2Card"
      className="canvas-card scroll-mt-24 bg-white rounded-2xl sm:rounded-3xl border border-[#E4E7EC] overflow-hidden relative min-h-[420px] md:min-h-[480px] lg:min-h-[680px] xl:min-h-[760px] flex items-center justify-center px-4 sm:px-8 py-14 md:py-16 lg:py-0 text-center"
    >
      {/* 8 Orbiting Avatars Dual Wheel */}
      <HeroDualOrbit />

      {/* Subtle Brand Ambient Glow Behind Center Copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] sm:w-[540px] sm:h-[540px] rounded-full bg-[radial-gradient(circle,rgba(255,77,56,0.08)_0%,rgba(255,77,56,0.02)_46%,transparent_72%)]"
      />

      {/* Subtle Counter-Rotating Dashed Rings Behind Center Copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] sm:w-[440px] sm:h-[440px] lg:w-[540px] lg:h-[540px] rounded-full border border-dashed border-[#FF4D38]/20 animate-orbit-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[240px] sm:w-[340px] sm:h-[340px] lg:w-[420px] lg:h-[420px] rounded-full border border-dashed border-slate-200/75 animate-orbit-reverse-slow"
      />

      {/* Center Content */}
      <div className="relative z-20 max-w-[440px] xl:max-w-[540px] mx-auto px-2 sm:px-4">
        <p className="text-[13px] font-medium text-[#667085] mb-2">
          {t.hero2.badge}
        </p>

        <div className="scroll-blur-reveal">
          <TextBlurWipe
            as="h2"
            className="text-[32px] sm:text-4xl lg:text-[44px] xl:text-[52px] font-semibold text-[#101828] tracking-[-0.025em] leading-[1.08] break-words"
          >
            {language === 'vi'
              ? ['Một không gian', <br key="br2" />, 'cho toàn đội ngũ']
              : ['One workspace', <br key="br2" />, 'for your team']}
          </TextBlurWipe>

          <p className="text-blur-wipe-sub mt-4 text-[14.5px] sm:text-[16px] text-[#667085] font-normal leading-relaxed max-w-md mx-auto">
            {t.hero2.subtitle}
          </p>

          <div className="mt-7 flex justify-center w-full max-w-xs sm:max-w-none mx-auto">
            <a
              href="#suite"
              className="btn-shimmer inline-flex items-center justify-center w-full sm:w-auto h-11 px-6 rounded-xl text-white font-medium text-[14px] bg-[#FF4D38] hover:bg-[#E03E2A] shadow-[0_6px_16px_rgba(255,77,56,0.26)] hover:shadow-[0_10px_22px_rgba(255,77,56,0.32)] transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 active:scale-[0.98] text-center"
            >
              {language === 'vi' ? 'Khám phá Không gian làm việc' : 'Explore workspace'}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
