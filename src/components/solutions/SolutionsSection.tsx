'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { TextBlurWipe } from '@/components/ui/TextBlurWipe';
import { ArrowRightIcon, CheckCircleIcon } from '@/components/ui/UIIcons';
import { useLanguage } from '@/i18n/LanguageContext';
import { SpotlightCard } from '@/components/ui/SpotlightCard';

const SOLUTION_ICONS: Record<string, string> = {
  enterprise: '/icons-webp/enterprise.webp',
  retail: '/icons-webp/retail.webp',
  logistics: '/icons-webp/logistics.webp',
  public: '/icons-webp/public.webp',
};

export function SolutionsSection() {
  const { t, language } = useLanguage();
  const isVi = language === 'vi';
  const items = t.solutions.items;
  const [activeIdx, setActiveIdx] = useState(0);
  const current = items[activeIdx] ?? items[0];

  const industryOutcome = (id: string) => {
    switch (id) {
      case 'enterprise':
        return {
          before: isVi
            ? 'Báo cáo nằm rải rác ở từng chi nhánh, họp giao ban phải chờ tổng hợp thủ công.'
            : 'Branch reports sit in separate files, slowing down weekly leadership reviews.',
          after: isVi
            ? 'Lãnh đạo xem bức tranh chung tức thì, từng đơn vị vẫn tách biệt phạm vi rõ ràng.'
            : 'Leadership sees one unified overview while each branch keeps clear scope.',
        };
      case 'retail':
        return {
          before: isVi
            ? 'Chốt ca, tồn kho quầy và tin nhắn khách nằm trên nhiều ứng dụng khác nhau.'
            : 'Store shifts, shelf stock, and customer chats live in disconnected apps.',
          after: isVi
            ? 'Đơn hàng, tồn kho POS và ca trực tự đồng bộ để cửa hàng phục vụ nhanh hơn.'
            : 'POS orders, stock, and store shifts stay aligned for faster daily service.',
        };
      case 'logistics':
        return {
          before: isVi
            ? 'Điều phối viên phải gọi hỏi từng tài xế và thủ kho để kiểm tra tiến độ chuyến.'
            : 'Dispatchers chase drivers and warehouse staff by phone for trip updates.',
          after: isVi
            ? 'Theo dõi hành trình xe và phiếu nhập xuất trực tiếp trên một màn hình.'
            : 'Track active trips and warehouse stock movements from one shared screen.',
        };
      default:
        return {
          before: isVi
            ? 'Trình ký giấy mất nhiều ngày, khó tra cứu lại số hiệu công văn cũ.'
            : 'Paper approvals stall for days and old official records are hard to locate.',
          after: isVi
            ? 'Đánh số tự động theo Nghị định 30, trình ký trực tuyến và lưu trữ gọn gàng.'
            : 'Auto-numbered Decree 30 ledgers with online signing and instant lookup.',
        };
    }
  };

  const outcome = industryOutcome(current.id);

  return (
    <section
      id="solutions"
      className="canvas-card scroll-mt-24 bg-white rounded-2xl sm:rounded-3xl border border-[#E4E7EC] overflow-hidden relative pt-14 sm:pt-20 md:pt-24 pb-14 sm:pb-20 px-4 sm:px-8 lg:px-12"
    >
      <div className="max-w-[1360px] mx-auto">
        {/* Split Header */}
        <div className="scroll-blur-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-xl">
            <p className="text-[13px] font-medium text-[#FF4D38] mb-2">
              {t.solutions.badge}
            </p>
            <TextBlurWipe
              as="h2"
              className="text-[28px] sm:text-4xl md:text-[42px] font-semibold text-[#111827] tracking-[-0.025em] leading-[1.1]"
            >
              {t.solutions.title}
            </TextBlurWipe>
          </div>
          <p className="text-[15px] text-[#4B5565] max-w-md leading-relaxed">
            {t.solutions.subtitle}
          </p>
        </div>

        {/* Interactive Split Industry Showcase */}
        <div className="scroll-scale-up grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-stretch">
          {/* Left Industry Selector Rail */}
          <div
            role="tablist"
            aria-label={t.solutions.title}
            className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5"
          >
            {items.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIdx(idx)}
                  className={`group flex items-center gap-3.5 p-4 rounded-2xl border text-left cursor-pointer transition-[background-color,border-color,transform,box-shadow] duration-200 ${
                    isActive
                      ? 'btn-shimmer bg-[#FF4D38] border-[#FF4D38] text-white shadow-[0_10px_24px_rgba(255,77,56,0.26)]'
                      : 'bg-[#F9FAFB] border-[#E4E7EC] text-[#111827] hover:bg-white hover:border-[#D0D5DD] hover:translate-x-0.5'
                  }`}
                >
                  <span className="w-11 h-11 rounded-xl bg-white border border-[#E4E7EC] flex items-center justify-center p-2 shrink-0 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
                    <img
                      src={SOLUTION_ICONS[item.id] ?? SOLUTION_ICONS.enterprise}
                      alt={item.title}
                      className="w-full h-full object-contain"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] font-semibold leading-snug truncate">
                      {item.title}
                    </span>
                    <span
                      className={`block text-[12.5px] mt-0.5 truncate ${
                        isActive ? 'text-white/85' : 'text-[#6B7280]'
                      }`}
                    >
                      {item.desc}
                    </span>
                  </span>
                  <ArrowRightIcon
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                      isActive
                        ? 'text-white translate-x-0.5'
                        : 'text-[#98A2B3] group-hover:translate-x-0.5'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Detailed Industry Stage */}
          <div className="lg:col-span-8">
            <SpotlightCard
              key={current.id}
              className="suite-panel-enter h-full rounded-2xl sm:rounded-3xl bg-[#F9FAFB] border border-[#E4E7EC] p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E4E7EC]">
                  <div className="flex items-center gap-3">
                    <span className="w-12 h-12 rounded-2xl bg-white border border-[#E4E7EC] flex items-center justify-center p-2.5 shrink-0 shadow-[0_2px_6px_rgba(16,24,40,0.04)]">
                      <img
                        src={SOLUTION_ICONS[current.id] ?? SOLUTION_ICONS.enterprise}
                        alt={current.title}
                        className="w-full h-full object-contain"
                      />
                    </span>
                    <div>
                      <h3 className="text-[20px] sm:text-[24px] font-semibold text-[#111827] tracking-[-0.02em]">
                        {current.title}
                      </h3>
                      <p className="text-[13.5px] text-[#4B5565]">{current.desc}</p>
                    </div>
                  </div>
                  <span className="font-mono tabular-nums text-[12px] font-medium text-[#6B7280]">
                    {String(activeIdx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                  </span>
                </div>

                {/* Before vs After Contrast */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                  <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E4E7EC]">
                    <p className="text-[12px] font-semibold text-[#6B7280] mb-1.5">
                      {isVi ? 'Trước khi dùng CommaDesk' : 'Before CommaDesk'}
                    </p>
                    <p className="text-[14px] text-[#4B5565] leading-relaxed">
                      {outcome.before}
                    </p>
                  </div>
                  <div className="p-4 sm:p-5 rounded-2xl bg-[#FFF5F3] border border-[#FF4D38]/25">
                    <p className="text-[12px] font-semibold text-[#C83220] mb-1.5">
                      {isVi ? 'Khi dùng CommaDesk' : 'With CommaDesk'}
                    </p>
                    <p className="text-[14px] text-[#111827] font-medium leading-relaxed">
                      {outcome.after}
                    </p>
                  </div>
                </div>

                {/* Key Benefits */}
                <ul className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {current.bullets.map((bullet, idx) => (
                    <li
                      key={bullet}
                      style={{ animationDelay: `${idx * 65}ms` }}
                      className="row-slide-in flex items-start gap-2 p-3.5 rounded-xl bg-white border border-[#E4E7EC] text-[13.5px] font-medium text-[#111827] leading-snug"
                    >
                      <CheckCircleIcon className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Direct Module Links */}
              <div className="pt-5 border-t border-[#E4E7EC] flex flex-wrap items-center justify-between gap-3">
                <span className="text-[12.5px] font-medium text-[#6B7280]">
                  {isVi ? 'Phân hệ phù hợp:' : 'Recommended modules:'}
                </span>
                <div className="flex flex-wrap gap-2">
                  {current.moduleLinks.map((mod) => (
                    <Link
                      key={mod.href}
                      href={mod.href}
                      className="group/mod inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-white hover:bg-[#111827] border border-[#E4E7EC] hover:border-[#111827] text-[13px] font-medium text-[#111827] hover:text-white transition-colors duration-150"
                    >
                      <span>{mod.label}</span>
                      <ArrowRightIcon className="w-3.5 h-3.5 opacity-70 transition-transform duration-150 group-hover/mod:translate-x-0.5" />
                    </Link>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
