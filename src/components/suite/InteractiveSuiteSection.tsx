'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { TextBlurWipe } from '@/components/ui/TextBlurWipe';
import { ModuleIcon } from '@/components/ui/ModuleIcon';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  PauseIcon,
  PlayIcon,
} from '@/components/ui/UIIcons';
import { useLanguage } from '@/i18n/LanguageContext';
import { InteractiveKanbanFlow } from '@/components/showcase/InteractiveKanbanFlow';
import { InteractiveOrgOrbit } from '@/components/showcase/InteractiveOrgOrbit';
import { InteractiveDigitalSignature } from '@/components/showcase/InteractiveDigitalSignature';
import { InteractiveFleetLogistics } from '@/components/showcase/InteractiveFleetLogistics';
import { InteractiveMeetCollab } from '@/components/showcase/InteractiveMeetCollab';
import { InteractiveCRMPipeline } from '@/components/showcase/InteractiveCRMPipeline';
import { InteractiveVisionRadar } from '@/components/showcase/InteractiveVisionRadar';

const AUTO_ROTATE_MS = 7000;

const TAB_TONES: Record<string, { softBg: string; softText: string; activeBg: string; dot: string }> = {
  work: { softBg: 'bg-[#ECF3FF]', softText: 'text-[#465FFF]', activeBg: 'bg-[#465FFF]', dot: 'bg-[#465FFF]' },
  hr: { softBg: 'bg-emerald-50', softText: 'text-emerald-600', activeBg: 'bg-emerald-600', dot: 'bg-emerald-500' },
  docs: { softBg: 'bg-amber-50', softText: 'text-amber-600', activeBg: 'bg-amber-500', dot: 'bg-amber-500' },
  fleet: { softBg: 'bg-sky-50', softText: 'text-sky-600', activeBg: 'bg-sky-600', dot: 'bg-sky-500' },
  meet: { softBg: 'bg-violet-50', softText: 'text-violet-600', activeBg: 'bg-violet-600', dot: 'bg-violet-500' },
  crm: { softBg: 'bg-rose-50', softText: 'text-rose-600', activeBg: 'bg-rose-500', dot: 'bg-rose-500' },
  vision: { softBg: 'bg-teal-50', softText: 'text-teal-600', activeBg: 'bg-teal-600', dot: 'bg-teal-500' },
};

function renderShowcase(tabId: string, isVi: boolean) {
  switch (tabId) {
    case 'work':
      return <InteractiveKanbanFlow isVi={isVi} />;
    case 'hr':
      return <InteractiveOrgOrbit isVi={isVi} />;
    case 'docs':
      return <InteractiveDigitalSignature isVi={isVi} />;
    case 'fleet':
      return <InteractiveFleetLogistics isVi={isVi} />;
    case 'meet':
      return <InteractiveMeetCollab isVi={isVi} />;
    case 'crm':
      return <InteractiveCRMPipeline isVi={isVi} />;
    case 'vision':
      return <InteractiveVisionRadar isVi={isVi} />;
    default:
      return <InteractiveKanbanFlow isVi={isVi} />;
  }
}

