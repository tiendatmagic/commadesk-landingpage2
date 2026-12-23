'use client';

import React from 'react';

export interface ShowcaseTabItem<T extends string = string> {
  id: T;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
}

export interface ShowcaseTabBarProps<T extends string = string> {
  tabs: ShowcaseTabItem<T>[];
  activeTab: T;
  onChange: (id: T) => void;
  className?: string;
  compact?: boolean;
}

export function ShowcaseTabBar<T extends string = string>({
  tabs,
  activeTab,
  onChange,
  className = '',
  compact = false,
}: ShowcaseTabBarProps<T>) {
  return (
    <div
      className={`inline-flex items-center gap-1 p-1 bg-[#F2F4F7] rounded-xl border border-[#E4E7EC] ${className}`}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={`inline-flex items-center gap-1.5 rounded-lg font-medium transition-[background-color,color,box-shadow] duration-150 cursor-pointer whitespace-nowrap ${
              compact ? 'px-2.5 py-1 text-[12px]' : 'px-3 py-1.5 text-[12.5px]'
            } ${
              isActive
                ? 'bg-white text-[#101828] shadow-[0_1px_3px_rgba(16,24,40,0.08),0_1px_2px_rgba(16,24,40,0.04)]'
                : 'text-[#667085] hover:text-[#101828]'
            }`}
          >
            {tab.icon && (
              <span className={isActive ? 'text-[#FF4D38]' : 'text-[#667085]'}>
                {tab.icon}
              </span>
            )}
            <span>{tab.label}</span>
            {tab.badge !== undefined && (
              <span
                className={`font-mono tabular-nums text-[10px] font-medium px-1.5 py-0.5 rounded-md ${
                  isActive
                    ? 'bg-[#FFF1F0] text-[#C83220]'
                    : 'bg-[#E4E7EC]/70 text-[#475467]'
                }`}
              >
                {tab.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export interface ShowcaseCardProps {
  title?: string;
  liveIndicator?: boolean;
  headerRight?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
}

export function ShowcaseCard({
  title,
  liveIndicator = false,
  headerRight,
  children,
  className = '',
  bodyClassName = '',
}: ShowcaseCardProps) {
  const hasHeader = Boolean(title || headerRight);

  return (
    <div
      className={`relative w-full rounded-2xl overflow-hidden bg-white border border-[#E4E7EC] shadow-[0_1px_3px_rgba(16,24,40,0.04),0_4px_12px_rgba(16,24,40,0.02)] text-left font-sans select-none ${className}`}
    >
      {hasHeader && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3.5 bg-white border-b border-[#EAECF0]">
          {title ? (
            <div className="flex items-center gap-2.5 min-w-0">
              {liveIndicator && (
                <span className="w-2 h-2 rounded-full bg-emerald-500 ring-4 ring-emerald-50 shrink-0" />
              )}
              <span className="text-[13.5px] font-semibold text-[#101828] truncate">
                {title}
              </span>
            </div>
          ) : (
            <div />
          )}

          {headerRight && <div className="shrink-0">{headerRight}</div>}
        </div>
      )}

      <div className={`p-3.5 sm:p-5 bg-[#F9FAFB] ${bodyClassName}`}>{children}</div>
    </div>
  );
}
