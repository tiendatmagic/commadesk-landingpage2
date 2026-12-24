'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { NetworkConnectingLines } from './HeroNetworkGraphics';
import {
  ClipboardListIcon,
  FileTextIcon,
  ShieldCheckIcon,
  VideoIcon,
} from '@/components/ui/UIIcons';
import { useLanguage } from '@/i18n/LanguageContext';

export function HeroGraphicNetwork() {
  const { language } = useLanguage();
  const isVi = language === 'vi';
  const stageRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--hx', nx.toFixed(3));
    el.style.setProperty('--hy', ny.toFixed(3));
  };

  const handlePointerLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty('--hx', '0');
    el.style.setProperty('--hy', '0');
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ '--hx': 0, '--hy': 0 } as React.CSSProperties}
      className="relative w-full max-w-[960px] lg:max-w-[1060px] xl:max-w-[1120px] h-[250px] sm:h-[300px] md:h-[330px] mx-auto flex items-center justify-center"
    >
      {/* Subtle Brand Ambient Glow Behind Hub */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] sm:w-[390px] sm:h-[390px] rounded-full bg-[radial-gradient(circle,rgba(255,77,56,0.16)_0%,rgba(255,77,56,0.04)_46%,transparent_72%)]"
      />

      {/* Connecting Lines SVG with Traveling Orange Pulses */}
      <NetworkConnectingLines />

      {/* Subtle Counter-Rotating Dashed Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] sm:w-[270px] sm:h-[270px] rounded-full border border-dashed border-[#FF4D38]/25 animate-orbit-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[285px] h-[285px] sm:w-[375px] sm:h-[375px] rounded-full border border-dashed border-slate-300/70 animate-orbit-reverse-slow"
      />

      {/* Center Hub: Bold Brand Orange Square with Crisp White CommaDesk Mark */}
      <div
        className="relative z-20 flex flex-col items-center justify-center transition-transform duration-300 ease-out"
        style={{
          transform: 'translate3d(calc(var(--hx) * -6px), calc(var(--hy) * -6px), 0)',
        }}
      >
        <div
          className="hero-node-enter relative flex items-center justify-center"
          style={{ animationDelay: '40ms' }}
        >
          <span
            aria-hidden="true"
            className="hub-ring-wave absolute inset-[-6px] rounded-[28px] sm:rounded-[34px] border-2 border-[#FF4D38]/40 pointer-events-none"
          />
          <span
            aria-hidden="true"
            className="hub-ring-wave absolute inset-[-6px] rounded-[28px] sm:rounded-[34px] border border-[#FF4D38]/25 pointer-events-none"
            style={{ animationDelay: '1.4s' }}
          />
          <div className="relative w-24 h-24 sm:w-32 sm:h-32 md:w-[140px] md:h-[140px] rounded-[24px] sm:rounded-[30px] bg-gradient-to-br from-[#FF614A] to-[#E53B27] shadow-[0_18px_40px_rgba(255,77,56,0.34),inset_0_1px_0_rgba(255,255,255,0.28)] flex items-center justify-center border border-white/25 hover:scale-[1.04] transition-transform duration-300 p-5 sm:p-6">
            <Image
              src="/commadesk/logo_CommaDesk.webp"
              alt="CommaDesk Core"
              width={86}
              height={86}
              className="w-full h-full object-contain brightness-0 invert drop-shadow-[0_2px_6px_rgba(0,0,0,0.18)]"
              priority
            />
          </div>
        </div>
      </div>

      {/* Node 1 (Top Left): Amber — Projects */}
      <div
        className="absolute top-[4%] sm:top-[6%] left-[12%] sm:left-[16%] z-10 transition-transform duration-300 ease-out"
        style={{
          transform: 'translate3d(calc(var(--hx) * 12px), calc(var(--hy) * 12px), 0)',
        }}
      >
        <div className="hero-node-enter" style={{ animationDelay: '120ms' }}>
          <Link
            href="/products/work-management"
            title={isVi ? 'Công việc & Dự án' : 'Projects & Tasks'}
            className="node-drift-a group relative w-14 h-14 sm:w-[74px] sm:h-[74px] md:w-[84px] md:h-[84px] rounded-2xl bg-[#F59E0B] text-white flex flex-col items-center justify-center gap-1 shadow-[0_12px_26px_rgba(245,158,11,0.34)] border border-white/80 hover:scale-105 transition-transform duration-250"
          >
            <ClipboardListIcon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" />
            <span className="hidden sm:block text-[10px] font-semibold tracking-tight text-white/95">
              {isVi ? 'Dự án' : 'Projects'}
            </span>
          </Link>
        </div>
      </div>

      {/* Floating Photo Avatar 1 (Left Middle): Real Human Portrait */}
      <div
        className="absolute top-1/2 -translate-y-1/2 left-[1%] sm:left-[3%] z-10 transition-transform duration-300 ease-out"
        style={{
          transform: 'translate3d(calc(var(--hx) * 18px), calc(var(--hy) * 18px), 0)',
        }}
      >
        <div className="hero-node-enter" style={{ animationDelay: '190ms' }}>
          <Link
            href="/products/hr-workforce"
            title={isVi ? 'Nhân sự & Chấm công' : 'HR & Workforce'}
            className="node-drift-b group relative block w-[74px] h-[74px] sm:w-[96px] sm:h-[96px] md:w-[110px] md:h-[110px] rounded-2xl sm:rounded-3xl p-1 bg-white shadow-[0_14px_32px_rgba(16,24,40,0.12)] border border-white hover:scale-105 transition-transform duration-250"
          >
            <div className="w-full h-full rounded-[12px] sm:rounded-[20px] overflow-hidden">
              <Image
                src="/avatars/hero1_man.webp"
                alt="Operations lead"
                width={110}
                height={110}
                className="w-full h-full object-cover"
                priority
              />
            </div>
          </Link>
        </div>
      </div>

      {/* Node 2 (Bottom Left): Sky Blue — Meetings */}
      <div
        className="absolute bottom-[4%] sm:bottom-[5%] left-[12%] sm:left-[16%] z-10 transition-transform duration-300 ease-out"
        style={{
          transform: 'translate3d(calc(var(--hx) * 14px), calc(var(--hy) * 14px), 0)',
        }}
      >
        <div className="hero-node-enter" style={{ animationDelay: '260ms' }}>
          <Link
            href="/products/communication-meet"
            title={isVi ? 'Họp & Giao tiếp' : 'Meetings & Chat'}
            className="node-drift-c group relative w-14 h-14 sm:w-[76px] sm:h-[76px] md:w-[88px] md:h-[88px] rounded-2xl bg-[#0EA5E9] text-white flex flex-col items-center justify-center gap-1 shadow-[0_12px_26px_rgba(14,165,233,0.34)] border border-white/80 hover:scale-105 transition-transform duration-250"
          >
            <VideoIcon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" />
            <span className="hidden sm:block text-[10px] font-semibold tracking-tight text-white/95">
              {isVi ? 'Họp nhóm' : 'Meetings'}
            </span>
          </Link>
        </div>
      </div>

      {/* Node 3 (Top Right): Violet — Documents */}
      <div
        className="absolute top-[4%] sm:top-[6%] right-[12%] sm:right-[16%] z-10 transition-transform duration-300 ease-out"
        style={{
          transform: 'translate3d(calc(var(--hx) * 14px), calc(var(--hy) * 14px), 0)',
        }}
      >
        <div className="hero-node-enter" style={{ animationDelay: '150ms' }}>
          <Link
            href="/products/operations-documents"
            title={isVi ? 'Văn bản & Ký số' : 'Official Documents'}
            className="node-drift-c group relative w-14 h-14 sm:w-[76px] sm:h-[76px] md:w-[88px] md:h-[88px] rounded-2xl bg-[#7C3AED] text-white flex flex-col items-center justify-center gap-1 shadow-[0_12px_26px_rgba(124,58,237,0.34)] border border-white/80 hover:scale-105 transition-transform duration-250"
          >
            <FileTextIcon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" />
            <span className="hidden sm:block text-[10px] font-semibold tracking-tight text-white/95">
              {isVi ? 'Văn bản' : 'Docs'}
            </span>
          </Link>
        </div>
      </div>

      {/* Node 4 (Right Middle): Emerald — Security & RBAC */}
      <div
        className="absolute top-1/2 -translate-y-1/2 right-[1%] sm:right-[3%] z-10 transition-transform duration-300 ease-out"
        style={{
          transform: 'translate3d(calc(var(--hx) * 18px), calc(var(--hy) * 18px), 0)',
        }}
      >
        <div className="hero-node-enter" style={{ animationDelay: '220ms' }}>
          <Link
            href="/products/security-platform"
            title={isVi ? 'Bảo mật & Phân quyền' : 'Security & Roles'}
            className="node-drift-a group relative w-[74px] h-[74px] sm:w-[96px] sm:h-[96px] md:w-[108px] md:h-[108px] rounded-2xl sm:rounded-3xl bg-[#10B981] text-white flex flex-col items-center justify-center gap-1.5 shadow-[0_14px_30px_rgba(16,185,129,0.3)] border border-white/80 hover:scale-105 transition-transform duration-250"
          >
            <ShieldCheckIcon className="w-7 h-7 sm:w-9 sm:h-9 md:w-10 md:h-10" />
            <span className="hidden sm:block text-[11px] font-semibold tracking-tight text-white/95">
              {isVi ? 'Bảo mật' : 'Security'}
            </span>
          </Link>
        </div>
      </div>

      {/* Floating Photo Avatar 2 (Bottom Right): Real Human Portrait */}
      <div
        className="absolute bottom-[4%] sm:bottom-[5%] right-[12%] sm:right-[16%] z-10 transition-transform duration-300 ease-out"
        style={{
          transform: 'translate3d(calc(var(--hx) * 12px), calc(var(--hy) * 12px), 0)',
        }}
      >
        <div className="hero-node-enter" style={{ animationDelay: '290ms' }}>
          <Link
            href="/products/crm-helpdesk"
            title={isVi ? 'Khách hàng & Hỗ trợ' : 'Sales & Support'}
            className="node-drift-b group relative block w-16 h-16 sm:w-[78px] sm:h-[90px] md:w-[86px] md:h-[98px] rounded-2xl p-1 bg-white shadow-[0_14px_32px_rgba(16,24,40,0.12)] border border-white hover:scale-105 transition-transform duration-250"
          >
            <div className="w-full h-full rounded-[12px] overflow-hidden">
              <Image
                src="/avatars/hero1_woman.webp"
                alt="Customer specialist"
                width={86}
                height={98}
                className="w-full h-full object-cover"
                priority
              />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
