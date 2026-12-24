'use client';

import React, { useEffect, useState } from 'react';
import { TextBlurWipe } from '@/components/ui/TextBlurWipe';
import { ArrowRightIcon, CheckIcon } from '@/components/ui/UIIcons';
import { useLanguage } from '@/i18n/LanguageContext';

const STAGGER_CLASSES = ['delay-75', 'delay-150', 'delay-200', 'delay-250'];
const STEP_ICONS = [
  '/icons-webp/target.webp',
  '/icons-webp/setup.webp',
  '/icons-webp/devices.webp',
  '/icons-webp/launch.webp',
];

export function OnboardingStepsSection() {
  const { t } = useLanguage();
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % t.onboarding.steps.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [isPaused, t.onboarding.steps.length]);

  return (
    <section
      id="how-it-works"
      className="canvas-card scroll-mt-24 bg-[#F9FAFB] rounded-2xl sm:rounded-3xl border border-[#E4E7EC] overflow-hidden relative pt-14 sm:pt-20 md:pt-24 pb-14 sm:pb-20 px-4 sm:px-8 lg:px-12"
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
      <div
        className="max-w-[1360px] mx-auto relative"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Animated horizontal connector line on desktop following activeStep */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-[2.5px] bg-[#EAECF0] rounded-full overflow-hidden"
        >
          <div
            className="h-full w-full bg-[#FF4D38] origin-left transition-transform duration-500 ease-out"
            style={{
              transform: `scaleX(${((activeStep + 1) / Math.max(t.onboarding.steps.length, 1)).toFixed(3)})`,
            }}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 relative z-10">
          {t.onboarding.steps.map((step, idx) => {
            const isHighlighted = idx === activeStep;
            return (
              <div
                key={step.number}
                className={`scroll-fade-up ${STAGGER_CLASSES[idx] ?? ''} h-full`}
              >
                <article
                  onMouseEnter={() => setActiveStep(idx)}
                  onClick={() => setActiveStep(idx)}
                  className={`group elevate-card h-full bg-white rounded-2xl p-5 sm:p-6 border flex flex-col justify-between min-w-0 cursor-pointer transition-[border-color,box-shadow,transform] duration-300 ${
                    isHighlighted
                      ? 'border-[#FF4D38]/50 shadow-[0_12px_28px_rgba(255,77,56,0.09)] -translate-y-1'
                      : 'border-[#E4E7EC] shadow-[0_1px_3px_rgba(16,24,40,0.03)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-[#F9FAFB] border border-[#E4E7EC] flex items-center justify-center p-2 transition-transform duration-300 group-hover:scale-105">
                        <img
                          src={STEP_ICONS[idx] ?? STEP_ICONS[0]}
                          alt={step.title}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span
                        className={`inline-flex items-center justify-center px-2.5 py-1 rounded-lg border font-mono tabular-nums text-[12px] font-semibold transition-colors duration-300 ${
                          isHighlighted
                            ? 'bg-[#FF4D38] border-[#FF4D38] text-white'
                            : 'bg-[#F9FAFB] border-[#E4E7EC] text-[#6B7280]'
                        }`}
                      >
                        {step.number}
                      </span>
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
              </div>
            );
          })}
        </div>

        {/* Bottom Rollout CTA */}
        <div className="mt-9 sm:mt-11 flex justify-center">
          <a
            href="#contact"
            className="btn-shimmer group inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#FF4D38] hover:bg-[#E03E2A] text-white text-[14px] font-medium shadow-[0_6px_16px_rgba(255,77,56,0.25)] hover:shadow-[0_10px_22px_rgba(255,77,56,0.32)] transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
          >
            <span>{t.onboarding.ctaLabel}</span>
            <ArrowRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
