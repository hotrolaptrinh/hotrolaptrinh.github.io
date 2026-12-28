import React from 'react';
import { Code2, Facebook, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { CONTACT } from '../consts';

const Footer: React.FC = () => (
  <footer className="pattern-dots relative border-t border-gray-100 bg-white pb-8 pt-12">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-9 grid grid-cols-1 gap-9 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1fr_1fr]">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="icon-chip tone-indigo rounded-lg p-1.5"><Code2 size={20} aria-hidden="true" /></div>
            <span className="text-xl font-bold text-slate-800">Hỗ Trợ <span className="text-indigo-600">Lập Trình</span></span>
          </div>
          <p className="text-sm leading-relaxed text-gray-600">
            Sàn source code đồ án chỉ hiển thị sản phẩm đã kiểm thử, ảnh giao diện thật và tài liệu bàn giao rõ ràng; đồng thời nhận chẩn đoán và sửa dự án vibe code đang lỗi.
          </p>
          <div className="flex gap-2.5">
            <a href={CONTACT.facebookUrl} className="icon-chip tone-sky h-11 w-11 rounded-xl transition hover:-translate-y-0.5" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={18} aria-hidden="true" /></a>
            <a href={CONTACT.zaloUrl} className="icon-chip tone-cyan h-11 w-11 rounded-xl transition hover:-translate-y-0.5" target="_blank" rel="noreferrer" aria-label="Zalo"><MessageCircle size={18} aria-hidden="true" /></a>
            <a href={CONTACT.telegramUrl} className="icon-chip tone-violet h-11 w-11 rounded-xl transition hover:-translate-y-0.5" target="_blank" rel="noreferrer" aria-label="Telegram"><Send size={18} aria-hidden="true" /></a>
          </div>
        </div>

        <div>
          <h2 className="mb-4 font-bold text-gray-900">Source code</h2>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><a href="/products/" className="hover:text-indigo-600">Tất cả sản phẩm</a></li>
            <li><a href="/products/?test=smoke" className="hover:text-indigo-600">Bản đã kiểm thử</a></li>
            <li><a href="/huong-dan-mua-source-code-do-an/" className="hover:text-indigo-600">Hướng dẫn mua source code</a></li>
            <li><a href="/code-do-an/" className="hover:text-indigo-600">Code đồ án trọn bộ</a></li>
            <li><a href="/do-an-cntt/" className="hover:text-indigo-600">Đồ án CNTT</a></li>
            <li><a href="/de-tai-do-an-cntt-de-lam/" className="hover:text-indigo-600">Đề tài đồ án CNTT dễ làm</a></li>
            <li><a href="/chon-de-tai-do-an-lap-trinh/" className="hover:text-indigo-600">Chọn đề tài đồ án</a></li>
            <li><a href="/chuan-bi-bao-ve-do-an-lap-trinh/" className="hover:text-indigo-600">Chuẩn bị bảo vệ đồ án</a></li>
            <li><a href="/code-do-an-quan-ly-ban-hang/" className="hover:text-indigo-600">Code đồ án quản lý bán hàng</a></li>
            <li><a href="/code-do-an-quan-ly-thu-vien-truong-hoc/" className="hover:text-indigo-600">Code đồ án quản lý thư viện</a></li>
            <li><a href="/code-do-an-quan-ly-phong-kham/" className="hover:text-indigo-600">Code đồ án quản lý phòng khám</a></li>
            <li><a href="/code-do-an-quan-ly-khach-san-dat-phong/" className="hover:text-indigo-600">Code đồ án quản lý khách sạn</a></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-bold text-gray-900">Theo công nghệ</h2>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><a href="/source-code/python/" className="hover:text-indigo-600">Source code Python</a></li>
            <li><a href="/source-code/php/" className="hover:text-indigo-600">Source code PHP</a></li>
            <li><a href="/source-code/java/" className="hover:text-indigo-600">Source code Java</a></li>
            <li><a href="/source-code/asp-net/" className="hover:text-indigo-600">Source code ASP.NET</a></li>
            <li><a href="/source-code/nodejs/" className="hover:text-indigo-600">Source code Node.js</a></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-bold text-gray-900">Dịch vụ</h2>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><a href="/dich-vu-sua-code/" className="hover:text-indigo-600">Sửa code vibe code</a></li>
            <li><a href="/dich-vu-sua-code/#gui-yeu-cau" className="hover:text-indigo-600">Chẩn đoán 25.000đ cho 5 khách đầu</a></li>
            <li><a href="/products/" className="hover:text-indigo-600">Mua source code</a></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-bold text-gray-900">Liên hệ</h2>
          <ul className="space-y-3 text-sm text-gray-600">
            <li className="flex items-center gap-3">
              <span className="icon-chip tone-cyan h-8 w-8 rounded-lg" aria-hidden="true"><Phone size={16} /></span>
              <a href={CONTACT.zaloUrl} className="hover:text-indigo-600" target="_blank" rel="noreferrer">{CONTACT.zaloDisplay} (Zalo)</a>
            </li>
            <li className="flex items-center gap-3">
              <span className="icon-chip tone-amber h-8 w-8 rounded-lg" aria-hidden="true"><Mail size={16} /></span>
              <a href={`mailto:${CONTACT.email}`} className="hover:text-indigo-600">{CONTACT.email}</a>
            </li>
            <li className="flex items-center gap-3">
              <span className="icon-chip tone-sky h-8 w-8 rounded-lg" aria-hidden="true"><Facebook size={16} /></span>
              <a href={CONTACT.messengerUrl} className="hover:text-indigo-600" target="_blank" rel="noreferrer">Nhắn qua Messenger</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-100 pt-8 text-sm text-gray-600 md:flex-row">
        <p>© {new Date().getFullYear()} Hỗ Trợ Lập Trình.</p>
        <a href="/dieu-khoan-su-dung/" className="hover:text-indigo-600">Điều khoản sử dụng</a>
      </div>
    </div>
  </footer>
);

export default Footer;
