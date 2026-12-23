"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageContext";
import { FOOTER_LINKS } from "@/data/navigation";
import { LanguageSelector } from "@/components/ui/LanguageSelector";
import {
  ArrowDownIcon,
  GlobeIcon,
  MailIcon,
  PhoneIcon,
} from "@/components/ui/UIIcons";

export function Footer() {
  const { t, language } = useLanguage();
  const isVi = language === "vi";

  const columns = [
    {
      title: t.footer.columns.products,
      links: FOOTER_LINKS.operations,
    },
    {
      title: t.footer.columns.workforce,
      links: FOOTER_LINKS.workforce,
    },
    {
      title: t.footer.columns.comms,
      links: FOOTER_LINKS.comms,
    },
    {
      title: t.footer.columns.commerce,
      links: FOOTER_LINKS.commerce,
    },
    {
      title: t.footer.columns.resources,
      links: FOOTER_LINKS.resources,
    },
  ];

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative pt-10 sm:pt-12 pb-6 px-2 sm:px-6 lg:px-10 border-t border-[#E4E7EC]">
      <div className="max-w-[1360px] mx-auto w-full">
        {/* Top Row: Compact Brand + Inline AQPTech Contact */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 pb-9 sm:pb-10">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 min-w-0">
            <Link href="/" className="inline-flex items-center gap-2 shrink-0">
              <span className="w-7 h-7 flex items-center justify-center shrink-0">
                <img
                  src="/commadesk/logo_CommaDesk.webp"
                  alt="CommaDesk"
                  className="w-full h-full object-contain"
                />
              </span>
              <span className="font-bold text-[17px] tracking-[-0.02em] text-[#111827]">
                CommaDesk
              </span>
            </Link>
            <span
              aria-hidden="true"
              className="hidden sm:inline h-4 w-px bg-[#D0D5DD] shrink-0"
            />
            <p className="text-[13px] text-[#667085] leading-snug max-w-md">
              {t.footer.bio.replace(/^CommaDesk\s*—\s*/i, "")}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-y-2.5 sm:gap-x-5 sm:gap-y-2 text-[13px] font-medium text-[#344054] shrink-0">
            <a
              href="tel:+84378053305"
              className="inline-flex items-center gap-1.5 hover:text-[#FF4D38] transition-colors"
            >
              <PhoneIcon className="w-3.5 h-3.5 text-[#FF4D38] shrink-0" />
              <span>0378053305</span>
            </a>
            <a
              href="mailto:contact@aqptech.vn"
              className="inline-flex items-center gap-1.5 hover:text-[#FF4D38] transition-colors"
            >
              <MailIcon className="w-3.5 h-3.5 text-[#FF4D38] shrink-0" />
              <span>contact@aqptech.vn</span>
            </a>
            <a
              href="https://aqptech.vn/about"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#FF4D38] transition-colors"
            >
              <GlobeIcon className="w-3.5 h-3.5 text-[#FF4D38] shrink-0" />
              <span>aqptech.vn</span>
            </a>
          </div>
        </div>

        {/* Middle Row: 5 Balanced Full-Width Columns (All 13 Modules + Resources) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-9 py-9 sm:py-10 border-t border-[#E4E7EC]">
          {columns.map((col) => (
            <div key={col.title} className="space-y-3.5">
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#667085]">
                {col.title}
              </h4>
              <ul className="space-y-2.5 text-[13.5px] font-medium text-[#344054]">
                {col.links.map((link) => (
                  <li key={`${link.href}-${link.label}`}>
                    <Link
                      href={link.href}
                      className="hover:text-[#FF4D38] transition-colors leading-snug inline-block"
                    >
                      {isVi ? link.labelVi : link.labelEn}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Row: Copyright, Legal, Language & Back-to-top */}
        <div className="pt-6 border-t border-[#E4E7EC] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-[12.5px] text-[#667085]">{t.footer.copyright}</p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12.5px] font-medium text-[#475467]">
            {FOOTER_LINKS.legal.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-[#111827] transition-colors underline-offset-4 hover:underline"
              >
                {link.key === "privacy"
                  ? t.footer.legal.privacy
                  : t.footer.legal.terms}
              </Link>
            ))}
            <span
              aria-hidden="true"
              className="hidden sm:inline h-3.5 w-px bg-[#D0D5DD]"
            />
            <LanguageSelector variant="minimal" placement="top" />
            <button
              type="button"
              onClick={handleBackToTop}
              aria-label={isVi ? "Lên đầu trang" : "Back to top"}
              title={isVi ? "Lên đầu trang" : "Back to top"}
              className="w-8 h-8 rounded-full bg-white hover:bg-[#FF4D38] text-[#475467] hover:text-white border border-[#E4E7EC] hover:border-[#FF4D38] flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <ArrowDownIcon className="w-3.5 h-3.5 rotate-180" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
