import React from 'react';
import { Code2, Facebook, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { CONTACT } from '../consts';

const Footer: React.FC = () => (
  <footer className="bg-slate-950 pb-8 pt-16 text-slate-300">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-12 grid grid-cols-1 gap-12 md:grid-cols-4">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-teal-400 p-1.5 text-slate-950"><Code2 size={20} /></div>
            <span className="text-xl font-bold text-white">Hỗ Trợ <span className="text-teal-300">Lập Trình</span></span>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">
            Bán source code ghi rõ trạng thái kiểm thử từng sản phẩm kèm hướng dẫn cài đặt, đồng thời nhận chẩn đoán và sửa dự án vibe code đang lỗi.
          </p>
          <div className="flex space-x-4">
            <a href={CONTACT.facebookUrl} className="text-slate-400 hover:text-teal-300" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={20} /></a>
            <a href={CONTACT.zaloUrl} className="text-slate-400 hover:text-teal-300" target="_blank" rel="noreferrer" aria-label="Zalo"><MessageCircle size={20} /></a>
            <a href={CONTACT.telegramUrl} className="text-slate-400 hover:text-teal-300" target="_blank" rel="noreferrer" aria-label="Telegram"><Send size={20} /></a>
          </div>
        </div>

        <div>
          <h4 className="mb-4 font-bold text-white">Source code</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><a href="/products/" className="hover:text-teal-300">Tất cả sản phẩm</a></li>
            <li><a href="/products/?category=Website" className="hover:text-teal-300">Website</a></li>
            <li><a href="/products/?category=Desktop" className="hover:text-teal-300">Desktop</a></li>
            <li><a href="/products/?test=smoke" className="hover:text-teal-300">Bản đã smoke test thật</a></li>
            <li><a href="/products/?test=untested" className="hover:text-teal-300">Bản chưa kiểm thử runtime</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-bold text-white">Dịch vụ</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><a href="/dich-vu-sua-code/" className="hover:text-teal-300">Sửa code vibe code</a></li>
            <li><a href="/dich-vu-sua-code/#gui-yeu-cau" className="hover:text-teal-300">Gửi yêu cầu chẩn đoán</a></li>
            <li><a href="/products/" className="hover:text-teal-300">Mua source code</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-bold text-white">Liên hệ</h4>
          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-teal-700" />
              <a href={CONTACT.zaloUrl} className="hover:text-teal-300" target="_blank" rel="noreferrer">{CONTACT.zaloDisplay} (Zalo)</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-teal-700" />
              <a href={`mailto:${CONTACT.email}`} className="hover:text-teal-300">{CONTACT.email}</a>
            </li>
            <li className="flex items-center gap-3">
              <Facebook size={18} className="text-teal-700" />
              <a href={CONTACT.messengerUrl} className="hover:text-teal-300" target="_blank" rel="noreferrer">Nhắn qua Messenger</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-8 text-sm text-slate-500 md:flex-row">
        <p>© {new Date().getFullYear()} Hỗ Trợ Lập Trình.</p>
        <p>Giá và phạm vi hỗ trợ được xác nhận trước khi thanh toán.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
