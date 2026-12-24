'use client';

import React from 'react';
import Link from 'next/link';
import { TextBlurWipe } from '@/components/ui/TextBlurWipe';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { useLanguage } from '@/i18n/LanguageContext';
import { ArrowBackIcon, ArrowDownIcon, ArrowLeftIcon } from '@/components/ui/UIIcons';

interface SubpageHeroProps {
  categoryBadge: string;
  title: string | string[];
  subtitle: string;
  visualPreview: React.ReactNode;
  tags?: string[];
}

export function SubpageHero({
  categoryBadge,
  title,
  subtitle,
  visualPreview,
  tags = [],
}: SubpageHeroProps) {
  const { t, language } = useLanguage();

  return (
    <section className="canvas-card bg-white rounded-2xl sm:rounded-3xl border border-[#E4E7EC] overflow-hidden relative pt-24 sm:pt-28 pb-12 sm:pb-16 px-4 sm:px-8 lg:px-12">
      {/* Subtle architectural grid & soft brand aura behind preview */}
      <div
        aria-hidden="true"
        className="hero-arch-grid pointer-events-none absolute inset-0 z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-6%] w-[520px] h-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,77,56,0.09)_0%,rgba(255,77,56,0.02)_52%,transparent_75%)] z-0"
      />

      <div className="max-w-[1360px] mx-auto relative z-10">
        {/* Top Bar */}
        <div
          className="hero-enter-up flex flex-wrap items-center justify-between gap-3 mb-8 sm:mb-10"
          style={{ animationDelay: '0ms' }}
        >
          <Link
            href="/"
            className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-[#4B5565] hover:text-[#111827] transition-colors px-3 h-8 rounded-lg bg-[#F9FAFB] hover:bg-white border border-[#E4E7EC] shadow-[0_1px_2px_rgba(16,24,40,0.03)]"
          >
            <ArrowBackIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span>{t.subpages.backHome}</span>
          </Link>

          <span className="text-[13px] font-medium text-[#6B7280]">
            {categoryBadge}
          </span>
        </div>

        {/* Clean Split 2-Column Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Narrative & Actions */}
          <div className="lg:col-span-5 text-left min-w-0">
            <div className="hero-enter-up" style={{ animationDelay: '80ms' }}>
              <TextBlurWipe
                as="h1"
                className="text-[32px] sm:text-4xl xl:text-[48px] font-semibold text-[#111827] tracking-[-0.03em] leading-[1.08] break-words"
              >
                {Array.isArray(title) ? title : [title]}
              </TextBlurWipe>
            </div>

            <p
              className="hero-enter-up mt-4 text-[15px] sm:text-[16.5px] text-[#4B5565] font-normal leading-relaxed max-w-xl"
              style={{ animationDelay: '180ms' }}
            >
              {subtitle}
            </p>

            {/* Minimal Feature Tags */}
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-6">
                {tags.map((tag, idx) => (
                  <span
                    key={tag}
                    style={{ animationDelay: `${240 + idx * 45}ms` }}
                    className="chip-pop-in text-[12px] font-medium px-2.5 py-1 rounded-md bg-white text-[#4B5565] border border-[#E4E7EC] hover:border-[#FF4D38]/35 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Action Buttons (Unified Brand Orange) */}
            <div
              className="hero-enter-up flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 mt-7"
              style={{ animationDelay: '320ms' }}
            >
              <a
                href="#capabilities"
                className="btn-shimmer group inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#FF4D38] hover:bg-[#E03E2A] text-white font-medium text-[14px] shadow-[0_6px_16px_rgba(255,77,56,0.24)] hover:shadow-[0_10px_22px_rgba(255,77,56,0.3)] transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <span>{language === 'vi' ? 'Xem tính năng chi tiết' : 'Explore capabilities'}</span>
                <ArrowDownIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              </a>
              <Link
                href="/#suite"
                className="group inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl text-[#344054] font-medium text-[14px] bg-[#F9FAFB] hover:bg-white border border-[#E4E7EC] hover:border-[#D0D5DD] transition-[background-color,border-color,transform] duration-150 hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <ArrowLeftIcon className="w-4 h-4 text-[#6B7280] transition-transform duration-200 group-hover:-translate-x-0.5" />
                <span>{language === 'vi' ? 'Tất cả phân hệ' : 'All modules'}</span>
              </Link>
            </div>
          </div>

          {/* Right: Interactive Spotlight Product Preview Window */}
          <div className="hero-enter-up lg:col-span-7 min-w-0" style={{ animationDelay: '200ms' }}>
            <SpotlightCard className="rounded-2xl bg-[#F9FAFB] border border-[#E4E7EC] shadow-[0_14px_38px_rgba(16,24,40,0.06)] p-2.5 sm:p-3.5 overflow-hidden">
              <div className="bg-white rounded-xl p-2 sm:p-3 border border-[#E4E7EC] overflow-x-auto">
                {visualPreview}
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
