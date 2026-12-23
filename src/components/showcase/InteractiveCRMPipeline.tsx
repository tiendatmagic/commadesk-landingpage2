'use client';

import React, { useState, useEffect } from 'react';
import {
  ZapIcon,
  MailIcon,
  MessageSquareIcon,
  GlobeIcon,
} from '@/components/ui/UIIcons';
import { ShowcaseCard } from '@/components/ui/ShowcaseCard';

interface Props {
  isVi?: boolean;
}

export function InteractiveCRMPipeline({ isVi }: Props) {
  const [secondsLeft, setSecondsLeft] = useState<number>(3542);
  const [activeStage, setActiveStage] = useState<number>(2);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 3600));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}m ${s < 10 ? '0' : ''}${s}s`;
  };

  return (
    <ShowcaseCard
      title={isVi ? 'Chăm sóc khách hàng & Bán hàng' : 'Customer Care & Sales Pipeline'}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Support Channels + Sales Pipeline */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E4E7EC] p-5 space-y-5">
          <span className="block text-[13px] font-semibold text-[#101828]">
            {isVi ? 'Kênh tiếp nhận yêu cầu' : 'Incoming support channels'}
          </span>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              { name: isVi ? 'Cổng khách' : 'Client portal', icon: ZapIcon, count: '14 / h' },
              { name: isVi ? 'Email hỗ trợ' : 'Support mail', icon: MailIcon, count: '8 / h' },
              { name: isVi ? 'Chat nhóm' : 'Team chat', icon: MessageSquareIcon, count: '26 / h' },
              { name: isVi ? 'Biểu mẫu' : 'Web forms', icon: GlobeIcon, count: '5 / h' },
            ].map((c, i) => {
              const IconComponent = c.icon;
              return (
                <div
                  key={i}
                  className="p-3 rounded-xl bg-[#F9FAFB] border border-[#E4E7EC] text-center"
                >
                  <div className="w-8 h-8 mx-auto rounded-lg bg-white border border-[#E4E7EC] text-[#FF4D38] flex items-center justify-center mb-2">
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <p className="text-[12.5px] font-medium text-[#101828]">{c.name}</p>
                  <p className="text-[11px] text-[#667085] font-mono tabular-nums">{c.count}</p>
                </div>
              );
            })}
          </div>

          {/* Sales Funnel Stages */}
          <div className="pt-3 border-t border-[#EAECF0]">
            <p className="text-[12.5px] font-medium text-[#475467] mb-2.5">
              {isVi ? 'Các giai đoạn bán hàng:' : 'Sales pipeline stages:'}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 bg-[#F2F4F7] rounded-xl border border-[#E4E7EC]">
              {[
                { id: 1, label: isVi ? 'Tiềm năng' : 'Lead', val: '$120K' },
                { id: 2, label: isVi ? 'Đề xuất' : 'Proposal', val: '$340K' },
                { id: 3, label: isVi ? 'Đàm phán' : 'Negotiation', val: '$510K' },
                { id: 4, label: isVi ? 'Thành công' : 'Won', val: '$890K' },
              ].map((s) => (
                <button
                  type="button"
                  key={s.id}
                  onClick={() => setActiveStage(s.id)}
                  className={`py-2 px-1 text-center rounded-lg transition-colors cursor-pointer ${
                    activeStage === s.id
                      ? 'bg-white shadow-[0_1px_3px_rgba(16,24,40,0.08)] text-[#101828] border border-[#FF4D38]/35'
                      : 'text-[#667085] hover:text-[#101828]'
                  }`}
                >
                  <p className="text-[11px] font-medium">{s.label}</p>
                  <p
                    className={`text-[13px] font-semibold font-mono tabular-nums mt-0.5 ${
                      activeStage === s.id ? 'text-[#FF4D38]' : 'text-[#344054]'
                    }`}
                  >
                    {s.val}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Response Time Countdown */}
        <div className="lg:col-span-5">
          <div className="h-full p-5 rounded-2xl bg-white border border-[#E4E7EC] flex flex-col justify-between space-y-4">
            <div className="pb-2.5 border-b border-[#EAECF0]">
              <span className="text-[13px] font-semibold text-[#101828]">
                {isVi ? 'Thời gian phản hồi yêu cầu' : 'Response time tracker'}
              </span>
            </div>

            <div className="p-5 rounded-xl bg-[#F9FAFB] border border-[#E4E7EC] text-center">
              <span className="text-[12px] font-medium text-[#667085]">
                {isVi ? 'Thời gian xử lý còn lại' : 'Time remaining to reply'}
              </span>
              <p className="text-[32px] font-semibold text-[#101828] font-mono tabular-nums tracking-tight my-1.5">
                {formatTimer(secondsLeft)}
              </p>
              <div className="w-full bg-[#EAECF0] h-2 rounded-full overflow-hidden mt-3">
                <div
                  className="bg-[#FF4D38] h-full rounded-full transition-[width] duration-1000"
                  style={{ width: `${(secondsLeft / 3600) * 100}%` }}
                />
              </div>
            </div>

            <p className="text-[12.5px] text-[#667085] text-center leading-relaxed">
              {isVi
                ? 'Tự động nhắc trưởng bộ phận khi thời gian xử lý còn dưới 15 phút.'
                : 'Reminds team leads when remaining response time drops under 15 minutes.'}
            </p>
          </div>
        </div>
      </div>
    </ShowcaseCard>
  );
}
