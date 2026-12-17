import React from 'react';
import { Code2, Facebook, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { CONTACT } from '../consts';

const Footer: React.FC = () => (
  <footer className="border-t border-gray-100 bg-white pb-8 pt-16">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-12 grid grid-cols-1 gap-12 md:grid-cols-4">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-indigo-600 p-1.5 text-white shadow-lg shadow-indigo-600/20"><Code2 size={20} /></div>
            <span className="text-xl font-bold text-slate-800">Hỗ Trợ <span className="text-indigo-600">Lập Trình</span></span>
          </div>
          <p className="text-sm leading-relaxed text-gray-500">
            Bán source code ghi rõ trạng thái kiểm thử từng sản phẩm kèm hướng dẫn cài đặt, đồng thời nhận chẩn đoán và sửa dự án vibe code đang lỗi.
          </p>
          <div className="flex space-x-4">
            <a href={CONTACT.facebookUrl} className="text-gray-400 hover:text-indigo-600" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={20} /></a>
            <a href={CONTACT.zaloUrl} className="text-gray-400 hover:text-indigo-600" target="_blank" rel="noreferrer" aria-label="Zalo"><MessageCircle size={20} /></a>
            <a href={CONTACT.telegramUrl} className="text-gray-400 hover:text-indigo-600" target="_blank" rel="noreferrer" aria-label="Telegram"><Send size={20} /></a>
          </div>
        </div>

        <div>
          <h4 className="mb-4 font-bold text-gray-900">Source code</h4>
          <ul className="space-y-2 text-sm text-gray-500">
            <li><a href="/products/" className="hover:text-indigo-600">Tất cả sản phẩm</a></li>
            <li><a href="/products/?category=Website" className="hover:text-indigo-600">Website</a></li>
            <li><a href="/products/?category=Desktop" className="hover:text-indigo-600">Desktop</a></li>
            <li><a href="/products/?test=smoke" className="hover:text-indigo-600">Bản đã smoke test thật</a></li>
            <li><a href="/products/?test=untested" className="hover:text-indigo-600">Bản chưa kiểm thử runtime</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-bold text-gray-900">Dịch vụ</h4>
          <ul className="space-y-2 text-sm text-gray-500">
            <li><a href="/dich-vu-sua-code/" className="hover:text-indigo-600">Sửa code vibe code</a></li>
            <li><a href="/dich-vu-sua-code/#gui-yeu-cau" className="hover:text-indigo-600">Gửi yêu cầu chẩn đoán</a></li>
            <li><a href="/products/" className="hover:text-indigo-600">Mua source code</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-bold text-gray-900">Liên hệ</h4>
          <ul className="space-y-3 text-sm text-gray-500">
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-indigo-600" />
              <a href={CONTACT.zaloUrl} className="hover:text-indigo-600" target="_blank" rel="noreferrer">{CONTACT.zaloDisplay} (Zalo)</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-indigo-600" />
              <a href={`mailto:${CONTACT.email}`} className="hover:text-indigo-600">{CONTACT.email}</a>
            </li>
            <li className="flex items-center gap-3">
              <Facebook size={18} className="text-indigo-600" />
              <a href={CONTACT.messengerUrl} className="hover:text-indigo-600" target="_blank" rel="noreferrer">Nhắn qua Messenger</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-100 pt-8 text-sm text-gray-400 md:flex-row">
        <p>© {new Date().getFullYear()} Hỗ Trợ Lập Trình.</p>
        <p>Giá và phạm vi hỗ trợ được xác nhận trước khi thanh toán.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
