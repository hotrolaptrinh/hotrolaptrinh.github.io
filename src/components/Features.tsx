import React from 'react';
import { FileCheck2, Images, MessageCircle, ShieldCheck } from 'lucide-react';
import type { Feature } from '../types';

const features: Feature[] = [
  {
    title: 'Ảnh giao diện để đối chiếu',
    description: 'Ảnh thật hoặc ảnh mô phỏng đều được ghi nhãn rõ, tránh mua phải sản phẩm khác hình dung.',
    icon: <Images className="h-6 w-6" />,
  },
  {
    title: 'Trạng thái kiểm thử minh bạch',
    description: 'Bản đã chạy runtime, bản còn caveat MySQL/GUI hay chưa test đều ghi ngay trên sản phẩm.',
    icon: <ShieldCheck className="h-6 w-6" />,
  },
  {
    title: 'Xác nhận trước khi thanh toán',
    description: 'Trao đổi mã code, tài liệu đi kèm, cách bàn giao và phạm vi hỗ trợ cài đặt trước khi chuyển tiền.',
    icon: <MessageCircle className="h-6 w-6" />,
  },
  {
    title: 'Tài liệu ghi theo từng bản',
    description: 'Source, database mẫu, hướng dẫn cài đặt, báo cáo hoặc slide có hay không đều nằm trong mô tả.',
    icon: <FileCheck2 className="h-6 w-6" />,
  },
];

const Features: React.FC = () => (
  <section className="border-b border-slate-200 bg-white py-10 md:py-14" aria-label="Cam kết thông tin sản phẩm">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <article key={feature.title} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-indigo-50/60 hover:shadow-lg hover:shadow-slate-200/60">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              {feature.icon}
            </div>
            <h2 className="font-extrabold leading-snug text-slate-950">{feature.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{feature.description}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Features;
