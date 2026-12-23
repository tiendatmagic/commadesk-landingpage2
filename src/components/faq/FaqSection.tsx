'use client';

import React, { useState } from 'react';
import { TextBlurWipe } from '@/components/ui/TextBlurWipe';
import { ChevronDownIcon } from '@/components/ui/UIIcons';
import { useLanguage } from '@/i18n/LanguageContext';

export function FaqSection() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      className="canvas-card scroll-mt-24 bg-white rounded-2xl sm:rounded-3xl border border-[#E4E7EC] overflow-hidden relative pt-14 sm:pt-20 md:pt-24 pb-14 sm:pb-20 px-4 sm:px-8 lg:px-12"
    >
      {/* Header */}
      <div className="scroll-blur-reveal text-center max-w-2xl mx-auto mb-10 sm:mb-12">
        <p className="text-[13px] font-medium text-[#667085] mb-2">
          {t.faq.badge}
        </p>
        <TextBlurWipe
          as="h2"
          className="text-[28px] sm:text-4xl md:text-[42px] font-semibold text-[#101828] tracking-[-0.025em] leading-[1.12]"
        >
          {t.faq.title}
        </TextBlurWipe>
        <p className="text-blur-wipe-sub mt-3 text-[14.5px] sm:text-[16px] text-[#667085] max-w-xl mx-auto leading-relaxed">
          {t.faq.subtitle}
        </p>
      </div>

      {/* Accordion List */}
      <div className="max-w-4xl mx-auto space-y-3">
        {t.faq.items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.q}
              style={{ transitionDelay: `${Math.min(idx * 55, 280)}ms` }}
              className={`scroll-fade-up rounded-2xl border transition-[background-color,border-color,box-shadow] duration-200 ${
                isOpen
                  ? 'bg-[#F9FAFB] border-[#D0D5DD] shadow-[0_4px_14px_rgba(16,24,40,0.05)]'
                  : 'bg-white border-[#E4E7EC] hover:border-[#D0D5DD]'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleItem(idx)}
                className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D38]/30"
              >
                <span className="text-[15px] sm:text-[16px] font-semibold text-[#101828] leading-snug">
                  {item.q}
                </span>
                <span
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-[background-color,color,transform] duration-200 ${
                    isOpen
                      ? 'bg-[#FF4D38] text-white rotate-180'
                      : 'bg-[#F2F4F7] text-[#475467]'
                  }`}
                >
                  <ChevronDownIcon className="w-4 h-4" />
                </span>
              </button>

              <div
                className="faq-accordion-content"
                data-open={isOpen ? 'true' : 'false'}
              >
                <div className="faq-accordion-inner">
                  <p
                    className={`px-5 sm:px-6 pb-5 text-[14px] sm:text-[15px] text-[#475467] leading-relaxed transition-opacity duration-200 ${
                      isOpen ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    {item.a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
