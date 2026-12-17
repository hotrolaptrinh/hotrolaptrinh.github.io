import React from 'react';
import { ArrowRight, BadgeCheck, FileCheck2, Search, ShieldCheck, Wrench } from 'lucide-react';

interface HeroProps {
  total?: number;
  smoke?: number;
  minPrice?: number;
}

const Hero: React.FC<HeroProps> = ({ total = 22, smoke = 18, minPrice = 99000 }) => (
  <section className="relative overflow-hidden bg-slate-900 pb-14 pt-28 text-white lg:pb-20 lg:pt-36">
    <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_85%_10%,rgba(99,102,241,0.28),transparent_34%),radial-gradient(circle_at_10%_90%,rgba(168,85,247,0.20),transparent_30%)]" />
    <div aria-hidden="true" className="absolute inset-0 opacity-[0.13] [background-image:linear-gradient(rgba(148,163,184,0.35)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.35)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:linear-gradient(to_bottom,black,transparent_78%)]" />

    <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-indigo-200">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          {total} source code · {smoke} bản đã kiểm thử runtime
        </div>

        <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
          Mua source code từ{' '}
          <span className="whitespace-nowrap text-cyan-300">{minPrice.toLocaleString('vi-VN')}đ</span>
          <span className="mt-2 block text-slate-100">hoặc sửa dự án vibe code đang kẹt</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
          Xem ảnh giao diện, công nghệ, yêu cầu môi trường và trạng thái kiểm thử trước khi nhắn mua.
          Nếu code AI viết đang lỗi, gửi tình trạng để được chẩn đoán, báo phạm vi và giá trước khi sửa.
        </p>

        <form action="/products/" method="get" className="mt-8 flex max-w-2xl items-center gap-2 rounded-2xl bg-white p-2 shadow-2xl shadow-black/25 ring-1 ring-white/20">
          <Search className="ml-2 h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
          <label className="sr-only" htmlFor="hero-search">Tìm source code</label>
          <input
            id="hero-search"
            type="search"
            name="q"
            placeholder="Tìm theo nhu cầu hoặc công nghệ..."
            className="min-w-0 flex-1 bg-transparent px-1 py-2.5 text-base text-slate-900 outline-none placeholder:text-slate-400"
          />
          <button type="submit" className="shrink-0 rounded-xl bg-indigo-600 px-4 py-3 font-bold text-white transition hover:bg-indigo-700 sm:px-6">
            Tìm code
          </button>
        </form>

        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          <span className="py-2 text-slate-400">Tìm nhanh:</span>
          {[
            ['Đã kiểm thử', '/products/?test=smoke'],
            ['Website', '/products/?category=Website'],
            ['Desktop', '/products/?category=Desktop'],
            ['Laravel', '/products/?q=Laravel'],
          ].map(([label, href]) => (
            <a key={href} href={href} className="rounded-full border border-slate-700 bg-slate-900/70 px-3.5 py-2 font-semibold text-slate-200 transition hover:border-cyan-400 hover:text-indigo-200">
              {label}
            </a>
          ))}
        </div>

        <div className="mt-9 grid max-w-2xl grid-cols-3 divide-x divide-slate-800 rounded-2xl border border-slate-800 bg-slate-900/60 py-4">
          <div className="px-4">
            <p className="text-2xl font-extrabold">{total}</p>
            <p className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm">sản phẩm đang bán</p>
          </div>
          <div className="px-4">
            <p className="text-2xl font-extrabold text-emerald-300">{smoke}</p>
            <p className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm">bản đã kiểm thử runtime</p>
          </div>
          <div className="px-4">
            <p className="text-2xl font-extrabold text-amber-300">49.000đ</p>
            <p className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm">chẩn đoán cho 5 khách đầu</p>
          </div>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-2xl lg:max-w-none">
        <div className="overflow-hidden rounded-[1.75rem] border border-slate-700 bg-slate-900 shadow-2xl shadow-black/40">
          <div className="flex items-center gap-2 border-b border-slate-800 px-5 py-3.5">
            <span className="h-3 w-3 rounded-full bg-rose-400" />
            <span className="h-3 w-3 rounded-full bg-amber-400" />
            <span className="h-3 w-3 rounded-full bg-emerald-400" />
            <span className="ml-3 truncate rounded-md bg-slate-800 px-3 py-1 font-mono text-xs text-slate-300">hotrolaptrinh.github.io/products</span>
          </div>
          <img
            src="/img/ui/W00005-1.webp"
            alt="Ảnh chụp giao diện thật của phần mềm quản lý xưởng may gia công, dữ liệu demo hư cấu"
            width="1600"
            height="900"
            className="aspect-video w-full object-cover"
          />
          <div className="grid gap-3 border-t border-slate-800 p-4 sm:grid-cols-3">
            <img src="/img/ui/W00008-1.webp" alt="Ảnh chụp giao diện quản lý kho lạnh thực phẩm" width="1600" height="900" className="aspect-video w-full rounded-xl object-cover ring-1 ring-slate-700" />
            <img src="/img/ui/W00003-1.webp" alt="Ảnh chụp giao diện quản lý bãi giữ xe thẻ tháng" width="1600" height="900" className="aspect-video w-full rounded-xl object-cover ring-1 ring-slate-700" />
            <img src="/img/ui/W00004-1.webp" alt="Ảnh chụp giao diện phòng khám thú y và tiêm phòng" width="1600" height="900" className="aspect-video w-full rounded-xl object-cover ring-1 ring-slate-700" />
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <a href="/products/?test=smoke" className="group flex items-center justify-between gap-3 rounded-2xl bg-emerald-400 px-5 py-4 font-bold text-slate-950 transition hover:bg-emerald-300">
            <span className="flex items-center gap-2"><BadgeCheck size={20} /> Xem bản đã kiểm thử</span>
            <ArrowRight size={18} className="transition group-hover:translate-x-1" />
          </a>
          <a href="/dich-vu-sua-code/" className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-700 bg-slate-900 px-5 py-4 font-bold text-white transition hover:border-cyan-400">
            <span className="flex items-center gap-2"><Wrench size={20} className="text-cyan-300" /> Sửa code đang lỗi</span>
            <ArrowRight size={18} className="transition group-hover:translate-x-1" />
          </a>
        </div>

        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400">
          <span className="inline-flex items-center gap-2"><ShieldCheck size={17} className="text-emerald-400" /> Ghi rõ caveat kiểm thử</span>
          <span className="inline-flex items-center gap-2"><FileCheck2 size={17} className="text-cyan-300" /> Xác nhận tài liệu trước khi mua</span>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
