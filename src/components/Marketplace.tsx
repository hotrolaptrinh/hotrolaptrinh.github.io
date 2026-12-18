import React, { useEffect, useMemo, useRef, useState } from 'react';
import ProductCard from './ProductCard';
import type { Product } from '../types';
import { ArrowRight, BadgeCheck, Search, SearchX, SlidersHorizontal, X } from 'lucide-react';
import { testStatusKind } from './TestStatusBadge';
import { matchesQuery } from '../lib/search';

type TestFilter = 'all' | 'smoke' | 'untested' | 'unknown';
type PriceFilter = 'all' | 'under-100' | '100-150' | 'over-150';
type DocsFilter = 'all' | 'word' | 'slides' | 'guide';
type SortMode = 'trust' | 'price-asc' | 'price-desc' | 'newest' | 'title';

const testOptions: { value: TestFilter; label: string }[] = [
  { value: 'all', label: 'Tất cả trạng thái' },
  { value: 'smoke', label: 'Đã kiểm thử thật' },
  { value: 'untested', label: 'Cần kiểm thử thêm' },
  { value: 'unknown', label: 'Chưa ghi trạng thái' },
];

const priceOptions: { value: PriceFilter; label: string; test: (price: number) => boolean }[] = [
  { value: 'all', label: 'Mọi mức giá', test: () => true },
  { value: 'under-100', label: 'Dưới 100.000đ', test: (p) => p < 100000 },
  { value: '100-150', label: '100.000đ – 150.000đ', test: (p) => p >= 100000 && p <= 150000 },
  { value: 'over-150', label: 'Trên 150.000đ', test: (p) => p > 150000 },
];

const docsOptions: { value: DocsFilter; label: string; test: (p: Product) => boolean }[] = [
  { value: 'all', label: 'Mọi tài liệu', test: () => true },
  {
    value: 'word',
    label: 'Có báo cáo Word',
    test: (p) => p.documents.some((d) => d.pages || /word|docx|báo cáo/i.test(`${d.label} ${d.format || ''}`)),
  },
  {
    value: 'slides',
    label: 'Có slide thuyết trình',
    test: (p) => p.documents.some((d) => d.slides || /slide|pptx|powerpoint/i.test(`${d.label} ${d.format || ''}`)),
  },
  {
    value: 'guide',
    label: 'Có hướng dẫn cài đặt',
    test: (p) => p.documents.some((d) => /hướng dẫn|readme|cài đặt/i.test(d.label)),
  },
];

interface MarketplaceProps {
  products: Product[];
  variant: 'home' | 'products';
}

