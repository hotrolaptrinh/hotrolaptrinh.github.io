import React, { useMemo, useState } from 'react';
import { Copy, Mail, MessageCircle, Send } from 'lucide-react';
import { CONTACT } from '../consts';

const ServiceIntakeForm: React.FC = () => {
  const [form, setForm] = useState({
    name: '',
    contact: '',
    tool: '',
    link: '',
    problem: '',
    goal: '',
    deadline: '',
    budget: '',
  });
  const [copied, setCopied] = useState(false);

  const message = useMemo(() => [
    'Chào bạn, mình cần hỗ trợ sửa code vibe code và muốn kiểm tra suất ưu đãi 5 khách đầu tiên.',
    '',
    `Tên: ${form.name || '(chưa ghi)'}`,
    `Liên hệ lại: ${form.contact || '(chưa ghi)'}`,
    `Công cụ AI đã dùng: ${form.tool || '(chưa ghi)'}`,
    `Link repo/demo: ${form.link || '(sẽ gửi file zip sau)'}`,
    `Lỗi hoặc chỗ đang kẹt: ${form.problem || '(chưa ghi)'}`,
    `Kết quả mong muốn: ${form.goal || '(chưa ghi)'}`,
    `Thời hạn mong muốn: ${form.deadline || '(chưa ghi)'}`,
    `Ngân sách dự kiến: ${form.budget || '(nhờ báo giá)'}`,
    '',
    'Mình sẽ không gửi mật khẩu/API key thật trong tin nhắn này.',
  ].join('\n'), [form]);

  const update = (key: keyof typeof form) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => setForm((current) => ({ ...current, [key]: event.target.value }));

  const copyMessage = async () => {
    await navigator.clipboard.writeText(message);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  };

  const inputClass = 'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10';
  const labelClass = 'mb-2 block text-sm font-bold text-slate-700';

  return (
    <form
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 md:p-8"
      onSubmit={(event) => event.preventDefault()}
      aria-label="Form gửi yêu cầu sửa code"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="service-name">Tên của bạn</label>
          <input id="service-name" name="name" type="text" autoComplete="name" className={inputClass} value={form.name} onChange={update('name')} placeholder="Ví dụ: Minh" />
        </div>
        <div>
          <label className={labelClass} htmlFor="service-contact">Zalo, Messenger hoặc email</label>
          <input id="service-contact" name="contact" type="text" autoComplete="email" inputMode="email" aria-describedby="service-contact-hint" className={inputClass} value={form.contact} onChange={update('contact')} placeholder="Cách liên hệ lại nhanh nhất" />
          <p id="service-contact-hint" className="mt-1.5 text-xs text-slate-500">Số Zalo, tên Messenger hoặc email đều được.</p>
        </div>
        <div>
          <label className={labelClass} htmlFor="service-tool">Bạn đã vibe code bằng công cụ nào?</label>
          <input id="service-tool" name="tool" type="text" autoComplete="off" className={inputClass} value={form.tool} onChange={update('tool')} placeholder="Cursor, Lovable, v0, Bolt, AI Studio..." />
        </div>
        <div>
          <label className={labelClass} htmlFor="service-link">Link repo hoặc bản chạy thử</label>
          <input id="service-link" name="link" type="url" autoComplete="url" inputMode="url" className={inputClass} value={form.link} onChange={update('link')} placeholder="GitHub, Vercel... hoặc để trống nếu gửi zip" />
        </div>
        <div className="md:col-span-2">
          <label className={labelClass} htmlFor="service-problem">Đang lỗi hoặc kẹt ở đâu?</label>
          <textarea id="service-problem" name="problem" className={inputClass} rows={4} value={form.problem} onChange={update('problem')} placeholder="Mô tả thao tác dẫn tới lỗi, thông báo lỗi và phần bạn đã thử sửa." />
        </div>
        <div className="md:col-span-2">
          <label className={labelClass} htmlFor="service-goal">Bạn muốn dự án đạt trạng thái nào?</label>
          <textarea id="service-goal" name="goal" className={inputClass} rows={3} value={form.goal} onChange={update('goal')} placeholder="Ví dụ: đăng nhập được, thêm/sửa/xóa dữ liệu và deploy lên Vercel." />
        </div>
        <div>
          <label className={labelClass} htmlFor="service-deadline">Thời hạn mong muốn</label>
          <input id="service-deadline" name="deadline" type="text" autoComplete="off" className={inputClass} value={form.deadline} onChange={update('deadline')} placeholder="Ví dụ: tối thứ Năm" />
        </div>
        <div>
          <label className={labelClass} htmlFor="service-budget">Ngân sách dự kiến</label>
          <select id="service-budget" name="budget" autoComplete="off" className={inputClass} value={form.budget} onChange={update('budget')}>
            <option value="">Nhờ báo giá sau khi xem</option>
            <option>Dưới 150.000đ</option>
            <option>150.000đ đến 400.000đ</option>
            <option>400.000đ đến 1.500.000đ</option>
            <option>Trên 1.500.000đ</option>
          </select>
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
        Form này không tự lưu dữ liệu. Hãy sao chép nội dung rồi gửi qua Zalo/Messenger, hoặc bấm gửi email. Đừng đính kèm mật khẩu, token hay API key thật; hãy thay bằng giá trị mẫu trong file cấu hình.
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" onClick={copyMessage} className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-bold text-white transition hover:bg-indigo-700">
          <Copy size={18} /> {copied ? 'Đã sao chép' : 'Sao chép yêu cầu'}
        </button>
        <a href={CONTACT.zaloUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-bold text-white transition hover:bg-blue-700">
          <MessageCircle size={18} /> Mở Zalo
        </a>
        <a href={CONTACT.messengerUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 font-bold text-slate-700 transition hover:border-cyan-300 hover:text-indigo-600">
          <Send size={18} /> Mở Messenger
        </a>
        <a href={`mailto:${CONTACT.email}?subject=${encodeURIComponent('Yêu cầu sửa code vibe code')}&body=${encodeURIComponent(message)}`} className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 font-bold text-slate-700 transition hover:border-cyan-300 hover:text-indigo-600">
          <Mail size={18} /> Gửi bằng email
        </a>
      </div>
      <p className="sr-only" role="status" aria-live="polite">{copied ? 'Đã sao chép nội dung yêu cầu vào bộ nhớ tạm.' : ''}</p>
    </form>
  );
};

export default ServiceIntakeForm;
