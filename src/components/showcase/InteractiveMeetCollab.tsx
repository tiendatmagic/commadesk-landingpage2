'use client';

import React, { useState } from 'react';
import {
  VideoIcon,
  MessageSquareIcon,
  MicIcon,
  MicOffIcon,
  CameraIcon,
  CameraOffIcon,
  ScreenShareIcon,
} from '@/components/ui/UIIcons';
import { ShowcaseCard, ShowcaseTabBar } from '@/components/ui/ShowcaseCard';

interface InteractiveMeetCollabProps {
  isVi: boolean;
}

export function InteractiveMeetCollab({ isVi }: InteractiveMeetCollabProps) {
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCamOn, setIsCamOn] = useState(true);
  const [isSharing, setIsSharing] = useState(false);
  const [activeTab, setActiveTab] = useState<'meet' | 'chat'>('meet');

  const tabs = [
    {
      id: 'meet' as const,
      label: isVi ? 'Họp video' : 'Video grid',
      icon: <VideoIcon className="w-3.5 h-3.5" />,
    },
    {
      id: 'chat' as const,
      label: isVi ? 'Chat nội bộ' : 'Team chat',
      icon: <MessageSquareIcon className="w-3.5 h-3.5" />,
    },
  ];

  const participants = [
    {
      name: isVi ? 'Bạn (Chủ phòng)' : 'You (Host)',
      role: isVi ? 'Điều hành' : 'Host',
      speaking: true,
      avatar: '/avatars/sarah_mitchell_hd.webp',
      tint: 'from-[#EEF2FF] via-white to-[#F0F9FF]',
    },
    {
      name: isVi ? 'Linh Đặng' : 'Linh Dang',
      role: 'PM',
      speaking: false,
      avatar: '/avatars/sophia_lin_hd.webp',
      tint: 'from-[#F5F3FF] via-white to-[#F9FAFB]',
    },
    {
      name: isVi ? 'Hoàng Trần' : 'Hoang Tran',
      role: isVi ? 'Phụ trách IT' : 'Tech Lead',
      speaking: false,
      avatar: '/avatars/james_carter_hd.webp',
      tint: 'from-[#ECFDF5] via-white to-[#F9FAFB]',
    },
    {
      name: isVi ? 'Hương Vũ' : 'Huong Vu',
      role: 'QA',
      speaking: false,
      avatar: '/avatars/elena_rostova_hd.webp',
      tint: 'from-[#FFFBEB] via-white to-[#F9FAFB]',
    },
  ];

  const chatMessages = [
    {
      sender: isVi ? 'Linh Đặng' : 'Linh Dang',
      role: 'PM',
      avatar: '/avatars/sophia_lin_hd.webp',
      time: '10:42',
      mine: false,
      text: isVi
        ? 'Tiến độ tuần này đã đạt 85%, sẵn sàng gửi báo cáo tổng kết cho ban giám đốc.'
        : 'Weekly progress reached 85%, ready to share the summary with leadership.',
    },
    {
      sender: isVi ? 'Hoàng Trần' : 'Hoang Tran',
      role: isVi ? 'Vận hành' : 'Ops',
      avatar: '/avatars/james_carter_hd.webp',
      time: '10:44',
      mine: true,
      text: isVi
        ? 'Đã cập nhật đầy đủ quyền truy cập cho từng chi nhánh trên hệ thống.'
        : 'Updated access permissions for every branch on the workspace.',
    },
  ];

  return (
    <ShowcaseCard
      liveIndicator
      title={isVi ? 'Phòng họp trực tuyến: Chiến lược Q4' : 'Meeting room: Q4 strategy'}
      headerRight={
        <ShowcaseTabBar tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
      }
    >
      {activeTab === 'meet' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {participants.map((p, idx) => (
              <div
                key={p.name}
                className={`relative h-32 sm:h-36 rounded-2xl bg-gradient-to-br ${p.tint} p-3 flex flex-col justify-between overflow-hidden border transition-[border-color,box-shadow] duration-200 ${
                  p.speaking
                    ? 'border-emerald-400 ring-2 ring-emerald-500/15 shadow-[0_6px_16px_rgba(16,185,129,0.1)]'
                    : 'border-[#E4E7EC] shadow-[0_1px_3px_rgba(16,24,40,0.04)] hover:border-[#D0D5DD]'
                }`}
              >
                {/* Top row: minimal status only for active speaker */}
                <div className="flex items-center justify-between gap-2 relative z-10 min-h-[20px]">
                  {p.speaking ? (
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-[10.5px] font-medium text-emerald-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      {isVi ? 'Đang nói' : 'Speaking'}
                    </span>
                  ) : (
                    <span />
                  )}
                </div>

                {/* Center portrait avatar */}
                <div className="self-center relative">
                  <div
                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 border-white shadow-[0_4px_12px_rgba(16,24,40,0.12)] ${
                      idx === 0 && !isCamOn ? 'opacity-40 grayscale' : ''
                    }`}
                  >
                    <img
                      src={p.avatar}
                      alt={p.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span
                    className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                      p.speaking ? 'bg-emerald-500' : 'bg-[#98A2B3]'
                    }`}
                  />
                </div>

                {/* Bottom row: name tag */}
                <div className="flex items-center justify-between gap-1.5 relative z-10">
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-white/90 border border-[#EAECF0] text-[11.5px] font-medium text-[#101828] truncate shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
                    <span className="truncate">{p.name}</span>
                  </span>
                  {idx === 0 && !isMicOn && (
                    <span className="px-1.5 py-0.5 rounded-md bg-rose-50 border border-rose-200 text-rose-600 text-[10px] font-medium shrink-0">
                      {isVi ? 'Tắt mic' : 'Muted'}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Floating TailAdmin Control Dock */}
          <div className="flex justify-center">
            <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl bg-white border border-[#E4E7EC] shadow-[0_4px_12px_rgba(16,24,40,0.06)]">
              <button
                type="button"
                onClick={() => setIsMicOn(!isMicOn)}
                className={`h-9 px-3.5 rounded-xl text-[12.5px] font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
                  isMicOn
                    ? 'bg-[#F9FAFB] hover:bg-[#F2F4F7] text-[#344054]'
                    : 'bg-rose-50 text-rose-600'
                }`}
              >
                {isMicOn ? (
                  <MicIcon className="w-3.5 h-3.5 text-[#FF4D38]" />
                ) : (
                  <MicOffIcon className="w-3.5 h-3.5" />
                )}
                <span>
                  {isMicOn
                    ? isVi ? 'Mic bật' : 'Mic on'
                    : isVi ? 'Mic tắt' : 'Mic muted'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setIsCamOn(!isCamOn)}
                className={`h-9 px-3.5 rounded-xl text-[12.5px] font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
                  isCamOn
                    ? 'bg-[#F9FAFB] hover:bg-[#F2F4F7] text-[#344054]'
                    : 'bg-rose-50 text-rose-600'
                }`}
              >
                {isCamOn ? (
                  <CameraIcon className="w-3.5 h-3.5 text-[#FF4D38]" />
                ) : (
                  <CameraOffIcon className="w-3.5 h-3.5" />
                )}
                <span>
                  {isCamOn
                    ? isVi ? 'Cam bật' : 'Cam on'
                    : isVi ? 'Cam tắt' : 'Cam off'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setIsSharing(!isSharing)}
                className={`h-9 px-3.5 rounded-xl text-[12.5px] font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
                  isSharing
                    ? 'bg-[#FF4D38] text-white shadow-[0_4px_10px_rgba(255,77,56,0.25)]'
                    : 'bg-[#F9FAFB] hover:bg-[#F2F4F7] text-[#344054]'
                }`}
              >
                <ScreenShareIcon className={`w-3.5 h-3.5 ${isSharing ? 'text-white' : 'text-[#FF4D38]'}`} />
                <span>
                  {isSharing
                    ? isVi ? 'Đang chia sẻ' : 'Sharing'
                    : isVi ? 'Chia sẻ màn hình' : 'Share screen'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'chat' && (
        <div className="space-y-3">
          <div className="space-y-2.5">
            {chatMessages.map((msg) => (
              <div
                key={msg.time}
                className={`flex items-start gap-2.5 ${msg.mine ? 'flex-row-reverse' : ''}`}
              >
                <div className="relative shrink-0">
                  <img
                    src={msg.avatar}
                    alt={msg.sender}
                    className="w-8 h-8 rounded-full object-cover border border-white shadow-xs"
                  />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white" />
                </div>
                <div
                  className={`max-w-[82%] p-3 rounded-2xl border ${
                    msg.mine
                      ? 'bg-[#FFF1F0] border-[#FF4D38]/25 rounded-tr-sm'
                      : 'bg-white border-[#E4E7EC] rounded-tl-sm shadow-[0_1px_2px_rgba(16,24,40,0.03)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 text-[11.5px] mb-1">
                    <span className="font-semibold text-[#101828]">
                      {msg.sender}
                      <span className="ml-1.5 font-normal text-[#667085]">
                        · {msg.role}
                      </span>
                    </span>
                    <span className="font-mono tabular-nums text-[#667085]">
                      {msg.time}
                    </span>
                  </div>
                  <p className="text-[13px] text-[#344054] leading-relaxed">
                    {msg.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-2 pl-4 rounded-xl bg-white border border-[#E4E7EC] shadow-[0_1px_2px_rgba(16,24,40,0.03)] text-[13px] flex items-center justify-between gap-2">
            <span className="text-[#98A2B3] truncate">
              {isVi ? 'Nhập tin nhắn trao đổi...' : 'Write a message to the team...'}
            </span>
            <span className="px-3.5 py-1.5 bg-[#FF4D38] text-white rounded-lg text-[12px] font-medium shrink-0">
              {isVi ? 'Gửi' : 'Send'}
            </span>
          </div>
        </div>
      )}

      <div className="mt-4 pt-3 border-t border-[#EAECF0] flex flex-wrap items-center justify-between gap-2 text-[12px]">
        <span className="text-[#667085]">
          {isVi ? 'Họp video & Chat nội bộ cùng một nơi' : 'Team video calls & messaging in one place'}
        </span>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-[11px] font-medium text-emerald-700">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          {isVi ? 'Âm thanh & Video HD' : 'HD audio & video'}
        </span>
      </div>
    </ShowcaseCard>
  );
}
