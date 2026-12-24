'use client';

import React, { useMemo, useState } from 'react';
import { TextBlurWipe } from '@/components/ui/TextBlurWipe';
import {
  ArrowRightIcon,
  CheckIcon,
  GlobeIcon,
  MailIcon,
  PhoneIcon,
} from '@/components/ui/UIIcons';
import { useLanguage } from '@/i18n/LanguageContext';

function renderChannelIcon(id: string) {
  switch (id) {
    case 'hotline':
      return <PhoneIcon className="w-4 h-4" />;
    case 'email':
      return <MailIcon className="w-4 h-4" />;
    default:
      return <GlobeIcon className="w-4 h-4" />;
  }
}

export function ContactSection() {
  const { t } = useLanguage();
  const box = t.contact.directBox;
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  const toggleInterest = (label: string) => {
    setSelectedInterests((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const mailtoHref = useMemo(() => {
    const bodyLines = [box.emailBodyPrefix];
    if (selectedInterests.length > 0) {
      bodyLines.push('', `${box.emailBodyModulesPrefix}${selectedInterests.join(', ')}`);
    }
    const params = new URLSearchParams({
      subject: box.emailSubject,
      body: bodyLines.join('\n'),
    });
    return `mailto:contact@aqptech.vn?${params.toString().replace(/\+/g, '%20')}`;
  }, [box.emailBodyModulesPrefix, box.emailBodyPrefix, box.emailSubject, selectedInterests]);

  return (
    <section
      id="contact"
      className="canvas-card scroll-mt-24 bg-white rounded-2xl sm:rounded-3xl border border-[#E4E7EC] overflow-hidden relative"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Brand-Orange Anchor Panel (Real AQPTech Channels) */}
        <div className="lg:col-span-5 bg-[#FF4D38] text-white p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8 relative overflow-hidden">
          {/* Subtle architectural dashed circles for depth (no rainbow slop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full border border-white/15 animate-orbit-slow"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-20 w-64 h-64 rounded-full border border-dashed border-white/20 animate-orbit-reverse-slow"
          />

          <div className="scroll-blur-reveal relative z-10">
            <p className="text-[13px] font-medium text-white/80 mb-2">
              {t.contact.badge}
            </p>
            <TextBlurWipe
              as="h2"
              className="text-[30px] sm:text-[38px] font-semibold text-white tracking-[-0.025em] leading-[1.1] break-words"
            >
              {t.contact.title}
            </TextBlurWipe>
            <p className="text-blur-wipe-sub mt-3 text-[15px] text-white/85 leading-relaxed">
              {t.contact.subtitle}
            </p>
          </div>

          <div className="space-y-3 relative z-10">
            {t.contact.channels.map((channel, idx) => {
              const isExternal = channel.href.startsWith('http');
              return (
                <a
                  key={channel.id}
                  href={channel.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  style={{ transitionDelay: `${idx * 60}ms` }}
                  className="scroll-fade-up group flex items-center gap-3.5 p-4 rounded-2xl bg-white/12 hover:bg-white/20 border border-white/20 transition-colors min-w-0"
                >
                  <span className="w-10 h-10 rounded-xl bg-white text-[#FF4D38] flex items-center justify-center shrink-0">
                    {renderChannelIcon(channel.id)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11.5px] font-medium text-white/75">
                      {channel.label}
                    </span>
                    <span className="block text-[15px] font-semibold text-white truncate">
                      {channel.value}
                    </span>
                  </span>
                  <ArrowRightIcon className="w-4 h-4 text-white/70 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Right Crisp White Direct Inquiry Panel */}
        <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
          <div className="scroll-scale-up max-w-xl">
            <h3 className="text-[22px] sm:text-[26px] font-semibold text-[#111827] tracking-[-0.02em]">
              {box.title}
            </h3>
            <p className="mt-2 text-[15px] text-[#4B5565] leading-relaxed">
              {box.subtitle}
            </p>

            {/* Module Interest Chips (pre-fills real mailto link) */}
            <div className="mt-7">
              <span className="block text-[13px] font-semibold text-[#111827] mb-3">
                {box.interestsLabel}
              </span>
              <div className="flex flex-wrap gap-2">
                {box.interestOptions.map((label) => {
                  const selected = selectedInterests.includes(label);
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => toggleInterest(label)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-[13px] font-medium cursor-pointer active:scale-[0.96] transition-[transform,background-color,border-color,color,box-shadow] duration-150 ${
                        selected
                          ? 'bg-[#FF4D38] border-[#FF4D38] text-white shadow-[0_6px_14px_rgba(255,77,56,0.22)]'
                          : 'bg-[#F9FAFB] border-[#E4E7EC] text-[#344054] hover:bg-white hover:border-[#FF4D38]/35'
                      }`}
                    >
                      {selected && <CheckIcon className="w-3.5 h-3.5 shrink-0" />}
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Real Action Links */}
            <div className="mt-8 pt-6 border-t border-[#E4E7EC] flex flex-col sm:flex-row flex-wrap gap-3">
              <a
                href={mailtoHref}
                className="btn-shimmer inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#FF4D38] hover:bg-[#E03E2A] text-white text-[14px] font-medium shadow-[0_6px_16px_rgba(255,77,56,0.24)] hover:shadow-[0_10px_22px_rgba(255,77,56,0.3)] transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <MailIcon className="w-4 h-4 shrink-0" />
                <span>{box.emailButton}</span>
              </a>

              <a
                href="tel:+84378053305"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#F9FAFB] hover:bg-[#F2F4F7] border border-[#E4E7EC] text-[#111827] text-[14px] font-medium transition-colors"
              >
                <PhoneIcon className="w-4 h-4 text-[#FF4D38] shrink-0" />
                <span>{box.callButton}</span>
              </a>

              <a
                href={box.officialPageHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-white hover:bg-[#F9FAFB] border border-[#E4E7EC] text-[#4B5565] hover:text-[#111827] text-[14px] font-medium transition-colors"
              >
                <span>{box.officialPageButton}</span>
                <ArrowRightIcon className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>

            <p className="mt-4 text-[12.5px] text-[#6B7280]">
              {box.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
