'use client';

import React from 'react';
import { TextBlurWipe } from '@/components/ui/TextBlurWipe';
import { ArrowRightIcon, CheckIcon } from '@/components/ui/UIIcons';
import { useLanguage } from '@/i18n/LanguageContext';

const STAGGER_CLASSES = ['delay-75', 'delay-150', 'delay-200', 'delay-250'];

export function OnboardingStepsSection() {
  const { t } = useLanguage();

  return (
    <section
      id="how-it-works"
      className="canvas-card scroll-mt-24 bg-white rounded-2xl sm:rounded-3xl border border-[#E4E7EC] overflow-hidden relative pt-14 sm:pt-20 md:pt-24 pb-14 sm:pb-20 px-4 sm:px-8 lg:px-12"
    >
      {/* Header */}
      <div className="scroll-blur-reveal text-center max-w-2xl mx-auto mb-10 sm:mb-14">
        <p className="text-[13px] font-medium text-[#667085] mb-2">
          {t.onboarding.badge}
        </p>
        <TextBlurWipe
          as="h2"
          className="text-[28px] sm:text-4xl md:text-[42px] font-semibold text-[#101828] tracking-[-0.025em] leading-[1.12]"
        >
          {t.onboarding.title}
        </TextBlurWipe>
        <p className="text-blur-wipe-sub mt-3 text-[14.5px] sm:text-[16px] text-[#667085] max-w-xl mx-auto leading-relaxed">
          {t.onboarding.subtitle}
        </p>
      </div>

      {/* 4-Step Grid */}
      <div className="scroll-fade-up max-w-[1360px] mx-auto relative">
        {/* Animated horizontal connector line on desktop */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-[2px] bg-[#EAECF0] rounded-full overflow-hidden"
        >
          <div className="onboarding-connector-fill h-full w-full bg-[#FF4D38]/35" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 relative z-10">
          {t.onboarding.steps.map((step, idx) => (
            <article
              key={step.number}
              className={`scroll-fade-up ${STAGGER_CLASSES[idx] ?? ''} group elevate-card bg-white rounded-2xl p-5 sm:p-6 border border-[#E4E7EC] shadow-[0_1px_3px_rgba(16,24,40,0.03)] flex flex-col justify-between min-w-0`}
            >
              <div>
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#F9FAFB] group-hover:bg-[#FF4D38] border border-[#E4E7EC] group-hover:border-[#FF4D38] font-mono tabular-nums text-[13.5px] font-semibold text-[#FF4D38] group-hover:text-white shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-[background-color,border-color,color,transform] duration-200 group-hover:scale-105 mb-4">
                  {step.number}
                </div>

                <h3 className="text-[17px] sm:text-[18px] font-semibold text-[#101828] tracking-[-0.01em] leading-snug">
                  {step.title}
                </h3>

                <p className="mt-2 text-[13.5px] sm:text-[14px] text-[#667085] leading-relaxed">
                  {step.desc}
                </p>
              </div>

              <ul className="mt-5 pt-4 border-t border-[#EAECF0] space-y-2">
                {step.points.map((point) => (
                  <li key={point} className="flex items-center gap-2 text-[13px] font-medium text-[#344054]">
                    <span className="w-4 h-4 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                      <CheckIcon className="w-2.5 h-2.5" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Bottom Rollout CTA */}
        <div className="mt-9 sm:mt-11 flex justify-center">
          <a
            href="#contact"
            className="group inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#FF4D38] hover:bg-[#E03E2A] text-white text-[14px] font-medium shadow-[0_4px_12px_rgba(255,77,56,0.22)] transition-[background-color,box-shadow,transform] duration-150 active:scale-[0.98]"
          >
            <span>{t.onboarding.ctaLabel}</span>
            <ArrowRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