export function InteractiveSuiteSection() {
  const { t, language } = useLanguage();
  const isVi = language === 'vi';
  const tabs = t.suiteShowcase.tabs;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [cycleKey, setCycleKey] = useState(0);

  const safeIndex = activeIndex < tabs.length ? activeIndex : 0;
  const activeTab = tabs[safeIndex];
  const activeTone = TAB_TONES[activeTab.id] ?? TAB_TONES.work;

  const handleSelect = useCallback((index: number) => {
    setActiveIndex(index);
    setIsAutoPlaying(false);
    setCycleKey((k) => k + 1);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + tabs.length) % tabs.length);
    setIsAutoPlaying(false);
    setCycleKey((k) => k + 1);
  }, [tabs.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % tabs.length);
    setIsAutoPlaying(false);
    setCycleKey((k) => k + 1);
  }, [tabs.length]);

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
      {/* Section Header */}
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

      <div className="max-w-[1360px] mx-auto">
        {/* Symmetric 6-Column Tab Grid */}
        <div
          role="tablist"
          aria-label={t.suiteShowcase.title}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-6 sm:mb-8"
        >
          {tabs.map((tab, idx) => {
            const isActive = idx === safeIndex;
            const tone = TAB_TONES[tab.id] ?? TAB_TONES.work;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelect(idx)}
                className={`relative overflow-hidden inline-flex items-center gap-2.5 px-3 py-2.5 rounded-2xl border text-left cursor-pointer min-w-0 transition-[background-color,border-color,box-shadow,transform] duration-200 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D38]/30 ${
                  isActive
                    ? 'bg-white border-[#FF4D38] shadow-[0_6px_18px_rgba(255,77,56,0.1)]'
                    : 'bg-[#F9FAFB] border-[#E4E7EC] hover:bg-white hover:border-[#D0D5DD]'
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#FF4D38] text-white'
                      : `${tone.softBg} ${tone.softText}`
                  }`}
                >
                  <ModuleIcon name={tab.iconName} className="w-4 h-4" />
                </span>
                <span className="flex flex-col leading-tight min-w-0">
                  <span className="text-[10.5px] font-medium text-[#667085] truncate">
                    {tab.dept}
                  </span>
                  <span
                    className={`text-[12.5px] font-semibold truncate ${
                      isActive ? 'text-[#101828]' : 'text-[#344054]'
                    }`}
                  >
                    {tab.title}
                  </span>
                </span>
                {isActive && isAutoPlaying && (
                  <span
                    key={cycleKey}
                    aria-hidden="true"
                    className="suite-progress-bar absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#FF4D38]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Module Content Stage (TailAdmin Frame) */}
        <div className="scroll-scale-up rounded-2xl sm:rounded-3xl bg-[#F9FAFB] border border-[#E4E7EC] overflow-hidden">
          {/* Top Bar: Breadcrumb + Playback Controls (prevents messy wrapping below) */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 py-3.5 bg-white border-b border-[#EAECF0]">
            <div className="inline-flex items-center gap-2 text-[12.5px] font-medium text-[#667085]">
              <span className="w-2 h-2 rounded-full bg-[#FF4D38]" />
              <span>{activeTab.dept}</span>
              <span className="text-[#D0D5DD]">/</span>
              <span className="text-[#101828] font-semibold">{activeTab.title}</span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <span className="font-mono tabular-nums text-[12px] font-semibold text-[#475467] bg-[#F2F4F7] px-2.5 py-1 rounded-lg mr-1">
                {String(safeIndex + 1).padStart(2, '0')} / {String(tabs.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={handlePrev}
                aria-label={t.suiteShowcase.prevLabel}
                className="w-8 h-8 rounded-lg bg-white hover:bg-[#F2F4F7] border border-[#E4E7EC] text-[#344054] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeftIcon className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={toggleAutoPlay}
                aria-label={isAutoPlaying ? t.suiteShowcase.paused : t.suiteShowcase.autoPlay}
                title={isAutoPlaying ? t.suiteShowcase.paused : t.suiteShowcase.autoPlay}
                className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                  isAutoPlaying
                    ? 'bg-[#FFF1F0] border-[#FF4D38]/30 text-[#FF4D38]'
                    : 'bg-white hover:bg-[#F2F4F7] border-[#E4E7EC] text-[#344054]'
                }`}
              >
                {isAutoPlaying ? (
                  <PauseIcon className="w-3.5 h-3.5" />
                ) : (
                  <PlayIcon className="w-3.5 h-3.5" />
                )}
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={t.suiteShowcase.nextLabel}
                className="w-8 h-8 rounded-lg bg-white hover:bg-[#F2F4F7] border border-[#E4E7EC] text-[#344054] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRightIcon className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Main 2-Column Content */}
          <div className="p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left Details Column */}
            <div
              key={`info-${activeTab.id}`}
              className="suite-panel-enter lg:col-span-5 flex flex-col justify-between min-w-0"
            >
              <div>
                <h3 className="text-[24px] sm:text-[28px] font-semibold text-[#101828] tracking-[-0.02em] leading-[1.2] break-words">
                  {activeTab.headline}
                </h3>

                <p className="mt-3 text-[15px] text-[#667085] leading-relaxed">
                  {activeTab.desc}
                </p>

                {/* Feature Checklist Grid */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeTab.chips.map((chip, idx) => (
                    <div
                      key={chip}
                      style={{ animationDelay: `${idx * 55}ms` }}
                      className="chip-pop-in flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white border border-[#E4E7EC] shadow-[0_1px_2px_rgba(16,24,40,0.03)] text-[13px] font-medium text-[#344054]"
                    >
                      <CheckCircleIcon className="w-4 h-4 shrink-0 text-[#FF4D38]" />
                      <span className="truncate">{chip}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Clean Single-Row Actions */}
              <div className="mt-7 pt-6 border-t border-[#EAECF0] flex flex-wrap items-center gap-3">
                <Link
                  href={activeTab.href}
                  className="group inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#FF4D38] hover:bg-[#E03E2A] text-white text-[14px] font-medium shadow-[0_4px_12px_rgba(255,77,56,0.25)] transition-[background-color,box-shadow,transform] duration-150 active:scale-[0.98]"
                >
                  <span>{t.suiteShowcase.exploreModule}</span>
                  <ArrowRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center h-11 px-5 rounded-xl bg-white hover:bg-[#F2F4F7] border border-[#D0D5DD] text-[#344054] text-[14px] font-medium shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-colors duration-150"
                >
                  {t.suiteShowcase.consultAction}
                </a>
              </div>
            </div>

            {/* Right Interactive Preview Column */}
            <div className="lg:col-span-7 min-w-0">
              <div
                key={`preview-${activeTab.id}`}
                className="suite-panel-enter overflow-x-auto"
              >
                {renderShowcase(activeTab.id, isVi)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
