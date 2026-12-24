'use client';

import React, { useEffect, useState } from 'react';
import { TextBlurWipe } from '@/components/ui/TextBlurWipe';
import { ArrowRightIcon } from '@/components/ui/UIIcons';
import { SpotlightCard } from '@/components/ui/SpotlightCard';

export interface SubpageFeatureItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  icon?: React.ReactNode;
  metricBadge?: {
    value: string;
    label: string;
  };
}

interface SubpageFeaturesGridProps {
  badge: string;
  title: string;
  subtitle: string;
  features: SubpageFeatureItem[];
}

export function SubpageFeaturesGrid({
  badge,
  title,
  subtitle,
  features,
}: SubpageFeaturesGridProps) {
  const [activeId, setActiveId] = useState<string>(features[0]?.id ?? '');

  // Scroll-Spy: tự động highlight mục lục sticky bên trái theo vị trí cuộn
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined' || features.length === 0) return;

    const elements = features
      .map((item) => document.getElementById(`feature-${item.id}`))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id.replace(/^feature-/, '');
          setActiveId(id);
        }
      },
      {
        rootMargin: '-28% 0px -45% 0px',
        threshold: [0.1, 0.35, 0.65],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [features]);

  const handleJump = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(`feature-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="capabilities"
      className="canvas-card scroll-mt-24 bg-white rounded-2xl sm:rounded-3xl border border-[#E4E7EC] overflow-hidden relative pt-14 sm:pt-20 pb-14 sm:pb-20 px-4 sm:px-8 lg:px-12"
    >
      <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Sticky Storytelling Rail */}
        <div className="scroll-blur-reveal lg:col-span-4 lg:sticky lg:top-28">
          <p className="text-[13px] font-medium text-[#FF4D38] mb-2">
            {badge}
          </p>
          <TextBlurWipe
            as="h2"
            className="text-[28px] sm:text-4xl font-semibold text-[#111827] tracking-[-0.025em] leading-[1.12]"
          >
            {title}
          </TextBlurWipe>
          <p className="mt-3 text-[15px] text-[#4B5565] leading-relaxed">
            {subtitle}
          </p>

          {/* Clickable Scroll-Spy Feature Index */}
          <nav className="hidden lg:block mt-8 pt-6 border-t border-[#E4E7EC] space-y-1">
            {features.map((item, idx) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleJump(item.id)}
                  className={`relative w-full flex items-center justify-between gap-3 pl-4 pr-3 py-2.5 rounded-xl text-left cursor-pointer transition-[background-color,color,transform] duration-200 ${
                    isActive
                      ? 'bg-[#FFF5F3] text-[#111827] font-semibold translate-x-0.5'
                      : 'text-[#4B5565] hover:bg-[#F9FAFB] hover:text-[#111827]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-2 bottom-2 w-[3px] rounded-full bg-[#FF4D38] transition-opacity duration-200 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                  <span className="flex items-center gap-3 min-w-0">
                    <span
                      className={`font-mono tabular-nums text-[12px] font-medium shrink-0 transition-colors ${
                        isActive ? 'text-[#FF4D38]' : 'text-[#98A2B3]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[14px] truncate">{item.title}</span>
                  </span>
                  <ArrowRightIcon
                    className={`w-3.5 h-3.5 text-[#FF4D38] shrink-0 transition-[opacity,transform] duration-200 ${
                      isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-1'
                    }`}
                  />
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right Editorial Feature Panels */}
        <div className="lg:col-span-8 border-t border-[#E4E7EC]">
          {features.map((item, idx) => {
            const isActive = activeId === item.id;
            return (
              <div
                key={item.id}
                id={`feature-${item.id}`}
                style={{ transitionDelay: `${Math.min(idx * 55, 260)}ms` }}
                className="scroll-fade-up border-b border-[#E4E7EC]"
              >
                <SpotlightCard
                  onMouseEnter={() => setActiveId(item.id)}
                  className={`group relative py-7 sm:py-9 pl-5 sm:pl-7 pr-3 sm:pr-6 -mx-3 sm:-mx-6 rounded-2xl transition-[background-color,box-shadow] duration-250 flex flex-col sm:flex-row sm:items-start justify-between gap-5 ${
                    isActive
                      ? 'bg-[#F9FAFB]'
                      : 'hover:bg-[#F9FAFB]/70'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-1.5 top-5 bottom-5 w-[3px] rounded-full bg-[#FF4D38] transition-opacity duration-200 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                  <div className="flex items-start gap-4 sm:gap-5 min-w-0 flex-1">
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center font-mono tabular-nums text-[13px] font-semibold shrink-0 transition-[background-color,color,transform,box-shadow] duration-250 ${
                        isActive
                          ? 'bg-[#FF4D38] text-white scale-105 shadow-[0_6px_16px_rgba(255,77,56,0.28)]'
                          : 'bg-[#FFF5F3] text-[#FF4D38]'
                      }`}
                    >
                      {item.icon ?? String(idx + 1).padStart(2, '0')}
                    </span>

                    <div className="min-w-0">
                      <p className="text-[12px] font-medium text-[#6B7280] mb-1">
                        {item.tag}
                      </p>
                      <h3 className="text-[20px] sm:text-[22px] font-semibold text-[#111827] tracking-[-0.015em]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[15px] text-[#4B5565] leading-relaxed max-w-xl">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {item.metricBadge && (
                    <div className="pl-14 sm:pl-0 sm:text-right shrink-0">
                      <span className="block text-[11.5px] text-[#6B7280]">
                        {item.metricBadge.label}
                      </span>
                      <span className="inline-block mt-1 px-3 py-1 rounded-full bg-white border border-[#E4E7EC] font-mono tabular-nums text-[12px] font-medium text-[#111827] shadow-[0_1px_3px_rgba(16,24,40,0.04)]">
                        {item.metricBadge.value}
                      </span>
                    </div>
                  )}
                </SpotlightCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
