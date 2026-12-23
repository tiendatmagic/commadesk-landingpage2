'use client';

import React from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { ShieldCheckIcon } from '@/components/ui/UIIcons';

export function LegalTeamsCard() {
  const { t } = useLanguage();

  return (
    <div className="scroll-fade-up delay-200 elevate-card bg-white rounded-2xl p-6 border border-[#E4E7EC] shadow-[0_1px_3px_rgba(16,24,40,0.03)] flex flex-col justify-between">
      {/* Graphic: Hairline grid + Two angled documents + Ink Shield tile */}
      <div className="bg-[#F9FAFB] rounded-xl p-6 border border-[#EAECF0] mb-6 flex items-center justify-center min-h-[172px] relative overflow-hidden">
        <div className="absolute inset-0 flex justify-between px-8 pointer-events-none opacity-60">
          <div className="w-px h-full bg-slate-900/[0.04]" />
          <div className="w-px h-full bg-slate-900/[0.04]" />
          <div className="w-px h-full bg-slate-900/[0.04]" />
          <div className="w-px h-full bg-slate-900/[0.04]" />
          <div className="w-px h-full bg-slate-900/[0.04]" />
        </div>

        <div className="absolute w-24 h-32 bg-[#F5F7FA] rounded-xl border border-slate-900/[0.08] shadow-[0_2px_8px_rgba(17,24,39,0.04)] transform -rotate-12 -translate-x-6 p-2.5 space-y-1.5">
          <div className="w-8 h-1.5 bg-slate-300 rounded-full" />
          <div className="w-14 h-1.5 bg-slate-200 rounded-full" />
          <div className="w-10 h-1.5 bg-slate-200 rounded-full" />
        </div>

        <div className="absolute w-24 h-32 bg-[#F5F7FA] rounded-xl border border-slate-900/[0.08] shadow-[0_2px_8px_rgba(17,24,39,0.04)] transform rotate-12 translate-x-6 p-2.5 space-y-1.5">
          <div className="w-8 h-1.5 bg-slate-300 rounded-full" />
          <div className="w-14 h-1.5 bg-slate-200 rounded-full" />
          <div className="w-10 h-1.5 bg-slate-200 rounded-full" />
        </div>

        <div className="relative z-20 w-13 h-13 rounded-xl bg-[#111827] text-white flex items-center justify-center shadow-[0_8px_20px_rgba(17,24,39,0.16)] border border-white/20">
          <ShieldCheckIcon className="w-6 h-6" />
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
    </div>
  );
}