const Marketplace: React.FC<MarketplaceProps> = ({ products, variant }) => {
  const categories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category))),
    [products],
  );
  const techs = useMemo(
    () => Array.from(new Set(products.flatMap((p) => p.techStack))).sort((a, b) => a.localeCompare(b, 'vi')),
    [products],
  );
  const suggestions = useMemo(() => {
    const words = products.flatMap((p) => p.keywords).slice(0, 4);
    return Array.from(new Set([...words, ...techs])).slice(0, 8);
  }, [products, techs]);

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [tech, setTech] = useState('all');
  const [price, setPrice] = useState<PriceFilter>('all');
  const [test, setTest] = useState<TestFilter>('all');
  const [docs, setDocs] = useState<DocsFilter>('all');
  const [sort, setSort] = useState<SortMode>('trust');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const hydrated = useRef(false);
  const gridRef = useRef<HTMLDivElement>(null);

  // Đọc bộ lọc từ URL khi vào trang (link chia sẻ, tìm kiếm từ thanh điều hướng).
  useEffect(() => {
    const readUrl = () => {
      const params = new URLSearchParams(window.location.search);
      setQuery(params.get('q') || '');
      const cat = params.get('category');
      setCategory(cat && categories.includes(cat as Product['category']) ? cat : 'all');
      const t = params.get('tech');
      setTech(t && techs.includes(t) ? t : 'all');
      const pr = params.get('price');
      setPrice(priceOptions.some((o) => o.value === pr) ? (pr as PriceFilter) : 'all');
      const te = params.get('test');
      setTest(testOptions.some((o) => o.value === te) ? (te as TestFilter) : 'all');
      const d = params.get('docs');
      setDocs(docsOptions.some((o) => o.value === d) ? (d as DocsFilter) : 'all');
      const s = params.get('sort');
      setSort(['trust', 'price-asc', 'price-desc', 'newest', 'title'].includes(s || '') ? (s as SortMode) : 'trust');
      hydrated.current = true;
    };
    readUrl();
    window.addEventListener('popstate', readUrl);
    return () => window.removeEventListener('popstate', readUrl);
  }, [categories, techs]);

  // Đồng bộ bộ lọc lên URL để chia sẻ link kết quả.
  useEffect(() => {
    if (!hydrated.current) return;
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (category !== 'all') params.set('category', category);
    if (tech !== 'all') params.set('tech', tech);
    if (price !== 'all') params.set('price', price);
    if (test !== 'all') params.set('test', test);
    if (docs !== 'all') params.set('docs', docs);
    if (sort !== 'trust') params.set('sort', sort);
    const search = params.toString();
    const next = search ? `${window.location.pathname}?${search}` : window.location.pathname;
    if (next !== `${window.location.pathname}${window.location.search}`) {
      window.history.replaceState(null, '', next);
    }
  }, [query, category, tech, price, test, docs, sort]);

  const filtered = useMemo(() => {
    const priceTest = priceOptions.find((o) => o.value === price)?.test || (() => true);
    const docsTest = docsOptions.find((o) => o.value === docs)?.test || (() => true);
    const list = products.filter(
      (p) =>
        (category === 'all' || p.category === category) &&
        (tech === 'all' || p.techStack.includes(tech)) &&
        (test === 'all' || testStatusKind(p.testStatus) === test) &&
        priceTest(p.price) &&
        docsTest(p) &&
        matchesQuery(p, query),
    );
    switch (sort) {
      case 'price-asc':
        return [...list].sort((a, b) => a.price - b.price);
      case 'price-desc':
        return [...list].sort((a, b) => b.price - a.price);
      case 'newest':
        return [...list].sort((a, b) => b.date.localeCompare(a.date));
      case 'title':
        return [...list].sort((a, b) => a.title.localeCompare(b.title, 'vi'));
      default:
        return list; // đã sắp xếp ưu tiên bản kiểm thử tốt hơn từ server
    }
  }, [products, query, category, tech, price, test, docs, sort]);

  const visible = variant === 'home' ? filtered.slice(0, 12) : filtered;
  const hasFilter =
    query.trim() !== '' || category !== 'all' || tech !== 'all' || price !== 'all' || test !== 'all' || docs !== 'all';
  const activeCount =
    (category !== 'all' ? 1 : 0) + (tech !== 'all' ? 1 : 0) + (price !== 'all' ? 1 : 0) +
    (test !== 'all' ? 1 : 0) + (docs !== 'all' ? 1 : 0);

  const clearFilters = () => {
    setQuery('');
    setCategory('all');
    setTech('all');
    setPrice('all');
    setTest('all');
    setDocs('all');
    setSort('trust');
  };

  const countFor = (fn: (p: Product) => boolean) => products.filter(fn).length;

  const radioGroup = <T extends string>(
    legend: string,
    name: string,
    options: { value: T; label: string; count?: number }[],
    value: T,
    onChange: (v: T) => void,
  ) => (
    <fieldset>
      <legend className="mb-2.5 text-sm font-extrabold text-slate-950">{legend}</legend>
      <div className="space-y-1">
        {options.map((option) => (
          <label
            key={option.value}
            className={`flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm transition hover:bg-indigo-50 ${
              value === option.value ? 'font-bold text-indigo-700' : 'text-slate-600'
            }`}
          >
            <input
              type="radio"
              name={name}
              className="h-4 w-4 shrink-0 accent-indigo-600"
              checked={value === option.value}
              onChange={() => onChange(option.value)}
            />
            <span className="min-w-0 flex-1">{option.label}</span>
            {option.count !== undefined && <span className="text-xs text-slate-400">{option.count}</span>}
          </label>
        ))}
      </div>
    </fieldset>
  );

  const filterPanel = (
    <div className="space-y-6">
      {radioGroup(
        'Danh mục',
        'filter-category',
        [
          { value: 'all', label: 'Tất cả danh mục', count: products.length },
          ...categories.map((c) => ({ value: c, label: c, count: countFor((p) => p.category === c) })),
        ],
        category,
        setCategory,
      )}

      <fieldset>
        <legend className="mb-2.5 text-sm font-extrabold text-slate-950">Công nghệ</legend>
        <div className="flex flex-wrap gap-1.5">
          {['all', ...techs].map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={tech === t}
              onClick={() => setTech(t)}
              className={`rounded-full px-3 py-1.5 text-[13px] font-semibold transition ${
                tech === t
                  ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/30'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:text-indigo-700'
              }`}
            >
              {t === 'all' ? 'Tất cả' : t}
            </button>
          ))}
        </div>
      </fieldset>

      {radioGroup(
        'Khoảng giá',
        'filter-price',
        priceOptions.map((o) => ({ value: o.value, label: o.label, count: countFor((p) => o.test(p.price)) })),
        price,
        setPrice,
      )}

      {radioGroup(
        'Kiểm thử',
        'filter-test',
        testOptions.map((o) => ({
          value: o.value,
          label: o.label,
          count: o.value === 'all' ? products.length : countFor((p) => testStatusKind(p.testStatus) === o.value),
        })),
        test,
        setTest,
      )}

      {radioGroup(
        'Tài liệu kèm theo',
        'filter-docs',
        docsOptions.map((o) => ({ value: o.value, label: o.label, count: countFor(o.test) })),
        docs,
        setDocs,
      )}

      {hasFilter && (
        <button
          type="button"
          onClick={clearFilters}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-700"
        >
          Xóa tất cả bộ lọc
        </button>
      )}
    </div>
  );

  const activeChips: { label: string; clear: () => void }[] = [
    ...(query.trim() ? [{ label: `“${query.trim()}”`, clear: () => setQuery('') }] : []),
    ...(category !== 'all' ? [{ label: category, clear: () => setCategory('all') }] : []),
    ...(tech !== 'all' ? [{ label: tech, clear: () => setTech('all') }] : []),
    ...(price !== 'all'
      ? [{ label: priceOptions.find((o) => o.value === price)?.label || price, clear: () => setPrice('all') }]
      : []),
    ...(test !== 'all'
      ? [{ label: testOptions.find((o) => o.value === test)?.label || test, clear: () => setTest('all') }]
      : []),
    ...(docs !== 'all'
      ? [{ label: docsOptions.find((o) => o.value === docs)?.label || docs, clear: () => setDocs('all') }]
      : []),
  ];

  return (
    <section aria-label={variant === 'home' ? 'Sàn source code' : 'Danh sách source code'}>
      {/* Đầu trang gọn: tiêu đề + ô tìm kiếm lớn + gợi ý, lưới code ngay dưới */}
      <div className="bg-[#4f46e5]">
        <div className="mx-auto max-w-7xl px-4 pb-6 pt-24 sm:px-6 md:pt-28 lg:px-8">
          {variant === 'products' && (
            <nav aria-label="Breadcrumb" className="mb-3 text-sm text-indigo-200">
              <a href="/" className="hover:text-white">Trang chủ</a>
              <span className="mx-2" aria-hidden="true">/</span>
              <span aria-current="page" className="font-semibold text-white">Source code</span>
            </nav>
          )}
          <h1 className="max-w-3xl text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
            {variant === 'home'
              ? 'Mua source code đồ án đã kiểm thử, kèm tài liệu rõ ràng'
              : 'Tất cả source code đang bán'}
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-indigo-100 sm:text-base">
            Chỉ sản phẩm đạt chuẩn mới được hiển thị: đã chạy kiểm thử thật, ảnh giao diện thật,
            tài liệu bàn giao liệt kê rõ từng mục. Các sản phẩm còn lại đang được hoàn thiện
            theo chuẩn mới và sẽ mở dần, không đăng bán khi chưa đạt.
          </p>

          <form
            role="search"
            className="mt-5 flex max-w-3xl items-center gap-2 rounded-2xl bg-white p-2 shadow-lg shadow-indigo-950/20"
            onSubmit={(e) => {
              e.preventDefault();
              gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
          >
            <Search className="ml-2 h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
            <label className="sr-only" htmlFor={`marketplace-search-${variant}`}>
              Tìm theo tên đề tài, mã code, công nghệ hoặc chức năng
            </label>
            <input
              id={`marketplace-search-${variant}`}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm theo đề tài, mã code, công nghệ, chức năng… (gõ không dấu cũng được)"
              className="min-w-0 flex-1 bg-transparent px-1 py-2 text-base text-slate-900 outline-none placeholder:text-slate-400"
              autoComplete="off"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Xóa từ khóa tìm kiếm"
                className="shrink-0 rounded-full p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={18} aria-hidden="true" />
              </button>
            )}
            <button
              type="submit"
              className="shrink-0 rounded-xl bg-indigo-600 px-4 py-2.5 font-bold text-white transition hover:bg-indigo-800 sm:px-6"
            >
              Tìm code
            </button>
          </form>

          {suggestions.length > 0 && (
            <div className="mt-3.5 flex flex-wrap items-center gap-2 text-sm">
              <span className="font-semibold text-indigo-200">Gợi ý:</span>
              {suggestions.map((word) => (
                <button
                  key={word}
                  type="button"
                  onClick={() => setQuery(word)}
                  className="rounded-full border border-indigo-300/70 bg-indigo-700/70 px-3 py-1 font-semibold text-indigo-50 transition hover:border-white hover:bg-indigo-700"
                >
                  {word}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="bg-[#f6f8f7]">
        <div className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
          {/* Thanh công cụ dính: số kết quả, chip lọc đang chọn, sắp xếp */}
          <div className="sticky top-16 z-40 -mx-4 border-b border-slate-200 bg-[#f6f8f7]/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 md:top-20 lg:-mx-8 lg:px-8">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm text-slate-600" role="status">
                <strong className="text-base font-extrabold text-slate-950">{filtered.length}</strong>{' '}
                {filtered.length === 1 ? 'sản phẩm' : 'sản phẩm'}
                {hasFilter && ` trong tổng số ${products.length} đang bán`}
              </p>

              {activeChips.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={chip.clear}
                  className="inline-flex items-center gap-1 rounded-full bg-indigo-600 py-1 pl-3 pr-2 text-[13px] font-semibold text-white transition hover:bg-indigo-700"
                  aria-label={`Bỏ lọc ${chip.label}`}
                >
                  {chip.label} <X size={14} aria-hidden="true" />
                </button>
              ))}
              {hasFilter && (
                <button type="button" onClick={clearFilters} className="text-sm font-bold text-indigo-700 hover:underline">
                  Xóa lọc
                </button>
              )}

              <div className="ml-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-bold text-slate-700 shadow-sm lg:hidden"
                  aria-haspopup="dialog"
                >
                  <SlidersHorizontal size={16} aria-hidden="true" /> Bộ lọc
                  {activeCount > 0 && (
                    <span className="rounded-full bg-indigo-600 px-1.5 py-0.5 text-[11px] font-bold leading-none text-white">
                      {activeCount}
                    </span>
                  )}
                </button>
                <label className="flex items-center gap-2 text-sm text-slate-600">
                  <span className="hidden font-medium sm:inline">Sắp xếp</span>
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value as SortMode)}
                    aria-label="Sắp xếp sản phẩm"
                    className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm outline-none focus:border-indigo-500"
                  >
                    <option value="trust">Ưu tiên đã kiểm thử</option>
                    <option value="newest">Mới nhất</option>
                    <option value="price-asc">Giá thấp đến cao</option>
                    <option value="price-desc">Giá cao đến thấp</option>
                    <option value="title">Tên A đến Z</option>
                  </select>
                </label>
              </div>
            </div>
          </div>

          <div ref={gridRef} className="flex scroll-mt-36 items-start gap-6 pt-6">
            <aside
              className="sticky top-40 hidden max-h-[calc(100vh-11rem)] w-60 shrink-0 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:block"
              aria-label="Bộ lọc sản phẩm"
            >
              {filterPanel}
            </aside>

            <div className="min-w-0 flex-1">
              {visible.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
                  {visible.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                  <SearchX size={36} className="mx-auto mb-4 text-slate-400" aria-hidden="true" />
                  <h2 className="text-lg font-extrabold text-slate-950">Không tìm thấy code phù hợp</h2>
                  <p className="mx-auto mt-2 max-w-md leading-6 text-slate-600">
                    Thử bỏ bớt bộ lọc hoặc gõ từ khóa ngắn hơn, ví dụ tên công nghệ hay một chức năng chính.
                    Gian hàng đang hoàn thiện thêm sản phẩm theo chuẩn mới nên danh sách sẽ dài dần.
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="rounded-xl bg-indigo-600 px-5 py-2.5 font-bold text-white transition hover:bg-indigo-700"
                    >
                      Xóa bộ lọc
                    </button>
                    <a
                      href="/dich-vu-sua-code/"
                      className="rounded-xl border border-cyan-300 bg-cyan-50 px-5 py-2.5 font-bold text-cyan-900 transition hover:bg-cyan-100"
                    >
                      Code của bạn đang lỗi?
                    </a>
                  </div>
                </div>
              )}

              {variant === 'home' && filtered.length > visible.length && (
                <div className="mt-8 text-center">
                  <a
                    href="/products/"
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-7 py-3 font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700"
                  >
                    Xem tất cả {filtered.length} sản phẩm <ArrowRight size={18} aria-hidden="true" />
                  </a>
                </div>
              )}

              <p className="mt-8 flex items-start gap-2 rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-600">
                <BadgeCheck size={18} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
                <span>
                  Nhãn <strong className="text-slate-900">Đã kiểm thử thật</strong> nghĩa là bản code đã được chạy
                  qua đăng nhập và các luồng chính trước khi đăng bán. Sản phẩm chưa đạt chuẩn kiểm thử,
                  ảnh thật hoặc tài liệu sẽ không xuất hiện ở đây cho đến khi hoàn thiện xong.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bộ lọc trên mobile: panel trượt từ phải, nút xem kết quả cố định dưới */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Bộ lọc sản phẩm">
          <button
            type="button"
            aria-label="Đóng bộ lọc"
            className="absolute inset-0 h-full w-full bg-slate-950/50"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 flex w-[min(22rem,92vw)] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <h2 className="text-lg font-extrabold text-slate-950">Bộ lọc</h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Đóng bộ lọc"
                className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
              >
                <X size={22} aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-5">{filterPanel}</div>
            <div className="flex gap-3 border-t border-slate-200 p-4">
              <button
                type="button"
                onClick={clearFilters}
                className="rounded-xl border border-slate-300 px-4 py-3 font-bold text-slate-700"
              >
                Xóa lọc
              </button>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="flex-1 rounded-xl bg-indigo-600 px-4 py-3 font-bold text-white transition hover:bg-indigo-700"
              >
                Xem {filtered.length} kết quả
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Marketplace;
