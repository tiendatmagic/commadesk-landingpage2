'use client';

import React, { useMemo, useState } from 'react';
import { TextBlurWipe } from '@/components/ui/TextBlurWipe';
import {
  ArrowRightIcon,
  GlobeIcon,
  MailIcon,
  PhoneIcon,
} from '@/components/ui/UIIcons';
import { useLanguage } from '@/i18n/LanguageContext';

const CHANNEL_TONES: Record<string, string> = {
  hotline: 'bg-[#FFF1F0] text-[#FF4D38]',
  email: 'bg-[#FFF1F0] text-[#FF4D38]',
  website: 'bg-[#FFF1F0] text-[#FF4D38]',
};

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
      className="canvas-card scroll-mt-24 bg-white rounded-2xl sm:rounded-3xl border border-[#E4E7EC] overflow-hidden relative pt-14 sm:pt-20 md:pt-24 pb-14 sm:pb-20 px-4 sm:px-8 lg:px-12"
    >
      <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Real AQPTech Contact Channels */}
        <div className="lg:col-span-5 min-w-0">
          <div className="scroll-blur-reveal">
            <p className="text-[13px] font-medium text-[#667085] mb-2">
              {t.contact.badge}
            </p>
            <TextBlurWipe
              as="h2"
              className="text-[28px] sm:text-4xl font-semibold text-[#101828] tracking-[-0.025em] leading-[1.12] break-words"
            >
              {t.contact.title}
            </TextBlurWipe>
            <p className="text-blur-wipe-sub mt-3 text-[14.5px] sm:text-[15.5px] text-[#667085] leading-relaxed">
              {t.contact.subtitle}
            </p>
          </div>

          <div className="mt-7 space-y-3">
            {t.contact.channels.map((channel, idx) => {
              const isExternal = channel.href.startsWith('http');
              const toneClass = CHANNEL_TONES[channel.id] ?? CHANNEL_TONES.hotline;
              return (
                <a
                  key={channel.id}
                  href={channel.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  style={{ transitionDelay: `${idx * 70}ms` }}
                  className="scroll-fade-up elevate-card flex items-center gap-3.5 p-4 rounded-2xl bg-white border border-[#E4E7EC] shadow-[0_1px_3px_rgba(16,24,40,0.03)] min-w-0"
                >
                  <span className={`w-11 h-11 rounded-xl ${toneClass} flex items-center justify-center shrink-0`}>
                    {renderChannelIcon(channel.id)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] font-medium text-[#667085]">
                      {channel.label}
                    </span>
                    <span className="block text-[15px] font-semibold text-[#101828] truncate">
                      {channel.value}
                    </span>
                    <span className="block text-[12.5px] text-[#667085] truncate">
                      {channel.hint}
                    </span>
                  </span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Right Column: Real Direct Inquiry Action Box */}
        <div className="lg:col-span-7 min-w-0">
          <div className="scroll-scale-up rounded-2xl sm:rounded-3xl bg-[#F9FAFB] border border-[#E4E7EC] p-3 sm:p-4">
            <div className="rounded-2xl bg-white border border-[#E4E7EC] shadow-[0_1px_3px_rgba(16,24,40,0.04)] p-5 sm:p-7">
              <h3 className="text-[20px] sm:text-[22px] font-semibold text-[#101828] tracking-[-0.015em]">
                {box.title}
              </h3>
              <p className="mt-2 text-[14px] sm:text-[15px] text-[#667085] leading-relaxed">
                {box.subtitle}
              </p>

              {/* Module Interest Chips (Optional, pre-fills real mailto link) */}
              <div className="mt-6">
                <span className="block text-[13px] font-semibold text-[#344054] mb-2.5">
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
                        className={`px-3.5 py-2 rounded-xl border text-[13px] font-medium cursor-pointer active:scale-[0.96] transition-[transform,background-color,border-color,color] duration-150 ${
                          selected
                            ? 'bg-[#FFF1F0] border-[#FF4D38] text-[#C83220]'
                            : 'bg-[#F9FAFB] border-[#E4E7EC] text-[#475467] hover:bg-white hover:border-[#D0D5DD] hover:text-[#101828]'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Real Action Links */}
              <div className="mt-7 pt-6 border-t border-[#EAECF0] flex flex-col sm:flex-row flex-wrap gap-3">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#FF4D38] hover:bg-[#E03E2A] text-white text-[14px] font-medium shadow-[0_4px_12px_rgba(255,77,56,0.25)] transition-[background-color,box-shadow,transform] duration-150 active:scale-[0.98]"
                >
                  <MailIcon className="w-4 h-4 shrink-0" />
                  <span>{box.emailButton}</span>
                </a>

                <a
                  href="tel:+84378053305"
                  className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-white hover:bg-[#F2F4F7] border border-[#D0D5DD] text-[#344054] text-[14px] font-medium transition-colors"
                >
                  <PhoneIcon className="w-4 h-4 text-[#FF4D38] shrink-0" />
                  <span>{box.callButton}</span>
                </a>

                <a
                  href={box.officialPageHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-white hover:bg-[#F2F4F7] border border-[#D0D5DD] text-[#344054] text-[14px] font-medium transition-colors"
                >
                  <span>{box.officialPageButton}</span>
                  <ArrowRightIcon className="w-4 h-4 text-[#667085] shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </div>

              <p className="mt-4 text-[12.5px] text-[#667085]">
                {box.note}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
