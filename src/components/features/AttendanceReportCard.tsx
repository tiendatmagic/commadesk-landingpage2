'use client';

import React from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { ChevronDownIcon } from '@/components/ui/UIIcons';

export function AttendanceReportCard() {
  const { t, language } = useLanguage();
  const isVi = language === 'vi';
  const days = isVi ? ['T2', 'T3', 'T4', 'T5', 'T6'] : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

  return (
    <div className="scroll-fade-up delay-75 elevate-card bg-white rounded-2xl p-6 border border-[#E4E7EC] shadow-[0_1px_3px_rgba(16,24,40,0.03)] flex flex-col justify-between">
      {/* Graphic: Weekly Hours & Output */}
      <div className="relative bg-[#F9FAFB] rounded-xl p-4 sm:p-5 border border-[#EAECF0] mb-6 overflow-hidden">
        <div className="relative z-10 flex items-center justify-between mb-4">
          <span className="text-[13px] font-semibold text-[#101828]">
            {isVi ? 'Giờ làm & Hiệu suất tuần' : 'Weekly hours & output'}
          </span>
          <span className="text-[11.5px] font-medium text-[#475467] bg-white px-2.5 py-0.5 rounded-lg border border-[#E4E7EC] inline-flex items-center gap-1">
            {isVi ? 'Theo tuần' : 'Weekly'} <ChevronDownIcon className="w-3 h-3 text-[#667085]" />
          </span>
        </div>

        {/* Mon-Fri Bars with TailAdmin highlight */}
        <div className="relative z-10 h-28 flex items-end justify-between gap-2.5 pt-4 px-1">
          <div className="absolute top-8 left-9 right-2 border-b border-dashed border-[#E4E7EC] pointer-events-none" />

          <div className="flex flex-col justify-between h-20 font-mono tabular-nums text-[10px] text-[#667085] pr-1">
            <span>40h</span>
            <span>32h</span>
            <span>24h</span>
            <span>16h</span>
          </div>

          <div className="w-full flex flex-col items-center gap-1.5">
            <div
              className="chart-bar w-full bg-[#EAECF0] rounded-t-md h-12"
              style={{ transitionDelay: '120ms' }}
            />
            <span className="text-[11px] font-medium text-[#667085]">{days[0]}</span>
          </div>
          <div className="w-full flex flex-col items-center gap-1.5">
            <div
              className="chart-bar w-full bg-[#EAECF0] rounded-t-md h-16"
              style={{ transitionDelay: '180ms' }}
            />
            <span className="text-[11px] font-medium text-[#667085]">{days[1]}</span>
          </div>
          <div className="w-full flex flex-col items-center gap-1.5 relative">
            <span
              className="chart-badge absolute -top-6 font-mono tabular-nums text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80 px-1.5 py-0.5 rounded-full whitespace-nowrap"
              style={{ transitionDelay: '280ms' }}
            >
              +17%
            </span>
            <div
              className="chart-bar w-full bg-[#FF4D38] rounded-t-md h-22"
              style={{ transitionDelay: '240ms' }}
            />
            <span className="text-[11px] font-semibold text-[#101828]">{days[2]}</span>
          </div>
          <div className="w-full flex flex-col items-center gap-1.5">
            <div
              className="chart-bar w-full bg-[#EAECF0] rounded-t-md h-14"
              style={{ transitionDelay: '300ms' }}
            />
            <span className="text-[11px] font-medium text-[#667085]">{days[3]}</span>
          </div>
          <div className="w-full flex flex-col items-center gap-1.5">
            <div
              className="chart-bar w-full bg-[#D0D5DD] rounded-t-md h-18"
              style={{ transitionDelay: '360ms' }}
            />
            <span className="text-[11px] font-medium text-[#667085]">{days[4]}</span>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-[18px] font-semibold text-[#101828] mb-1.5">{t.features.card1.title}</h3>
        <p className="text-[14px] text-[#667085] leading-relaxed">
          {t.features.card1.desc}
        </p>
      </div>
    </div>
  );
}
