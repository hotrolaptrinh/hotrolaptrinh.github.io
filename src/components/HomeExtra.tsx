import React from 'react';
import { ArrowRight, MessageCircle, Search } from 'lucide-react';
import { CONTACT } from '../consts';

const HomeExtra: React.FC = () => (
  <section className="bg-gray-50 py-16 md:py-20">
    <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
      <article className="rounded-3xl bg-indigo-700 p-8 text-white shadow-xl shadow-indigo-200">
        <Search size={32} className="text-indigo-200" />
        <h2 className="mt-5 text-2xl font-extrabold md:text-3xl">Chưa thấy code đúng nhu cầu?</h2>
        <p className="mt-4 leading-relaxed text-slate-300">
          Nhắn chủ đề, công nghệ và thời hạn. Nếu kho hiện tại chưa có bản phù hợp, bạn sẽ được báo rõ thay vì nhận một sản phẩm gần giống nhưng không dùng được.
        </p>
        <a href={CONTACT.zaloUrl} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-indigo-700 transition hover:bg-indigo-50">
          <MessageCircle size={18} /> Hỏi qua Zalo
        </a>
      </article>

      <article className="rounded-3xl border border-slate-200 bg-white p-8">
        <h2 className="text-2xl font-extrabold text-slate-900 md:text-3xl">Mua code thế nào?</h2>
        <ol className="mt-5 space-y-3 leading-relaxed text-slate-600">
          <li><strong className="text-slate-900">1.</strong> Chọn sản phẩm và xem kỹ ảnh, công nghệ, yêu cầu môi trường.</li>
          <li><strong className="text-slate-900">2.</strong> Nhắn mã sản phẩm qua Zalo hoặc Messenger để xác nhận giá và tài liệu đi kèm.</li>
          <li><strong className="text-slate-900">3.</strong> Thống nhất cách thanh toán, bàn giao và phạm vi hỗ trợ cài đặt trước khi chuyển tiền.</li>
        </ol>
        <a href="/products/" className="mt-7 inline-flex items-center gap-2 font-bold text-indigo-600 hover:text-indigo-900">
          Xem source code đang bán <ArrowRight size={18} />
        </a>
      </article>
    </div>
  </section>
);

export default HomeExtra;
