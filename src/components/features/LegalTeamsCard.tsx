'use client';

import React from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { ShieldCheckIcon } from '@/components/ui/UIIcons';
import { SpotlightCard } from '@/components/ui/SpotlightCard';

export function LegalTeamsCard() {
  const { t } = useLanguage();

  return (
    <SpotlightCard className="group scroll-fade-up delay-200 elevate-card bg-white rounded-2xl p-6 border border-[#E4E7EC] shadow-[0_1px_3px_rgba(16,24,40,0.03)] flex flex-col justify-between">
      {/* Graphic: Hairline grid + Two interactive fan-out documents + Shield pulse */}
      <div className="bg-[#F9FAFB] rounded-xl p-6 border border-[#EAECF0] mb-6 flex items-center justify-center min-h-[176px] relative overflow-hidden">
        <div className="absolute inset-0 flex justify-between px-8 pointer-events-none opacity-60">
          <div className="w-px h-full bg-slate-900/[0.04]" />
          <div className="w-px h-full bg-slate-900/[0.04]" />
          <div className="w-px h-full bg-slate-900/[0.04]" />
          <div className="w-px h-full bg-slate-900/[0.04]" />
          <div className="w-px h-full bg-slate-900/[0.04]" />
        </div>

        <div className="absolute w-24 h-32 bg-white rounded-xl border border-slate-900/[0.08] shadow-[0_4px_12px_rgba(17,24,39,0.05)] transform -rotate-12 -translate-x-6 group-hover:-rotate-[18deg] group-hover:-translate-x-10 group-hover:-translate-y-1 transition-transform duration-300 ease-out p-2.5 space-y-2">
          <div className="w-8 h-1.5 bg-[#FF4D38]/40 rounded-full" />
          <div className="w-14 h-1.5 bg-slate-200 rounded-full" />
          <div className="w-10 h-1.5 bg-slate-200 rounded-full" />
          <div className="w-12 h-1.5 bg-slate-100 rounded-full" />
        </div>

        <div className="absolute w-24 h-32 bg-white rounded-xl border border-slate-900/[0.08] shadow-[0_4px_12px_rgba(17,24,39,0.05)] transform rotate-12 translate-x-6 group-hover:rotate-[18deg] group-hover:translate-x-10 group-hover:-translate-y-1 transition-transform duration-300 ease-out p-2.5 space-y-2">
          <div className="w-8 h-1.5 bg-emerald-400/50 rounded-full" />
          <div className="w-14 h-1.5 bg-slate-200 rounded-full" />
          <div className="w-10 h-1.5 bg-slate-200 rounded-full" />
          <div className="w-12 h-1.5 bg-slate-100 rounded-full" />
        </div>

        <div className="relative z-20 flex items-center justify-center">
          <span
            aria-hidden="true"
            className="hub-ring-wave absolute inset-[-4px] rounded-2xl border border-[#FF4D38]/35 pointer-events-none"
          />
          <div className="relative w-13 h-13 rounded-xl bg-[#111827] group-hover:bg-[#FF4D38] text-white flex items-center justify-center shadow-[0_10px_22px_rgba(17,24,39,0.18)] group-hover:shadow-[0_10px_24px_rgba(255,77,56,0.34)] border border-white/20 transition-[background-color,box-shadow,transform] duration-300 group-hover:scale-105">
            <ShieldCheckIcon className="w-6 h-6" />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-[18px] font-semibold text-[#101828] mb-1.5 tracking-[-0.01em]">
          {t.features.card3.title}
        </h3>
        <p className="text-[14px] text-[#667085] leading-relaxed">
          {t.features.card3.desc}
        </p>
      </div>
    </SpotlightCard>
  );
}
