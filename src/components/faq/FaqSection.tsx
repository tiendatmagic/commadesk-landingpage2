'use client';

import React, { useState } from 'react';
import { TextBlurWipe } from '@/components/ui/TextBlurWipe';
import { ArrowRightIcon, ChevronDownIcon } from '@/components/ui/UIIcons';
import { useLanguage } from '@/i18n/LanguageContext';

export function FaqSection() {
  const { t, language } = useLanguage();
  const isVi = language === 'vi';
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      className="canvas-card scroll-mt-24 bg-white rounded-2xl sm:rounded-3xl border border-[#E4E7EC] overflow-hidden relative pt-14 sm:pt-20 md:pt-24 pb-14 sm:pb-20 px-4 sm:px-8 lg:px-12"
    >
      <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Column: Sticky Editorial Title */}
        <div className="scroll-blur-reveal lg:col-span-4 lg:sticky lg:top-28">
          <p className="text-[13px] font-medium text-[#FF4D38] mb-2">
            {t.faq.badge}
          </p>
          <TextBlurWipe
            as="h2"
            className="text-[28px] sm:text-4xl font-semibold text-[#111827] tracking-[-0.025em] leading-[1.12]"
          >
            {t.faq.title}
          </TextBlurWipe>
          <p className="text-blur-wipe-sub mt-3 text-[15px] text-[#4B5565] leading-relaxed">
            {t.faq.subtitle}
          </p>

          <a
            href="#contact"
            className="group mt-6 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#FF4D38] hover:text-[#E03E2A] transition-colors"
          >
            <span>{isVi ? 'Còn câu hỏi khác? Liên hệ AQPTech' : 'More questions? Talk to AQPTech'}</span>
            <ArrowRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>

        {/* Right Column: Clean Hairline Accordion List */}
        <div className="lg:col-span-8 border-t border-[#E4E7EC]">
          {t.faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                style={{ transitionDelay: `${Math.min(idx * 50, 260)}ms` }}
                className={`scroll-fade-up border-b border-[#E4E7EC] border-l-2 pl-3 sm:pl-4 -ml-3 sm:-ml-4 transition-colors duration-200 ${
                  isOpen ? 'border-l-[#FF4D38]' : 'border-l-transparent'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(idx)}
                  className="w-full flex items-center justify-between gap-6 py-5 sm:py-6 text-left cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D38]/30 rounded-lg"
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span
                      className={`font-mono tabular-nums text-[12px] font-medium shrink-0 transition-colors ${
                        isOpen ? 'text-[#FF4D38]' : 'text-[#98A2B3]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[16px] sm:text-[17px] font-semibold text-[#111827] group-hover:text-[#FF4D38] transition-colors leading-snug">
                      {item.q}
                    </span>
                  </div>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-[background-color,color,transform] duration-200 ${
                      isOpen
                        ? 'bg-[#FF4D38] text-white rotate-180'
                        : 'bg-[#F9FAFB] text-[#4B5565] group-hover:bg-[#FFF5F3] group-hover:text-[#FF4D38]'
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
                      className={`pl-8 sm:pl-9 pr-4 pb-6 text-[14.5px] sm:text-[15px] text-[#4B5565] leading-relaxed max-w-2xl transition-opacity duration-200 ${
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
      </div>
    </section>
  );
}
