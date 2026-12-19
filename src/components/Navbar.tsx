import React, { useEffect, useRef, useState } from 'react';
import { BadgeCheck, Menu, Package, Wrench, X, Code2 } from 'lucide-react';

const links = [
  { href: '/products/', label: 'Source code', icon: Package, iconClass: 'text-indigo-600', className: 'text-slate-700 hover:text-indigo-700' },
  { href: '/products/?test=smoke', label: 'Đã kiểm thử thật', icon: BadgeCheck, iconClass: 'text-emerald-600', className: 'font-semibold text-emerald-700 hover:text-emerald-800' },
  { href: '/dich-vu-sua-code/', label: 'Sửa code vibe code', icon: Wrench, iconClass: 'text-cyan-600', className: 'font-bold text-cyan-700 hover:text-cyan-800' },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen]);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 w-full border-b border-slate-200/90 bg-white/95 shadow-[0_4px_24px_rgba(15,23,42,0.05)] backdrop-blur-xl" aria-label="Điều hướng chính">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <a href="/" className="group flex shrink-0 items-center gap-2.5" aria-label="Hỗ Trợ Lập Trình, về trang chủ">
            <span className="icon-chip tone-indigo rounded-xl p-2 transition group-hover:scale-105">
              <Code2 size={22} strokeWidth={2.5} aria-hidden="true" />
            </span>
            <span className="flex flex-col">
              <span className="text-lg font-extrabold leading-none tracking-tight text-slate-900 group-hover:text-indigo-700 sm:text-xl">
                Hỗ Trợ <span className="text-indigo-600">Lập Trình</span>
              </span>
              <span className="mt-1 hidden text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500 min-[420px]:block">
                Source code + sửa code AI
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-7 text-sm font-medium md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className={`inline-flex items-center gap-1.5 py-2 transition ${link.className}`}>
                <link.icon size={16} className={link.iconClass} aria-hidden="true" />
                {link.label}
              </a>
            ))}
            <a
              href="/dich-vu-sua-code/#gui-yeu-cau"
              className="hidden rounded-xl bg-cyan-700 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-cyan-700/20 transition hover:bg-cyan-800 lg:inline-flex"
            >
              Gửi code để chẩn đoán
            </a>
          </div>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="rounded-full p-2.5 text-slate-700 transition hover:bg-slate-100 hover:text-indigo-700 md:hidden"
            aria-label={isOpen ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div id="mobile-menu" className="border-t border-slate-100 bg-white px-4 py-3 shadow-xl md:hidden">
          <div className="mx-auto grid max-w-7xl gap-1.5">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-2.5 rounded-xl px-4 py-3 text-base font-bold transition hover:bg-indigo-50 ${link.className}`}
              >
                <link.icon size={18} className={link.iconClass} aria-hidden="true" />
                {link.label}
              </a>
            ))}
            <a
              href="/dich-vu-sua-code/#gui-yeu-cau"
              onClick={() => setIsOpen(false)}
              className="mt-1 rounded-xl bg-cyan-700 px-4 py-3 text-center text-base font-bold text-white"
            >
              Gửi code để chẩn đoán
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
