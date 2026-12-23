'use client';

import React, { useState } from 'react';
import { ZapIcon } from '@/components/ui/UIIcons';
import { ShowcaseCard, ShowcaseTabBar } from '@/components/ui/ShowcaseCard';

interface Props {
  isVi?: boolean;
}

export function InteractiveKanbanFlow({ isVi }: Props) {
  const [activeTab, setActiveTab] = useState<'sprint' | 'gantt'>('sprint');
  const [activeTask, setActiveTask] = useState<number>(2);

  const tabs = [
    { id: 'sprint' as const, label: isVi ? 'Bảng việc' : 'Task board' },
    { id: 'gantt' as const, label: isVi ? 'Lịch tiến độ' : 'Timeline' },
  ];

  const columns = [
    {
      id: 1,
      title: isVi ? 'Chờ xử lý' : 'Backlog',
      count: isVi ? '4 việc' : '4 tasks',
      dot: 'bg-[#98A2B3]',
      badgeBg: 'bg-[#F2F4F7] text-[#475467]',
      bar: 'bg-[#98A2B3]',
      pct: 25,
    },
    {
      id: 2,
      title: isVi ? 'Đang làm' : 'In progress',
      count: isVi ? '6 việc' : '6 tasks',
      dot: 'bg-[#FF4D38]',
      badgeBg: 'bg-[#FFF1F0] text-[#C83220]',
      bar: 'bg-[#FF4D38]',
      pct: 62,
    },
    {
      id: 3,
      title: isVi ? 'Đang duyệt' : 'In review',
      count: isVi ? '3 việc' : '3 tasks',
      dot: 'bg-amber-500',
      badgeBg: 'bg-amber-50 text-amber-700',
      bar: 'bg-amber-500',
      pct: 82,
    },
    {
      id: 4,
      title: isVi ? 'Hoàn thành' : 'Done',
      count: isVi ? '12 việc' : '12 tasks',
      dot: 'bg-emerald-500',
      badgeBg: 'bg-emerald-50 text-emerald-700',
      bar: 'bg-emerald-500',
      pct: 100,
    },
  ];

  const ganttRows = [
    {
      label: isVi ? 'Giai đoạn 1: Chuẩn hóa bảng công việc phòng ban' : 'Phase 1: Department task rollout',
      progress: '90%',
      width: '90%',
      color: 'bg-[#101828]',
    },
    {
      label: isVi ? 'Giai đoạn 2: Phân quyền phụ trách theo chi nhánh' : 'Phase 2: Branch-scoped permissions',
      progress: '75%',
      width: '75%',
      color: 'bg-[#FF4D38]',
    },
    {
      label: isVi ? 'Giai đoạn 3: Tổng hợp nhật ký giờ làm theo tuần' : 'Phase 3: Weekly worklog summaries',
      progress: '55%',
      width: '55%',
      color: 'bg-amber-500',
    },
    {
      label: isVi ? 'Giai đoạn 4: Nghiệm thu tiến độ & đối soát' : 'Phase 4: Milestone sign-off & review',
      progress: '35%',
      width: '35%',
      color: 'bg-emerald-500',
    },
  ];

  return (
    <ShowcaseCard
      liveIndicator
      title={isVi ? 'Bảng công việc & Tiến độ dự án' : 'Task Board & Project Timeline'}
      headerRight={
        <ShowcaseTabBar tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
      }
    >
      {activeTab === 'sprint' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {columns.map((col) => {
              const isSelected = activeTask === col.id;
              return (
                <button
                  type="button"
                  key={col.id}
                  onClick={() => setActiveTask(col.id)}
                  className={`p-4 rounded-2xl border text-left transition-[border-color,box-shadow,background-color] duration-150 cursor-pointer ${
                    isSelected
                      ? 'border-[#FF4D38] bg-white ring-2 ring-[#FF4D38]/10 shadow-[0_6px_16px_rgba(255,77,56,0.08)]'
                      : 'border-[#E4E7EC] hover:border-[#D0D5DD] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.03)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className={`w-2 h-2 rounded-full shrink-0 ${col.dot}`} />
                      <p className="text-[13px] font-semibold text-[#101828] truncate">
                        {col.title}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`inline-flex font-mono tabular-nums text-[11px] font-medium px-2 py-0.5 rounded-full ${col.badgeBg}`}
                  >
                    {col.count}
                  </span>
                  <div className="w-full bg-[#F2F4F7] h-2 rounded-full overflow-hidden mt-3.5">
                    <div
                      className={`h-full rounded-full transition-[width] duration-300 ${col.bar}`}
                      style={{ width: `${col.pct}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#E4E7EC] shadow-[0_1px_2px_rgba(16,24,40,0.03)] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FFF1F0] text-[#FF4D38] flex items-center justify-center shrink-0">
                <ZapIcon className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[13.5px] font-semibold text-[#101828]">
                  {isVi ? 'Cập nhật trạng thái công việc tức thì' : 'Instant task status updates'}
                </p>
                <p className="text-[12.5px] text-[#667085]">
                  {isVi
                    ? 'Đồng bộ ngay tới toàn bộ thành viên trong dự án'
                    : 'Shared visibility across every assigned team member'}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 font-mono tabular-nums text-[12px] font-medium text-emerald-700">
              +17% {isVi ? 'tuần này' : 'this week'}
            </span>
          </div>
        </div>
      )}

      {activeTab === 'gantt' && (
        <div className="space-y-3">
          {ganttRows.map((item) => (
            <div
              key={item.label}
              className="p-4 rounded-2xl bg-white border border-[#E4E7EC] shadow-[0_1px_2px_rgba(16,24,40,0.03)]"
            >
              <div className="flex justify-between gap-3 text-[13px] font-medium text-[#101828] mb-2.5">
                <span>{item.label}</span>
                <span className="font-mono tabular-nums text-[#475467] font-semibold">
                  {item.progress}
                </span>
              </div>
              <div className="w-full bg-[#F2F4F7] h-2.5 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-[width] duration-300 ${item.color}`}
                  style={{ width: item.width }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </ShowcaseCard>
  );
}
