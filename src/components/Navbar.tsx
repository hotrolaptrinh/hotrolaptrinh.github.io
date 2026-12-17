import React, { useState } from 'react';
import { Menu, X, Code2, Search } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 w-full bg-white/92 backdrop-blur-xl z-50 border-b border-slate-200/80 shadow-[0_8px_30px_rgba(15,23,42,0.06)] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 md:h-20 items-center gap-4">
          {/* Logo */}
          <a
            href="/"
            className="flex-shrink-0 flex items-center gap-2 cursor-pointer group"
          >
            <div className="bg-indigo-600 p-2.5 rounded-xl text-white shadow-lg shadow-indigo-600/25 group-hover:scale-105 transition-transform duration-300">
              <Code2 size={24} strokeWidth={2.5} />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl tracking-tight text-slate-800 leading-none group-hover:text-indigo-600 transition-colors">Hỗ Trợ <span className="text-indigo-600">Lập Trình</span></span>
              <span className="text-[10px] text-gray-500 font-medium tracking-wider uppercase">Source code + sửa code AI</span>
            </div>
          </a>

          {/* Search Bar - Desktop */}
          <form action="/products/" method="get" className="hidden md:flex flex-1 max-w-md mx-4 relative group">
            <input
              type="search"
              name="q"
              placeholder="Tìm kiếm source code..."
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 rounded-full text-sm outline-none transition-all duration-300"
            />
            <button type="submit" aria-label="Tìm kiếm" className="absolute left-3.5 top-2.5 text-gray-400 group-focus-within:text-indigo-600 transition-colors">
              <Search size={18} />
            </button>
          </form>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex gap-6 text-sm font-medium text-gray-600">
              <a href="/products/" className="hover:text-indigo-600 transition-colors relative group py-2">
                Tất cả Source
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="/products/?test=smoke" className="hover:text-emerald-700 transition-colors relative group py-2 font-semibold text-emerald-700">
                Đã smoke test
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-600 transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="/products/?category=Desktop" className="hover:text-indigo-600 transition-colors relative group py-2">
                Desktop
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="/dich-vu-sua-code/" className="font-bold text-indigo-700 hover:text-indigo-600 transition-colors relative group py-2">
                Sửa code vibe code
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            </div>
          </div>

          <a href="/dich-vu-sua-code/#gui-yeu-cau" className="hidden shrink-0 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 lg:inline-flex">
            Gửi code để chẩn đoán
          </a>

          {/* Mobile Actions */}
          <div className="md:hidden flex items-center gap-3">
            <a
              href="/products/"
              className="p-2 text-gray-600 hover:text-indigo-600 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Tìm source code"
            >
              <Search size={24} />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-600 hover:text-indigo-600 hover:bg-gray-100 rounded-full transition-colors focus:outline-none"
              aria-label="Menu" aria-expanded={isOpen}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div
        className={`md:hidden fixed inset-x-0 top-[64px] bg-white border-t border-gray-100 shadow-xl transition-all duration-300 ease-in-out transform origin-top ${isOpen ? 'opacity-100 scale-y-100 translate-y-0' : 'opacity-0 scale-y-0 -translate-y-4 pointer-events-none'
          }`}
        style={{ maxHeight: 'calc(100vh - 64px)', overflowY: 'auto' }}
      >
        <div className="p-4 space-y-2">
          <a
            href="/dich-vu-sua-code/"
            className="flex items-center justify-between px-4 py-3 rounded-xl text-base font-bold text-indigo-900 bg-indigo-50 hover:bg-indigo-100 transition-colors"
          >
            Sửa code vibe code
          </a>
          <a
            href="/products/"
            className="flex items-center justify-between px-4 py-3 rounded-xl text-base font-bold text-gray-800 bg-gray-50 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
          >
            Tất cả Source Code
          </a>
          <a
            href="/products/?test=smoke"
            className="flex items-center justify-between px-4 py-3 rounded-xl text-base font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 transition-colors"
          >
            Bản đã smoke test thật
          </a>
          <a
            href="/products/?category=Website"
            className="flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
          >
            Website
          </a>
          <a
            href="/products/?category=Desktop"
            className="flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
          >
            Desktop (WinForms)
          </a>

          <div className="pt-4 border-t border-gray-100 mt-4">
            <form action="/products/" method="get" className="relative">
              <input
                type="search"
                name="q"
                placeholder="Tìm kiếm source code..."
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
              />
              <button type="submit" aria-label="Tìm kiếm" className="absolute left-3.5 top-3.5 text-gray-400">
                <Search size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
