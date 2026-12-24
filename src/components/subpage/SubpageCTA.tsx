'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/i18n/LanguageContext';
import {
  ArrowRightIcon,
  CheckCircleIcon,
  MailIcon,
  PhoneIcon,
} from '@/components/ui/UIIcons';

interface SubpageCTAProps {
  moduleName: string;
}

export function SubpageCTA({ moduleName }: SubpageCTAProps) {
  const { t, language } = useLanguage();

  return (
    <section
      id="demo"
      className="canvas-card scroll-scale-up scroll-mt-24 bg-[#FF4D38] rounded-2xl sm:rounded-3xl p-7 sm:p-12 md:p-16 relative overflow-hidden text-white"
    >
      {/* Subtle rotating architectural rings for depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 w-72 h-72 rounded-full border border-white/15 animate-orbit-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-24 w-80 h-80 rounded-full border border-dashed border-white/20 animate-orbit-reverse-slow"
      />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <p className="text-[13px] font-medium text-white/80 mb-3">
          {language === 'vi'
            ? `Triển khai ${moduleName}`
            : `Deploy ${moduleName}`}
        </p>

        <h2 className="text-[28px] sm:text-4xl md:text-[42px] font-semibold tracking-[-0.025em] text-white leading-[1.12]">
          {t.subpages.readyToElevate}
        </h2>

        <p className="mt-3 text-[15px] sm:text-[16.5px] text-white/85 font-normal leading-relaxed max-w-xl mx-auto">
          {t.subpages.ctaSubtitle}
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full max-w-xs sm:max-w-none mx-auto">
          <a
            href="mailto:contact@aqptech.vn"
            className="btn-shimmer inline-flex items-center justify-center gap-2 w-full sm:w-auto h-11 px-6 rounded-xl bg-white hover:bg-[#FFF5F3] text-[#FF4D38] font-semibold text-[14px] shadow-[0_8px_20px_rgba(0,0,0,0.12)] transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 active:scale-[0.98] text-center"
          >
            <MailIcon className="w-4 h-4 shrink-0" />
            <span>contact@aqptech.vn</span>
          </a>
          <a
            href="tel:+84378053305"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto h-11 px-5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-medium text-[14px] border border-white/30 transition-colors"
          >
            <PhoneIcon className="w-4 h-4 shrink-0" />
            <span>0378053305</span>
          </a>
          <Link
            href="/#suite"
            className="group inline-flex items-center justify-center gap-1.5 w-full sm:w-auto h-11 px-5 rounded-xl bg-transparent hover:bg-white/15 text-white font-medium text-[14px] border border-white/25 transition-colors"
          >
            <span>{language === 'vi' ? 'Xem phân hệ khác' : 'All modules'}</span>
            <ArrowRightIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-9 pt-6 border-t border-white/20 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-[13px] text-white/85">
          <span className="flex items-center gap-1.5">
            <CheckCircleIcon className="w-4 h-4 text-white" />
            {language === 'vi' ? 'Phân quyền theo vai trò' : 'Role-based permissions'}
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircleIcon className="w-4 h-4 text-white" />
            {language === 'vi' ? 'Tách biệt dữ liệu chi nhánh' : 'Branch data isolation'}
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircleIcon className="w-4 h-4 text-white" />
            {language === 'vi' ? 'Web, Máy tính & Di động' : 'Web, Desktop & Mobile'}
          </span>
        </div>
      </div>
    </section>
  );
}
