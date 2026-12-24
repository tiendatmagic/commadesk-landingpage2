'use client';

import React from 'react';
import Link from 'next/link';
import { HeroGraphicNetwork } from './HeroGraphicNetwork';
import { TextBlurWipe } from '@/components/ui/TextBlurWipe';
import { useLanguage } from '@/i18n/LanguageContext';
import { ArrowRightIcon, CheckCircleIcon } from '@/components/ui/UIIcons';

const FEATURE_HREFS = [
  '/deployment',
  '/products/security-platform',
  '/products/hr-workforce',
  '/products/work-management',
  '/products/fleet-logistics',
  '/products/communication-meet',
  '/products/operations-documents',
  '/products/ai-smart-city',
  '/products/cms-portal',
  '/products/approvals-analytics',
];

export function Hero1Section() {
  const { t } = useLanguage();

  return (
    <section
      id="hero1Card"
      className="canvas-card bg-white rounded-2xl sm:rounded-3xl border border-[#E4E7EC] overflow-hidden relative pt-22 sm:pt-24 md:pt-26 pb-10 sm:pb-12 px-4 sm:px-6 md:px-8 text-center min-h-[78vh] sm:min-h-[82vh] flex flex-col justify-center"
    >
      {/* Subtle architectural hairline grid fading at edges */}
      <div
        aria-hidden="true"
        className="hero-arch-grid pointer-events-none absolute inset-0 z-0"
      />
      {/* Ultra-soft top brand aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-[340px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,77,56,0.1)_0%,rgba(255,77,56,0.02)_52%,transparent_75%)] z-0"
      />

      <div className="relative z-10 w-full flex flex-col justify-center">
        {/* Central Command Hub Network */}
        <HeroGraphicNetwork />

        {/* Typography & Actions */}
        <div className="max-w-5xl mx-auto px-1 sm:px-4 mt-4 sm:mt-6 w-full">
          <div className="hero-enter-up" style={{ animationDelay: '180ms' }}>
            <TextBlurWipe
              as="h1"
              className="text-[36px] sm:text-5xl md:text-[56px] lg:text-[64px] font-semibold text-[#101828] tracking-[-0.03em] leading-[1.06] break-words"
            >
              {[t.hero1.headlinePart1, <br key="br1" />, t.hero1.headlinePart2]}
            </TextBlurWipe>
          </div>

          <p
            className="hero-enter-up mt-4 text-[15px] sm:text-[18px] text-[#667085] font-normal leading-[1.55] max-w-[36rem] mx-auto"
            style={{ animationDelay: '280ms' }}
          >
            {t.hero1.subtitle}
          </p>

          <div
            className="hero-enter-up mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full max-w-xs sm:max-w-none mx-auto"
            style={{ animationDelay: '360ms' }}
          >
            <a
              href="#suite"
              className="btn-shimmer inline-flex items-center justify-center h-11 sm:h-12 px-6 sm:px-7 rounded-[10px] text-white font-medium text-[15px] bg-[#FF4D38] hover:bg-[#E03E2A] shadow-[0_6px_18px_rgba(255,77,56,0.28)] hover:shadow-[0_10px_24px_rgba(255,77,56,0.34)] transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 active:scale-[0.98] text-center"
            >
              {t.hero1.requestDemo}
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 h-11 sm:h-12 px-5 sm:px-6 rounded-[10px] text-[#111827] font-medium text-[15px] bg-[#ECEFF4] hover:bg-white border border-slate-900/[0.08] hover:border-slate-900/[0.16] transition-[background-color,border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(16,24,40,0.06)] active:scale-[0.98] text-center"
            >
              <span>{t.contact.directBox.ctaLabel}</span>
              <ArrowRightIcon className="w-4 h-4 text-[#6B7487] transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>

          {/* End-user Trust Strip */}
          {t.hero1.trustPoints && t.hero1.trustPoints.length > 0 && (
            <div
              className="hero-enter-up mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] text-[#4B5565]"
              style={{ animationDelay: '440ms' }}
            >
              {t.hero1.trustPoints.map((point) => (
                <span key={point} className="inline-flex items-center gap-1.5">
                  <CheckCircleIcon className="w-3.5 h-3.5 text-[#16A34A] shrink-0" />
                  <span>{point}</span>
                </span>
              ))}
            </div>
          )}

          {/* Structured Capability Index (2x5 Hairline Grid, Staggered Entrance) */}
          {t.hero1.featuresTrack && t.hero1.featuresTrack.length > 0 && (
            <div className="mt-10 pt-6 border-t border-slate-900/[0.06] grid grid-cols-2 md:grid-cols-5 gap-2 max-w-5xl mx-auto">
              {t.hero1.featuresTrack.map((item, idx) => (
                <Link
                  key={idx}
                  href={FEATURE_HREFS[idx] ?? '/#features'}
                  style={{ animationDelay: `${480 + idx * 35}ms` }}
                  className="hero-enter-up group flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-[#F9FAFB] hover:bg-white border border-[#E4E7EC] hover:border-[#FF4D38]/40 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(16,24,40,0.05)] transition-[transform,background-color,border-color,box-shadow] duration-200 text-left min-w-0"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span className="font-mono tabular-nums text-[11px] font-semibold text-[#667085] group-hover:text-[#FF4D38] transition-colors shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[12.5px] font-medium text-[#101828] truncate">
                      {item}
                    </span>
                  </span>
                  <ArrowRightIcon className="w-3 h-3 text-[#98A2B3] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[#FF4D38] transition-[opacity,transform,color] duration-200 shrink-0 hidden sm:block" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
