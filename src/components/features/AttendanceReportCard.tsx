'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { ChevronDownIcon } from '@/components/ui/UIIcons';
import { SpotlightCard } from '@/components/ui/SpotlightCard';

const BARS = [
  { heightClass: 'h-12', hours: '26h', badge: '+4%', delay: '120ms' },
  { heightClass: 'h-16', hours: '32h', badge: '+9%', delay: '180ms' },
  { heightClass: 'h-22', hours: '39h', badge: '+17%', delay: '240ms' },
  { heightClass: 'h-14', hours: '29h', badge: '+6%', delay: '300ms' },
  { heightClass: 'h-18', hours: '35h', badge: '+12%', delay: '360ms' },
];

export function AttendanceReportCard() {
  const { t, language } = useLanguage();
  const isVi = language === 'vi';
  const days = isVi ? ['T2', 'T3', 'T4', 'T5', 'T6'] : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const [hoveredIdx, setHoveredIdx] = useState<number>(2);

  return (
    <SpotlightCard className="scroll-fade-up delay-75 elevate-card bg-white rounded-2xl p-6 border border-[#E4E7EC] shadow-[0_1px_3px_rgba(16,24,40,0.03)] flex flex-col justify-between">
      {/* Graphic: Weekly Hours & Output */}
      <div className="relative bg-[#F9FAFB] rounded-xl p-4 sm:p-5 border border-[#EAECF0] mb-6 overflow-hidden">
        <div className="relative z-10 flex items-center justify-between mb-4">
          <span className="text-[13px] font-semibold text-[#101828]">
            {isVi ? 'Giờ làm & Hiệu suất tuần' : 'Weekly hours & output'}
          </span>
          <span className="text-[11.5px] font-medium text-[#475467] bg-white px-2.5 py-0.5 rounded-lg border border-[#E4E7EC] inline-flex items-center gap-1">
            {BARS[hoveredIdx].hours} <ChevronDownIcon className="w-3 h-3 text-[#667085]" />
          </span>
        </div>

        {/* Mon-Fri Bars with Interactive Hover Highlight */}
        <div
          className="relative z-10 h-28 flex items-end justify-between gap-2.5 pt-4 px-1"
          onMouseLeave={() => setHoveredIdx(2)}
        >
          <div className="absolute top-8 left-9 right-2 border-b border-dashed border-[#E4E7EC] pointer-events-none" />

          <div className="flex flex-col justify-between h-20 font-mono tabular-nums text-[10px] text-[#667085] pr-1">
            <span>40h</span>
            <span>32h</span>
            <span>24h</span>
            <span>16h</span>
          </div>

          {BARS.map((bar, idx) => {
            const isSelected = idx === hoveredIdx;
            return (
              <div
                key={days[idx]}
                onMouseEnter={() => setHoveredIdx(idx)}
                className="w-full flex flex-col items-center gap-1.5 relative cursor-pointer group/bar"
              >
                <span
                  className={`absolute -top-6 font-mono tabular-nums text-[10.5px] font-semibold px-1.5 py-0.5 rounded-full whitespace-nowrap transition-[opacity,transform] duration-200 border ${
                    isSelected
                      ? 'opacity-100 translate-y-0 bg-emerald-50 text-emerald-700 border-emerald-200/80'
                      : 'opacity-0 translate-y-1 pointer-events-none bg-white text-[#475467] border-[#E4E7EC]'
                  }`}
                >
                  {bar.badge}
                </span>
                <div
                  className={`chart-bar w-full rounded-t-md transition-[background-color,box-shadow] duration-200 ${bar.heightClass} ${
                    isSelected
                      ? 'bg-[#FF4D38] shadow-[0_6px_14px_rgba(255,77,56,0.28)]'
                      : idx === 4
                      ? 'bg-[#D0D5DD] group-hover/bar:bg-[#FF4D38]/70'
                      : 'bg-[#EAECF0] group-hover/bar:bg-[#FF4D38]/70'
                  }`}
                  style={{ transitionDelay: bar.delay }}
                />
                <span
                  className={`text-[11px] transition-colors ${
                    isSelected ? 'font-semibold text-[#101828]' : 'font-medium text-[#667085]'
                  }`}
                >
                  {days[idx]}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <h3 className="text-[18px] font-semibold text-[#101828] mb-1.5">{t.features.card1.title}</h3>
        <p className="text-[14px] text-[#667085] leading-relaxed">
          {t.features.card1.desc}
        </p>
      </div>
    </SpotlightCard>
  );
}
