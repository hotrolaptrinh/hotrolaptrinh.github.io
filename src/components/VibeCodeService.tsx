import React from 'react';
import { ArrowRight, Bug, Database, Layers, Rocket, ShieldCheck, Timer, Wrench } from 'lucide-react';
import IconBadge, { type IconTone } from './IconBadge';

const painPoints: { icon: typeof Bug; tone: IconTone; text: string }[] = [
  { icon: Bug, tone: 'rose', text: 'AI viết xong nhưng chạy không được, sửa chỗ này lại hỏng chỗ khác' },
  { icon: Database, tone: 'amber', text: 'Đăng nhập, database, thanh toán hoặc deploy cứ lỗi vòng vòng' },
  { icon: Layers, tone: 'violet', text: 'Code chắp vá, trùng lặp, không biết nên giữ phần nào' },
  { icon: Timer, tone: 'cyan', text: 'Sắp demo hoặc nộp bài mà luồng chính vẫn chưa ổn' },
];

const VibeCodeService: React.FC = () => (
  <section className="photo-hero-webdev pattern-grid-light relative overflow-hidden py-12 text-white md:py-14">
    <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
      <div>
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-cyan-300">
          <Wrench size={15} /> Ưu đãi mở dịch vụ cho 5 khách đầu tiên
        </div>
        <h2 className="text-2xl font-extrabold leading-tight md:text-3xl">
          Code AI viết đang kẹt? Gửi qua, mình chẩn đoán và sửa tới khi chạy được luồng chính.
        </h2>
        <p className="mt-4 leading-relaxed text-slate-300">
          Nhận dự án làm bằng ChatGPT, Claude, Cursor, Lovable, v0, Bolt, Replit, AI Studio và các công cụ tương tự. Báo phạm vi và giá trước khi sửa, bàn giao kèm phần đã thay đổi để bạn hiểu và tự vận hành tiếp.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="/dich-vu-sua-code/" className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-cyan-300">
            Xem gói sửa code <ArrowRight size={18} />
          </a>
          <a href="/dich-vu-sua-code/#gui-yeu-cau" className="inline-flex items-center gap-2 rounded-xl border border-slate-600 px-6 py-3 font-bold text-white transition hover:border-cyan-300 hover:text-cyan-200">
            Gửi tình trạng dự án
          </a>
        </div>
        <p className="mt-5 flex items-start gap-2 text-sm text-slate-400">
          <ShieldCheck className="mt-0.5 shrink-0 text-emerald-400" size={18} />
          Không cần gửi mật khẩu hay API key thật. Chỉ gửi repo, file zip đã bỏ secret và mô tả lỗi.
        </p>
      </div>

        <div className="pattern-dots-light relative rounded-3xl border border-slate-700/70 bg-slate-900/95 p-6 shadow-2xl md:p-8">
        <h3 className="flex items-center gap-3 text-xl font-bold"><IconBadge icon={Bug} tone="rose" size={20} className="h-10 w-10 rounded-xl" /> Những ca thường gặp</h3>
        <ul className="mt-6 space-y-4">
          {painPoints.map(({ icon: Icon, tone, text }) => (
            <li key={text} className="flex items-start gap-3 text-slate-200">
              <IconBadge icon={Icon} tone={tone} size={16} className="mt-0.5 h-8 w-8 rounded-lg" />
              <span className="leading-6">{text}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-slate-800 p-4">
            <p className="text-sm text-slate-400">Chẩn đoán</p>
            <p className="mt-1 text-xl font-extrabold">25.000đ <span className="text-sm font-medium text-slate-500 line-through">99.000đ</span></p>
          </div>
          <div className="rounded-2xl bg-slate-800 p-4">
            <p className="text-sm text-slate-400">Gỡ lỗi tập trung</p>
            <p className="mt-1 text-xl font-extrabold">từ 75.000đ <span className="text-sm font-medium text-slate-500 line-through">199.000đ</span></p>
          </div>
          <div className="rounded-2xl bg-slate-800 p-4">
            <p className="text-sm text-slate-400">Cứu dự án</p>
            <p className="mt-1 text-xl font-extrabold">từ 199.000đ <span className="text-sm font-medium text-slate-500 line-through">499.000đ</span></p>
          </div>
        </div>
        <p className="mt-5 flex items-center gap-2 text-sm text-slate-400">
          <Rocket size={17} className="text-cyan-300" /> Giá ưu đãi áp dụng cho 5 khách đầu tiên xác nhận suất. Phí chẩn đoán được trừ vào phí sửa nếu bạn làm tiếp.
        </p>
      </div>
    </div>
  </section>
);

export default VibeCodeService;
