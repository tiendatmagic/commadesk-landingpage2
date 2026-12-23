'use client';

import React, { useState } from 'react';
import {
  CameraIcon,
  CheckIcon,
  FileTextIcon,
  MicIcon,
  MicOffIcon,
  TruckIcon,
} from '@/components/ui/UIIcons';

interface SuiteSimplePreviewProps {
  tabId: string;
  isVi: boolean;
}

export function SuiteSimplePreview({ tabId, isVi }: SuiteSimplePreviewProps) {
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);

  if (tabId === 'work') {
    const tasks = [
      {
        title: isVi ? 'Hoàn thiện báo cáo tháng' : 'Monthly summary report',
        owner: isVi ? 'Linh Đặng' : 'Linh Dang',
        avatar: '/avatars/sophia_lin_hd.webp',
        status: isVi ? 'Hoàn thành' : 'Done',
        tone: 'bg-emerald-50 text-emerald-700',
        done: true,
      },
      {
        title: isVi ? 'Kiểm tra kế hoạch giao hàng' : 'Review delivery schedule',
        owner: isVi ? 'Hoàng Trần' : 'Hoang Tran',
        avatar: '/avatars/james_carter_hd.webp',
        status: isVi ? 'Đang làm' : 'In progress',
        tone: 'bg-[#FFF1F0] text-[#C83220]',
        done: false,
      },
      {
        title: isVi ? 'Cập nhật lịch họp quý' : 'Update quarterly meeting',
        owner: isVi ? 'Hương Vũ' : 'Huong Vu',
        avatar: '/avatars/elena_rostova_hd.webp',
        status: isVi ? 'Hạn hôm nay' : 'Due today',
        tone: 'bg-amber-50 text-amber-700',
        done: false,
      },
    ];

    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between text-[13px] mb-1">
          <span className="font-semibold text-[#101828]">
            {isVi ? 'Công việc tuần này' : 'This week’s tasks'}
          </span>
          <span className="font-mono tabular-nums font-semibold text-[#FF4D38]">78%</span>
        </div>
        <div className="w-full h-2 rounded-full bg-[#EAECF0] overflow-hidden mb-4">
          <div className="bar-fill-in h-full rounded-full bg-[#FF4D38]" style={{ width: '78%' }} />
        </div>

        <div className="space-y-2.5">
          {tasks.map((task, idx) => (
            <div
              key={task.title}
              style={{ animationDelay: `${idx * 90}ms` }}
              className="row-slide-in flex items-center justify-between gap-3 p-3.5 rounded-xl bg-white border border-[#E4E7EC]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border ${
                    task.done
                      ? 'bg-emerald-500 border-emerald-500 text-white'
                      : 'bg-white border-[#D0D5DD]'
                  }`}
                >
                  {task.done && <CheckIcon className="w-3.5 h-3.5" />}
                </span>
                <div className="min-w-0">
                  <p className={`text-[13.5px] font-medium truncate ${task.done ? 'line-through text-[#98A2B3]' : 'text-[#101828]'}`}>
                    {task.title}
                  </p>
                  <p className="text-[12px] text-[#667085]">{task.owner}</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                <img
                  src={task.avatar}
                  alt={task.owner}
                  className="w-7 h-7 rounded-full object-cover border border-[#EAECF0] hidden sm:block"
                />
                <span className={`px-2.5 py-1 rounded-full text-[11.5px] font-medium ${task.tone}`}>
                  {task.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (tabId === 'hr') {
    const staff = [
      {
        name: isVi ? 'Minh Nguyễn' : 'Minh Nguyen',
        dept: isVi ? 'Kinh doanh' : 'Sales',
        avatar: '/avatars/david_chen_hd.webp',
        status: isVi ? 'Vào ca 08:02' : 'In · 08:02',
        tone: 'bg-emerald-50 text-emerald-700',
      },
      {
        name: isVi ? 'Thu Lan' : 'Lan Pham',
        dept: isVi ? 'Hành chính' : 'Admin',
        avatar: '/avatars/sarah_mitchell_hd.webp',
        status: isVi ? 'Vào ca 08:05' : 'In · 08:05',
        tone: 'bg-emerald-50 text-emerald-700',
      },
      {
        name: isVi ? 'Quốc Huy' : 'Huy Tran',
        dept: isVi ? 'Kho vận' : 'Logistics',
        avatar: '/avatars/james_carter_hd.webp',
        status: isVi ? 'Nghỉ phép · Đã duyệt' : 'Leave approved',
        tone: 'bg-[#F2F4F7] text-[#475467]',
      },
    ];

    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between text-[13px] mb-1">
          <span className="font-semibold text-[#101828]">
            {isVi ? 'Chấm công sáng nay' : 'Today’s attendance'}
          </span>
          <span className="font-mono tabular-nums font-semibold text-emerald-600">98%</span>
        </div>
        <div className="w-full h-2 rounded-full bg-[#EAECF0] overflow-hidden mb-4">
          <div className="bar-fill-in h-full rounded-full bg-emerald-500" style={{ width: '98%' }} />
        </div>

        <div className="space-y-2.5">
          {staff.map((person, idx) => (
            <div
              key={person.name}
              style={{ animationDelay: `${idx * 90}ms` }}
              className="row-slide-in flex items-center justify-between gap-3 p-3.5 rounded-xl bg-white border border-[#E4E7EC]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={person.avatar}
                  alt={person.name}
                  className="w-9 h-9 rounded-full object-cover border border-[#EAECF0] shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-[13.5px] font-medium text-[#101828] truncate">{person.name}</p>
                  <p className="text-[12px] text-[#667085]">{person.dept}</p>
                </div>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-[11.5px] font-medium shrink-0 ${person.tone}`}>
                {person.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (tabId === 'docs') {
    const steps = [
      { label: isVi ? 'Soạn thảo' : 'Drafted', done: true },
      { label: isVi ? 'Trưởng phòng duyệt' : 'Manager review', done: true },
      { label: isVi ? 'Giám đốc ký số' : 'Director sign-off', done: false },
    ];

    return (
      <div className="space-y-4">
        <div className="row-slide-in p-4 sm:p-5 rounded-xl bg-white border border-[#E4E7EC] flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-[#FFF1F0] text-[#FF4D38] flex items-center justify-center shrink-0">
            <FileTextIcon className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[14.5px] font-semibold text-[#101828]">
              {isVi ? 'Quyết định ban hành quy chế nội bộ' : 'Internal operating policy update'}
            </p>
            <p className="font-mono text-[12px] text-[#667085] mt-0.5">
              {isVi ? 'Số hiệu: 882/QĐ-VP · Nghị định 30' : 'Ref: 882/2026 · Decree 30'}
            </p>
          </div>
        </div>

        <div className="w-full h-2 rounded-full bg-[#EAECF0] overflow-hidden">
          <div className="bar-fill-in h-full rounded-full bg-[#FF4D38]" style={{ width: '68%' }} />
        </div>

        <div className="space-y-2.5">
          {steps.map((step, idx) => (
            <div
              key={step.label}
              style={{ animationDelay: `${(idx + 1) * 90}ms` }}
              className="row-slide-in flex items-center justify-between gap-3 p-3.5 rounded-xl bg-white border border-[#E4E7EC]"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[12px] font-semibold ${
                    step.done
                      ? 'bg-emerald-500 text-white'
                      : 'bg-[#FFF1F0] text-[#FF4D38] border border-[#FF4D38]/30'
                  }`}
                >
                  {step.done ? <CheckIcon className="w-3.5 h-3.5" /> : idx + 1}
                </span>
                <span className="text-[13.5px] font-medium text-[#101828]">{step.label}</span>
              </div>
              <span
                className={`text-[12px] font-medium ${
                  step.done ? 'text-emerald-600' : 'text-[#FF4D38]'
                }`}
              >
                {step.done ? (isVi ? 'Đã xong' : 'Completed') : isVi ? 'Chờ ký' : 'Pending'}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (tabId === 'fleet') {
    const routes = [
      {
        label: isVi ? 'Xe 29C-882.14 · Kho Tổng → Cầu Giấy' : 'Truck 29C-882 · Main Hub → West',
        status: isVi ? 'Đang giao' : 'In transit',
        pct: 80,
        tone: 'bg-[#FF4D38]',
      },
      {
        label: isVi ? 'Xe 51D-491.02 · Kho Nam → Quận 7' : 'Van 51D-491 · South Hub → D7',
        status: isVi ? 'Đang giao' : 'In transit',
        pct: 48,
        tone: 'bg-amber-500',
      },
      {
        label: isVi ? 'Kho Đà Nẵng · Tồn kho an toàn' : 'Da Nang Warehouse · Stock OK',
        status: isVi ? 'Đủ hàng' : 'Healthy',
        pct: 92,
        tone: 'bg-emerald-500',
      },
    ];

    return (
      <div className="space-y-3">
        {routes.map((route, idx) => (
          <div
            key={route.label}
            style={{ animationDelay: `${idx * 90}ms` }}
            className="row-slide-in p-4 rounded-xl bg-white border border-[#E4E7EC] space-y-2.5"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-lg bg-[#F9FAFB] border border-[#E4E7EC] text-[#344054] flex items-center justify-center shrink-0">
                  <TruckIcon className="w-4 h-4" />
                </span>
                <span className="text-[13.5px] font-medium text-[#101828] truncate">
                  {route.label}
                </span>
              </div>
              <span className="text-[12px] font-medium text-[#667085] shrink-0">
                {route.status}
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-[#EAECF0] overflow-hidden">
              <div
                className={`bar-fill-in h-full rounded-full ${route.tone}`}
                style={{ width: `${route.pct}%`, animationDelay: `${idx * 120 + 150}ms` }}
              />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (tabId === 'meet') {
    const people = [
      { name: isVi ? 'Bạn' : 'You', avatar: '/avatars/sarah_mitchell_hd.webp', speaking: true },
      { name: isVi ? 'Linh Đặng' : 'Linh Dang', avatar: '/avatars/sophia_lin_hd.webp', speaking: false },
      { name: isVi ? 'Hoàng Trần' : 'Hoang Tran', avatar: '/avatars/james_carter_hd.webp', speaking: false },
      { name: isVi ? 'Hương Vũ' : 'Huong Vu', avatar: '/avatars/elena_rostova_hd.webp', speaking: false },
    ];

    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          {people.map((person, idx) => (
            <div
              key={person.name}
              style={{ animationDelay: `${idx * 70}ms` }}
              className={`row-slide-in relative h-28 sm:h-32 rounded-xl bg-white p-3 flex flex-col items-center justify-center gap-2 border ${
                person.speaking ? 'border-emerald-400 ring-2 ring-emerald-500/15' : 'border-[#E4E7EC]'
              }`}
            >
              {person.speaking && (
                <div className="absolute top-2.5 right-2.5 flex items-end gap-[2px] h-3.5" aria-hidden="true">
                  <span className="eq-bar w-[3px] h-full rounded-full bg-emerald-500" style={{ animationDelay: '0ms' }} />
                  <span className="eq-bar w-[3px] h-full rounded-full bg-emerald-500" style={{ animationDelay: '220ms' }} />
                  <span className="eq-bar w-[3px] h-full rounded-full bg-emerald-500" style={{ animationDelay: '440ms' }} />
                </div>
              )}
              <img
                src={person.avatar}
                alt={person.name}
                className={`w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm ${
                  idx === 0 && !camOn ? 'opacity-35 grayscale' : ''
                }`}
              />
              <span className="text-[12.5px] font-medium text-[#101828]">{person.name}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setMicOn((v) => !v)}
            className={`inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl border text-[12.5px] font-medium cursor-pointer transition-colors ${
              micOn ? 'bg-white border-[#E4E7EC] text-[#344054]' : 'bg-rose-50 border-rose-200 text-rose-600'
            }`}
          >
            {micOn ? <MicIcon className="w-3.5 h-3.5 text-[#FF4D38]" /> : <MicOffIcon className="w-3.5 h-3.5" />}
            <span>{micOn ? (isVi ? 'Mic bật' : 'Mic on') : isVi ? 'Mic tắt' : 'Muted'}</span>
          </button>
          <button
            type="button"
            onClick={() => setCamOn((v) => !v)}
            className={`inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl border text-[12.5px] font-medium cursor-pointer transition-colors ${
              camOn ? 'bg-white border-[#E4E7EC] text-[#344054]' : 'bg-rose-50 border-rose-200 text-rose-600'
            }`}
          >
            <CameraIcon className={`w-3.5 h-3.5 ${camOn ? 'text-[#FF4D38]' : ''}`} />
            <span>{camOn ? (isVi ? 'Cam bật' : 'Cam on') : isVi ? 'Cam tắt' : 'Cam off'}</span>
          </button>
        </div>
      </div>
    );
  }

  // Default: 'crm'
  const tickets = [
    {
      title: isVi ? 'Yêu cầu báo giá chi nhánh mới' : 'New branch quote request',
      owner: isVi ? 'Hương Vũ' : 'Huong Vu',
      avatar: '/avatars/elena_rostova_hd.webp',
      status: isVi ? 'Đã phản hồi' : 'Replied',
      tone: 'bg-emerald-50 text-emerald-700',
    },
    {
      title: isVi ? 'Hỗ trợ đổi lịch giao hàng' : 'Delivery reschedule help',
      owner: isVi ? 'Hoàng Trần' : 'Hoang Tran',
      avatar: '/avatars/james_carter_hd.webp',
      status: isVi ? 'Đang xử lý' : 'In progress',
      tone: 'bg-[#FFF1F0] text-[#C83220]',
    },
    {
      title: isVi ? 'Xác nhận hợp đồng gia hạn' : 'Renewal contract check',
      owner: isVi ? 'Linh Đặng' : 'Linh Dang',
      avatar: '/avatars/sophia_lin_hd.webp',
      status: isVi ? 'Chờ xác nhận' : 'Waiting',
      tone: 'bg-amber-50 text-amber-700',
    },
  ];

  return (
    <div className="space-y-2.5">
      <p className="text-[13px] font-semibold text-[#101828] mb-3">
        {isVi ? 'Yêu cầu khách hàng gần đây' : 'Recent customer requests'}
      </p>
      {tickets.map((ticket, idx) => (
        <div
          key={ticket.title}
          style={{ animationDelay: `${idx * 90}ms` }}
          className="row-slide-in flex items-center justify-between gap-3 p-3.5 rounded-xl bg-white border border-[#E4E7EC]"
        >
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={ticket.avatar}
              alt={ticket.owner}
              className="w-9 h-9 rounded-full object-cover border border-[#EAECF0] shrink-0"
            />
            <div className="min-w-0">
              <p className="text-[13.5px] font-medium text-[#101828] truncate">{ticket.title}</p>
              <p className="text-[12px] text-[#667085]">{ticket.owner}</p>
            </div>
          </div>
          <span className={`px-2.5 py-1 rounded-full text-[11.5px] font-medium shrink-0 ${ticket.tone}`}>
            {ticket.status}
          </span>
        </div>
      ))}
    </div>
  );
}
