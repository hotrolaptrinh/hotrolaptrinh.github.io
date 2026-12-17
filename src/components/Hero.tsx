import React from 'react';
import { Search, TrendingUp, ShieldCheck, Zap } from 'lucide-react';

interface HeroProps {
  total?: number;
  smoke?: number;
  minPrice?: number;
}

const Hero: React.FC<HeroProps> = ({ total = 22, smoke = 8, minPrice = 99000 }) => {
  return (
    <div className="relative overflow-hidden bg-slate-900 pb-12 pt-28 lg:pb-20 lg:pt-36">
      <div className="absolute left-0 top-0 z-0 h-full w-full overflow-hidden">
          <div className="absolute right-0 top-0 h-[500px] w-[500px] -translate-y-1/2 translate-x-1/4 rounded-full bg-indigo-600/20 blur-[120px]"></div>
          <div className="absolute bottom-0 left-0 h-[400px] w-[400px] -translate-x-1/4 translate-y-1/3 rounded-full bg-purple-600/20 blur-[100px]"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-300">
          <span className="h-2 w-2 animate-pulse rounded-full bg-green-400"></span>
          {total} source code ghi rõ trạng thái kiểm thử + dịch vụ sửa code AI
        </div>

        <h1 className="mb-6 text-4xl font-extrabold leading-tight tracking-tight text-white md:text-6xl">
           Mua Source Code <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">Từ {minPrice.toLocaleString('vi-VN')}đ</span> <br className="hidden md:block" />
           Hoặc Sửa Dự Án Vibe Code Đang Kẹt
        </h1>

        <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-400">
          Mỗi sản phẩm ghi rõ đã smoke test thật hay chưa kiểm thử runtime, kèm hướng dẫn cài đặt để bạn quyết định trước khi nhắn mua. Dự án AI viết đang lỗi thì gửi tình trạng để được chẩn đoán và báo giá trước khi sửa.
        </p>

        <div className="group relative mx-auto max-w-3xl">
           <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 opacity-25 blur transition duration-200 group-hover:opacity-50"></div>
           <form action="/products/" method="get" className="relative flex items-center rounded-xl bg-white p-2 shadow-2xl">
              <Search className="ml-3 h-6 w-6 shrink-0 text-gray-400" aria-hidden="true" />
              <label className="sr-only" htmlFor="hero-search">Tìm source code</label>
              <input
                id="hero-search"
                type="search"
                name="q"
                placeholder="Bạn đang tìm code gì? (VD: quản lý gym, Laravel...)"
                className="w-full min-w-0 bg-transparent p-3 text-base text-gray-700 outline-none placeholder:text-gray-400 sm:p-4 sm:text-lg"
              />
              <button type="submit" className="shrink-0 rounded-lg bg-indigo-600 px-4 py-3 text-base font-bold text-white transition-all hover:bg-indigo-700 sm:min-w-[160px] sm:px-8 sm:text-lg">
                Tìm kiếm
              </button>
           </form>
           <div className="mt-5 flex flex-wrap justify-center gap-3">
             <a href="/products/?test=smoke" className="inline-flex rounded-xl bg-emerald-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-emerald-300">
               Xem {smoke} bản đã smoke test thật
             </a>
             <a href="/dich-vu-sua-code/" className="inline-flex rounded-xl border border-cyan-400/50 bg-cyan-400/10 px-6 py-3 font-bold text-cyan-200 transition hover:bg-cyan-400/20">
               Code AI đang lỗi? Chẩn đoán 49.000đ cho 5 khách đầu
             </a>
           </div>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-medium text-slate-400">
           <div className="flex items-center gap-2">
              <ShieldCheck className="text-green-400" size={18} />
              <span>Trạng thái kiểm thử ghi ngay trên từng sản phẩm</span>
           </div>
           <div className="flex items-center gap-2">
              <Zap className="text-yellow-400" size={18} />
              <span>Có hướng dẫn cài đặt đi kèm</span>
           </div>
           <div className="flex items-center gap-2">
              <TrendingUp className="text-blue-400" size={18} />
              <span>Báo giá sửa code trước khi làm</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
