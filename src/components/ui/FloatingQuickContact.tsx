'use client';

import React, { useEffect, useState } from 'react';
import {
  ArrowRightIcon,
  CloseIcon,
  MailIcon,
  MessageSquareIcon,
  PhoneIcon,
} from '@/components/ui/UIIcons';
import { useLanguage } from '@/i18n/LanguageContext';

export function FloatingQuickContact() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5">
      {open && (
        <div
          role="dialog"
          aria-label={t.floatingCta.title}
          className="nav-popover-enter w-[calc(100vw-2rem)] max-w-[310px] rounded-2xl bg-white border border-[#E4E7EC] shadow-[0_16px_40px_rgba(16,24,40,0.14)] p-4"
        >
          <div className="flex items-start justify-between gap-3 mb-3">
            <div>
              <h3 className="text-[15px] font-semibold text-[#101828] leading-snug">
                {t.floatingCta.title}
              </h3>
              <p className="mt-1 text-[12.5px] text-[#667085] leading-relaxed">
                {t.floatingCta.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.floatingCta.closeLabel}
              className="w-7 h-7 rounded-lg bg-[#F2F4F7] hover:bg-[#E4E7EC] text-[#475467] flex items-center justify-center shrink-0 cursor-pointer"
            >
              <CloseIcon className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2">
            <a
              href="/#contact"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#FF4D38] hover:bg-[#E03E2A] text-white text-[13.5px] font-medium shadow-[0_4px_12px_rgba(255,77,56,0.22)] transition-colors"
            >
              <span>{t.floatingCta.bookAction}</span>
              <ArrowRightIcon className="w-4 h-4" />
            </a>

            <a
              href="tel:+84378053305"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F9FAFB] hover:bg-[#F2F4F7] border border-[#E4E7EC] text-[#101828] text-[13.5px] font-medium transition-colors"
            >
              <PhoneIcon className="w-4 h-4 text-[#FF4D38] shrink-0" />
              <span>{t.floatingCta.callAction}</span>
            </a>

            <a
              href="mailto:contact@aqptech.vn"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F9FAFB] hover:bg-[#F2F4F7] border border-[#E4E7EC] text-[#101828] text-[13.5px] font-medium transition-colors"
            >
              <MailIcon className="w-4 h-4 text-[#FF4D38] shrink-0" />
              <span className="truncate">{t.floatingCta.emailAction}</span>
            </a>

            <a
              href="/#suite"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white hover:bg-[#F9FAFB] border border-[#E4E7EC] text-[#475467] hover:text-[#101828] text-[13px] font-medium transition-colors"
            >
              <span>{t.floatingCta.modulesAction}</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={t.floatingCta.buttonLabel}
        className="floating-pill-enter inline-flex items-center justify-center sm:gap-2 w-12 h-12 sm:w-auto sm:h-11 p-0 sm:px-4 rounded-full bg-white hover:bg-[#F9FAFB] border border-[#E4E7EC] text-[#101828] text-[13.5px] font-medium shadow-[0_10px_28px_rgba(16,24,40,0.12)] transition-[background-color,transform] duration-150 active:scale-[0.97] cursor-pointer"
      >
        <span className="relative w-8 h-8 sm:w-6 sm:h-6 rounded-full bg-[#FF4D38] text-white flex items-center justify-center shrink-0">
          {!open && (
            <span
              aria-hidden="true"
              className="hub-ring-wave absolute inset-0 rounded-full border border-[#FF4D38]/60 pointer-events-none"
            />
          )}
          {open ? (
            <CloseIcon className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
          ) : (
            <MessageSquareIcon className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
          )}
        </span>
        <span className="hidden sm:inline">{t.floatingCta.buttonLabel}</span>
      </button>
    </div>
  );
}
