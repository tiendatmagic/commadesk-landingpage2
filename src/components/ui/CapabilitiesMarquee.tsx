'use client';

import React from 'react';
import { useLanguage } from '@/i18n/LanguageContext';

export function CapabilitiesMarquee() {
  const { t } = useLanguage();
  const items = t.hero1.featuresTrack;
  const doubled = [...items, ...items];

  return (
    <div
      aria-label={t.hero1.badge}
      className="marquee-wrapper relative overflow-hidden rounded-2xl bg-white border border-[#E4E7EC] py-3.5 sm:py-4"
    >
      {/* Soft side fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-white to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-white to-transparent z-10"
      />

      <div className="marquee-track items-center gap-6 sm:gap-10">
        {doubled.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="group inline-flex items-center gap-6 sm:gap-10 shrink-0 text-[13.5px] sm:text-[14.5px] font-medium text-[#344054] hover:text-[#101828] transition-colors whitespace-nowrap"
          >
            <span className="px-3 py-1 rounded-full bg-[#F9FAFB] border border-[#EAECF0] group-hover:border-[#FF4D38]/30 group-hover:bg-[#FFF5F3] transition-colors">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-[#FF4D38]/80"
            />
          </span>
        ))}
      </div>
    </div>
  );
}
