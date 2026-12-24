'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { TextBlurWipe } from '@/components/ui/TextBlurWipe';
import { ModuleIcon } from '@/components/ui/ModuleIcon';
import {
  ArrowRightIcon,
  CheckCircleIcon,
  PauseIcon,
  PlayIcon,
} from '@/components/ui/UIIcons';
import { useLanguage } from '@/i18n/LanguageContext';
import { SuiteSimplePreview } from './SuiteSimplePreview';
import { SpotlightCard } from '@/components/ui/SpotlightCard';

const AUTO_ROTATE_MS = 6000;

const SUITE_ICONS: Record<string, string> = {
  work: '/icons-webp/projects.webp',
  hr: '/icons-webp/hr.webp',
  docs: '/icons-webp/documents.webp',
  fleet: '/icons-webp/logistics.webp',
  meet: '/icons-webp/meetings.webp',
  crm: '/icons-webp/support.webp',
};

export function InteractiveSuiteSection() {
  const { t, language } = useLanguage();
  const isVi = language === 'vi';
  const tabs = t.suiteShowcase.tabs;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [cycleKey, setCycleKey] = useState(0);

  const safeIndex = activeIndex < tabs.length ? activeIndex : 0;
  const activeTab = tabs[safeIndex];

  const handleSelect = useCallback((index: number) => {
    setActiveIndex(index);
    setIsAutoPlaying(false);
    setCycleKey((k) => k + 1);
  }, []);

  const toggleAutoPlay = useCallback(() => {
    setIsAutoPlaying((prev) => !prev);
    setCycleKey((k) => k + 1);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying || tabs.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % tabs.length);
      setCycleKey((k) => k + 1);
    }, AUTO_ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, tabs.length]);

  return (
    <section
      id="suite"
      className="canvas-card scroll-mt-24 bg-white rounded-2xl sm:rounded-3xl border border-[#E4E7EC] overflow-hidden relative pt-14 sm:pt-20 md:pt-24 pb-14 sm:pb-20 px-4 sm:px-8 lg:px-12"
    >
      {/* Header */}
      <div className="scroll-blur-reveal text-center max-w-2xl mx-auto mb-8 sm:mb-10">
        <p className="text-[13px] font-medium text-[#667085] mb-2">
          {t.suiteShowcase.badge}
        </p>
        <TextBlurWipe
          as="h2"
          className="text-[28px] sm:text-4xl md:text-[42px] font-semibold text-[#101828] tracking-[-0.025em] leading-[1.12]"
        >
          {t.suiteShowcase.title}
        </TextBlurWipe>
        <p className="text-blur-wipe-sub mt-3 text-[14.5px] sm:text-[16px] text-[#667085] max-w-xl mx-auto leading-relaxed">
          {t.suiteShowcase.subtitle}
        </p>
      </div>

      <div className="max-w-[1200px] mx-auto">
        {/* Clean 6-Tab Row (1 line each, zero clutter) */}
        <div
          role="tablist"
          aria-label={t.suiteShowcase.title}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-6"
        >
          {tabs.map((tab, idx) => {
            const isActive = idx === safeIndex;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelect(idx)}
                className={`relative overflow-hidden inline-flex items-center justify-center gap-2 h-11 px-3 rounded-xl border text-[13.5px] font-medium cursor-pointer transition-[background-color,border-color,color,box-shadow,transform] duration-200 active:scale-[0.97] ${
                  isActive
                    ? 'bg-[#101828] border-[#101828] text-white shadow-[0_6px_16px_rgba(16,24,40,0.14)]'
                    : 'bg-[#F9FAFB] border-[#E4E7EC] text-[#475467] hover:bg-white hover:border-[#D0D5DD] hover:text-[#101828]'
                }`}
              >
                <ModuleIcon
                  name={tab.iconName}
                  className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#FF4D38]' : 'text-[#667085]'}`}
                />
                <span className="truncate">{tab.title}</span>
                {isActive && isAutoPlaying && (
                  <span
                    key={cycleKey}
                    aria-hidden="true"
                    className="suite-progress-bar absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#FF4D38]"
                    style={{ animationDuration: `${AUTO_ROTATE_MS}ms` }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Single Clean Two-Column Panel */}
        <SpotlightCard className="scroll-scale-up rounded-2xl sm:rounded-3xl bg-[#F9FAFB] border border-[#E4E7EC] p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Clear Explanation in 3 Seconds */}
            <div key={`info-${activeTab.id}`} className="suite-panel-enter lg:col-span-5 min-w-0">
              <div className="w-12 h-12 rounded-2xl bg-white border border-[#E4E7EC] flex items-center justify-center p-2.5 shadow-[0_2px_8px_rgba(16,24,40,0.05)] mb-4">
                <img
                  src={SUITE_ICONS[activeTab.id] ?? SUITE_ICONS.work}
                  alt={activeTab.title}
                  className="w-full h-full object-contain"
                />
              </div>

              <p className="text-[12.5px] font-medium text-[#FF4D38] mb-2">
                {activeTab.audience}
              </p>

              <h3 className="text-[24px] sm:text-[28px] font-semibold text-[#101828] tracking-[-0.02em] leading-[1.2] break-words">
                {activeTab.headline}
              </h3>

              <p className="mt-3 text-[15px] text-[#667085] leading-relaxed">
                {activeTab.desc}
              </p>

              <ul className="mt-5 space-y-2.5">
                {activeTab.chips.map((point, idx) => (
                  <li
                    key={point}
                    style={{ animationDelay: `${idx * 70}ms` }}
                    className="row-slide-in flex items-center gap-2.5 text-[14px] font-medium text-[#344054]"
                  >
                    <CheckCircleIcon className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex items-center gap-2.5">
                <Link
                  href={activeTab.href}
                  className="btn-shimmer group inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#FF4D38] hover:bg-[#E03E2A] text-white text-[14px] font-medium shadow-[0_4px_12px_rgba(255,77,56,0.22)] transition-[background-color,box-shadow,transform] duration-150 active:scale-[0.98]"
                >
                  <span>{t.suiteShowcase.exploreModule}</span>
                  <ArrowRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>

                <button
                  type="button"
                  onClick={toggleAutoPlay}
                  aria-label={isAutoPlaying ? t.suiteShowcase.paused : t.suiteShowcase.autoPlay}
                  title={isAutoPlaying ? t.suiteShowcase.paused : t.suiteShowcase.autoPlay}
                  className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                    isAutoPlaying
                      ? 'bg-[#FFF1F0] border-[#FF4D38]/30 text-[#FF4D38]'
                      : 'bg-white border-[#E4E7EC] text-[#475467] hover:bg-[#F2F4F7]'
                  }`}
                >
                  {isAutoPlaying ? (
                    <PauseIcon className="w-4 h-4" />
                  ) : (
                    <PlayIcon className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Right: Simple Single-Layer Live Preview */}
            <div key={`preview-${activeTab.id}`} className="suite-panel-enter lg:col-span-7 min-w-0">
              <SuiteSimplePreview tabId={activeTab.id} isVi={isVi} />
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
