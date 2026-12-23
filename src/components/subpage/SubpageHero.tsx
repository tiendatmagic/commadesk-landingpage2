'use client';

import React from 'react';
import Link from 'next/link';
import { TextBlurWipe } from '@/components/ui/TextBlurWipe';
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
      <div className="max-w-[1360px] mx-auto">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8 sm:mb-10">
          <Link
            href="/"
            className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-[#4B5565] hover:text-[#111827] transition-colors px-3 h-8 rounded-lg bg-[#F9FAFB] hover:bg-[#F2F4F7] border border-[#E4E7EC]"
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
          <div className="subpage-hero-enter lg:col-span-5 text-left min-w-0">
            <TextBlurWipe
              as="h1"
              className="text-[32px] sm:text-4xl xl:text-[48px] font-semibold text-[#111827] tracking-[-0.03em] leading-[1.08] break-words"
            >
              {Array.isArray(title) ? title : [title]}
            </TextBlurWipe>

            <p className="mt-4 text-[15px] sm:text-[16.5px] text-[#4B5565] font-normal leading-relaxed max-w-xl">
              {subtitle}
            </p>

            {/* Minimal Feature Tags */}
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-6">
                {tags.map((tag, idx) => (
                  <span
                    key={tag}
                    style={{ animationDelay: `${idx * 45}ms` }}
                    className="chip-pop-in text-[12px] font-medium px-2.5 py-1 rounded-md bg-[#F9FAFB] text-[#4B5565] border border-[#E4E7EC]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Action Buttons (Unified Brand Orange) */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 mt-7">
              <a
                href="#capabilities"
                className="group inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#FF4D38] hover:bg-[#E03E2A] text-white font-medium text-[14px] transition-[background-color,transform] duration-150 active:scale-[0.98]"
              >
                <span>{language === 'vi' ? 'Xem tính năng chi tiết' : 'Explore capabilities'}</span>
                <ArrowDownIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              </a>
              <Link
                href="/#suite"
                className="group inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl text-[#344054] font-medium text-[14px] bg-[#F9FAFB] hover:bg-[#F2F4F7] border border-[#E4E7EC] transition-colors duration-150 active:scale-[0.98]"
              >
                <ArrowLeftIcon className="w-4 h-4 text-[#6B7280] transition-transform duration-200 group-hover:-translate-x-0.5" />
                <span>{language === 'vi' ? 'Tất cả phân hệ' : 'All modules'}</span>
              </Link>
            </div>
          </div>

          {/* Right: Clean Neutral Product Preview Window */}
          <div className="scroll-scale-up lg:col-span-7 min-w-0">
            <div className="rounded-2xl bg-[#F9FAFB] border border-[#E4E7EC] p-2.5 sm:p-3.5 overflow-hidden">
              <div className="bg-white rounded-xl p-2 sm:p-3 border border-[#E4E7EC] overflow-x-auto">
                {visualPreview}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
