'use client';

import React from 'react';
import Link from 'next/link';
import { TextBlurWipe } from '@/components/ui/TextBlurWipe';
import { ModuleIcon } from '@/components/ui/ModuleIcon';
import { ArrowRightIcon, CheckCircleIcon } from '@/components/ui/UIIcons';
import { useLanguage } from '@/i18n/LanguageContext';

const STAGGER_CLASSES = ['delay-75', 'delay-150', 'delay-200', 'delay-250'];

const SOLUTION_TONES: Record<string, { iconBg: string; iconText: string; hoverBorder: string }> = {
  enterprise: { iconBg: 'bg-[#ECF3FF]', iconText: 'text-[#465FFF]', hoverBorder: 'group-hover:border-[#465FFF]/30' },
  retail: { iconBg: 'bg-[#FEF3F2]', iconText: 'text-[#FF4D38]', hoverBorder: 'group-hover:border-[#FF4D38]/30' },
  logistics: { iconBg: 'bg-emerald-50', iconText: 'text-emerald-600', hoverBorder: 'group-hover:border-emerald-300' },
  public: { iconBg: 'bg-amber-50', iconText: 'text-amber-600', hoverBorder: 'group-hover:border-amber-300' },
};

export function SolutionsSection() {
  const { t } = useLanguage();

  return (
    <section
      id="solutions"
      className="canvas-card scroll-mt-24 bg-white rounded-2xl sm:rounded-3xl border border-[#E4E7EC] overflow-hidden relative pt-14 sm:pt-20 md:pt-24 pb-14 sm:pb-20 px-4 sm:px-8 lg:px-12"
    >
      {/* Header */}
      <div className="scroll-blur-reveal text-center max-w-2xl mx-auto mb-10 sm:mb-14">
        <p className="text-[13px] font-medium text-[#667085] mb-2">
          {t.solutions.badge}
        </p>
        <TextBlurWipe
          as="h2"
          className="text-[28px] sm:text-4xl md:text-[42px] font-semibold text-[#101828] tracking-[-0.025em] leading-[1.12]"
        >
          {t.solutions.title}
        </TextBlurWipe>
        <p className="text-blur-wipe-sub mt-3 text-[14.5px] sm:text-[16px] text-[#667085] max-w-xl mx-auto leading-relaxed">
          {t.solutions.subtitle}
        </p>
      </div>

      {/* 2x2 Solutions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-[1360px] mx-auto">
        {t.solutions.items.map((item, idx) => {
          const tone = SOLUTION_TONES[item.id] ?? SOLUTION_TONES.enterprise;
          return (
            <article
              key={item.id}
              className={`scroll-fade-up ${STAGGER_CLASSES[idx] ?? ''} elevate-card group bg-white rounded-2xl p-6 sm:p-7 border border-[#E4E7EC] shadow-[0_1px_3px_rgba(16,24,40,0.03)] flex flex-col justify-between min-w-0`}
            >
              <div>
                <div className="flex items-start gap-4 mb-5">
                  <div
                    className={`w-12 h-12 rounded-2xl ${tone.iconBg} ${tone.iconText} border border-black/[0.04] ${tone.hoverBorder} group-hover:scale-105 group-hover:-translate-y-0.5 flex items-center justify-center shrink-0 transition-[transform,border-color] duration-200`}
                  >
                    <ModuleIcon name={item.iconName} className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[18px] sm:text-[20px] font-semibold text-[#101828] tracking-[-0.015em] leading-snug break-words">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] text-[#667085] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <ul className="mt-4 pt-5 border-t border-[#EAECF0] space-y-2.5">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-[13.5px] sm:text-[14px] text-[#344054] leading-relaxed">
                      <CheckCircleIcon className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-[#EAECF0] flex flex-wrap gap-2">
                {item.moduleLinks.map((mod) => (
                  <Link
                    key={mod.href}
                    href={mod.href}
                    className="group/mod inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F9FAFB] hover:bg-[#101828] border border-[#E4E7EC] hover:border-[#101828] text-[12.5px] font-medium text-[#344054] hover:text-white transition-colors duration-150"
                  >
                    <span>{mod.label}</span>
                    <ArrowRightIcon className="w-3.5 h-3.5 opacity-60 transition-transform duration-150 group-hover/mod:translate-x-0.5" />
                  </Link>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
