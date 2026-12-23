'use client';

import React from 'react';
import { Navbar } from '@/components/header/Navbar';
import { Footer } from '@/components/footer/Footer';
import { SubpageHero } from '@/components/subpage/SubpageHero';
import { SubpageFeaturesGrid, SubpageFeatureItem } from '@/components/subpage/SubpageFeaturesGrid';
import { SubpageCTA } from '@/components/subpage/SubpageCTA';
import { useLanguage } from '@/i18n/LanguageContext';

import { InteractiveCRMPipeline } from '@/components/showcase/InteractiveCRMPipeline';

export default function CRMHelpdeskPage() {
  const { language } = useLanguage();
  const isVi = language === 'vi';

  const visualPreview = <InteractiveCRMPipeline isVi={isVi} />;

  const features: SubpageFeatureItem[] = isVi
    ? [
        {
          id: 'crm-pipeline',
          tag: 'Kinh doanh',
          title: 'Quản Lý Cơ Hội Bán Hàng',
          description: 'Theo dõi khách hàng tiềm năng, báo giá và doanh thu dự kiến theo từng bước.',
          metricBadge: { label: 'Theo dõi', value: 'Theo từng giai đoạn' },
        },
        {
          id: 'helpdesk-queues',
          tag: 'Hỗ trợ',
          title: 'Hàng Đợi Yêu Cầu Hỗ Trợ',
          description: 'Tiếp nhận yêu cầu, giao người phụ trách và nhắc hạn phản hồi tự động.',
          metricBadge: { label: 'Kiểm soát', value: 'Nhắc hạn phản hồi' },
        },
        {
          id: 'customer-360',
          tag: 'Khách hàng',
          title: 'Hồ Sơ Khách Hàng 360°',
          description: 'Tổng hợp hợp đồng, lịch sử giao dịch và nhật ký hỗ trợ trên một màn hình.',
          metricBadge: { label: 'Tổng hợp', value: 'Lịch sử đầy đủ' },
        },
        {
          id: 'hr-helpdesk-widget',
          tag: 'Hỗ trợ nội bộ',
          title: 'Kênh Hỗ Trợ HR Nội Bộ',
          description: 'Nhân viên gửi yêu cầu hỗ trợ về nhân sự, hành chính ngay trên không gian làm việc.',
          metricBadge: { label: 'Phân loại', value: 'Định tuyến tự động' },
        },
        {
          id: 'omnichannel',
          tag: 'Đa kênh',
          title: 'Tiếp Nhận Đa Kênh',
          description: 'Tự động tạo ticket từ Email, Chat trực tuyến và cổng tự phục vụ của khách hàng.',
          metricBadge: { label: 'Kênh nhận', value: 'Email, Chat & Cổng web' },
        },
        {
          id: 'knowledge-base',
          tag: 'Tri thức',
          title: 'Kho Tri Thức Tự Phục Vụ',
          description: 'Lưu trữ bài viết hướng dẫn xử lý thường gặp giúp khách hàng tự tra cứu và đánh giá CSAT.',
          metricBadge: { label: 'Tự phục vụ', value: 'Hướng dẫn & CSAT' },
        },
      ]
    : [
        {
          id: 'crm-pipeline',
          tag: 'Sales',
          title: 'Sales Pipeline',
          description: 'Track leads, proposals, and closed deals with clear revenue forecasts.',
          metricBadge: { label: 'Tracking', value: 'Stage Pipeline' },
        },
        {
          id: 'helpdesk-queues',
          tag: 'Support',
          title: 'Support Queues & Deadlines',
          description: 'Route incoming requests automatically and track response time limits.',
          metricBadge: { label: 'Tracking', value: 'Response Deadlines' },
        },
        {
          id: 'customer-360',
          tag: 'Customer',
          title: 'Customer 360° View',
          description: 'Unified customer record combining signed contracts, billing, and support history.',
          metricBadge: { label: 'Records', value: 'Full History' },
        },
        {
          id: 'hr-helpdesk-widget',
          tag: 'Internal Desk',
          title: 'Internal HR Support Desk',
          description: 'In-app HR request widget enabling employees to log and track workplace queries.',
          metricBadge: { label: 'Routing', value: 'Auto-Assigned' },
        },
        {
          id: 'omnichannel',
          tag: 'Omnichannel',
          title: 'Multi-Channel Ticket Intake',
          description: 'Convert incoming emails, live chat messages, and self-service portal forms into tickets.',
          metricBadge: { label: 'Channels', value: 'Mail, Chat & Portal' },
        },
        {
          id: 'knowledge-base',
          tag: 'Knowledge',
          title: 'Self-Service Knowledge Base',
          description: 'Publish help articles for common issues and collect post-resolution CSAT ratings.',
          metricBadge: { label: 'Support', value: 'Guides & CSAT' },
        },
      ];

  return (
    <>
      <Navbar />

      <main className="max-w-[1536px] mx-auto flex flex-col gap-6 sm:gap-10 md:gap-12 lg:gap-14 relative px-2.5 sm:px-6 lg:px-8 pb-4 sm:pb-6 md:pb-6 lg:pb-6">
        <SubpageHero
          categoryBadge={isVi ? 'Phân hệ Khách hàng & Hỗ trợ' : 'CRM & Helpdesk Module'}
          title={
            isVi
              ? ['Chăm sóc khách hàng bài bản', 'Quản lý cơ hội bán hàng rõ ràng']
              : ['Structured customer support', 'Clear sales pipelines']
          }
          subtitle={
            isVi
              ? 'Quản lý cơ hội bán hàng, hàng đợi hỗ trợ và yêu cầu nhân sự nội bộ trên một màn hình.'
              : 'Manage sales deals, customer support queues, and internal HR requests in one place.'
          }
          tags={
            isVi
              ? [
                  'Cơ hội bán hàng',
                  'Hàng đợi hỗ trợ',
                  'Nhắc hạn phản hồi',
                  'Hồ sơ khách hàng 360°',
                  'Tiếp nhận đa kênh',
                ]
              : [
                  'Sales Pipeline',
                  'Support Queues',
                  'Response Timers',
                  'Customer 360°',
                  'Multi-Channel Intake',
                ]
          }
          visualPreview={visualPreview}
        />

        <SubpageFeaturesGrid
          badge={isVi ? 'Khả năng cốt lõi' : 'Core Capabilities'}
          title={isVi ? 'Bộ công cụ quản lý khách hàng & Dịch vụ' : 'CRM & Customer Support Capabilities'}
          subtitle={
            isVi
              ? 'Theo dõi xuyên suốt từ cơ hội bán hàng đến tiếp nhận và xử lý yêu cầu hỗ trợ sau bán.'
              : 'Follow every account from initial sales deal to ongoing customer support requests.'
          }
          features={features}
        />

        <SubpageCTA moduleName={isVi ? 'Khách hàng & Hỗ trợ' : 'CRM & Helpdesk'} />

        <Footer />
      </main>
    </>
  );
}
