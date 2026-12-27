import React, { useEffect, useMemo, useRef, useState } from 'react';
import ProductCard from './ProductCard';
import type { Product } from '../types';
import { ArrowRight, BadgeCheck, CheckCircle2, ChevronDown, Eye, FileText, ImageIcon, MessageCircle, MousePointerClick, PackageCheck, PackageOpen, Search, SearchX, ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import IconBadge, { type IconTone } from './IconBadge';
import { testStatusKind } from './TestStatusBadge';
import { searchProducts } from '../lib/search';
import { useDialogFocus } from '../lib/useDialogFocus';

type TestFilter = 'all' | 'smoke' | 'untested' | 'unknown';
type PriceFilter = 'all' | 'under-100' | '100-150' | 'over-150';
type DocsFilter = 'all' | 'word' | 'slides' | 'video' | 'guide';
type SortMode = 'trust' | 'price-asc' | 'price-desc' | 'newest' | 'title';

const testOptions: { value: TestFilter; label: string }[] = [
  { value: 'all', label: 'Tất cả trạng thái' },
  { value: 'smoke', label: 'Đã kiểm thử' },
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
    value: 'video',
    label: 'Có video giới thiệu',
    test: (p) => Boolean(p.video),
  },
  {
    value: 'guide',
    label: 'Có hướng dẫn cài đặt',
    test: (p) => p.documents.some((d) => /hướng dẫn|readme|cài đặt/i.test(d.label)),
  },
];

interface MarketplaceProps {
  /** Chỉ đợt đầu (mới nhất) để HTML nhẹ; toàn bộ tải từ /products-data.json. */
  products: Product[];
  variant: 'home' | 'products';
  total: number;
  minPrice: number;
  categories: string[];
  techs: string[];
}

const PAGE_SIZE = 24;

const Marketplace: React.FC<MarketplaceProps> = ({ products: initialProducts, variant, total, minPrice, categories, techs }) => {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [loadedAll, setLoadedAll] = useState(false);
  const [showCount, setShowCount] = useState(PAGE_SIZE);

  // Tải toàn bộ danh mục từ file JSON tĩnh riêng, không nhúng 72 sản phẩm vào HTML.
  useEffect(() => {
    let alive = true;
    fetch('/products-data.json')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data: Product[]) => {
        if (alive && Array.isArray(data) && data.length) {
          setProducts(data);
          setLoadedAll(true);
        }
      })
      .catch(() => { /* giữ đợt đầu nếu mạng lỗi */ });
    return () => { alive = false; };
  }, []);

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [tech, setTech] = useState('all');
  const [price, setPrice] = useState<PriceFilter>('all');
  const [test, setTest] = useState<TestFilter>('all');
  const [docs, setDocs] = useState<DocsFilter>('all');
  const [sort, setSort] = useState<SortMode>('newest');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const hydrated = useRef(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  useDialogFocus(drawerOpen, drawerRef, () => setDrawerOpen(false));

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
      setSort(['trust', 'price-asc', 'price-desc', 'newest', 'title'].includes(s || '') ? (s as SortMode) : 'newest');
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
    if (sort !== 'newest') params.set('sort', sort);
    const search = params.toString();
    const next = search ? `${window.location.pathname}?${search}` : window.location.pathname;
    if (next !== `${window.location.pathname}${window.location.search}`) {
      window.history.replaceState(null, '', next);
    }
  }, [query, category, tech, price, test, docs, sort]);

  useEffect(() => { setShowCount(PAGE_SIZE); }, [query, category, tech, price, test, docs, sort]);

  const filtered = useMemo(() => {
    const priceTest = priceOptions.find((o) => o.value === price)?.test || (() => true);
    const docsTest = docsOptions.find((o) => o.value === docs)?.test || (() => true);
    const list = searchProducts(products, query).filter(
      (p) =>
        (category === 'all' || p.category === category) &&
        (tech === 'all' || p.techStack.includes(tech)) &&
        (test === 'all' || testStatusKind(p.testStatus) === test) &&
        priceTest(p.price) &&
        docsTest(p),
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

  const visible = variant === 'home' ? filtered.slice(0, 12) : filtered.slice(0, showCount);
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
    setSort('newest');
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
            {option.count !== undefined && <span className="text-xs text-slate-600">{option.count}</span>}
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
          { value: 'all', label: 'Tất cả danh mục', count: total },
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
              className={`inline-flex min-h-11 items-center rounded-full px-3.5 py-2 text-[13px] font-semibold transition ${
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
          count: o.value === 'all' ? total : countFor((p) => testStatusKind(p.testStatus) === o.value),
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

  const quickFilters: { label: string; active: boolean; onClick: () => void }[] = [
    {
      label: 'Tất cả',
      active: !hasFilter,
      onClick: clearFilters,
    },
    ...categories.map((c) => ({
      label: c,
      active: category === c,
      onClick: () => setCategory(category === c ? 'all' : c),
    })),
    ...techs.map((t) => ({
      label: t,
      active: tech === t,
      onClick: () => setTech(tech === t ? 'all' : t),
    })),
    {
      label: 'Có báo cáo Word',
      active: docs === 'word',
      onClick: () => setDocs(docs === 'word' ? 'all' : 'word'),
    },
    {
      label: 'Có slide',
      active: docs === 'slides',
      onClick: () => setDocs(docs === 'slides' ? 'all' : 'slides'),
    },
    {
      label: 'Có video giới thiệu',
      active: docs === 'video',
      onClick: () => setDocs(docs === 'video' ? 'all' : 'video'),
    },
    {
      label: 'Đã kiểm thử',
      active: test === 'smoke',
      onClick: () => setTest(test === 'smoke' ? 'all' : 'smoke'),
    },
  ];

  return (
    <section aria-label={variant === 'home' ? 'Sàn source code' : 'Danh sách source code'}>
      {/* Masthead thấp: một ô tìm kiếm chính, sản phẩm ngay bên dưới */}
      <div className="photo-hero-code pattern-dots-light relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full border-[28px] border-white/10" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 left-1/3 h-72 w-72 rounded-full bg-cyan-400/15 blur-2xl" />
        <div className="relative mx-auto max-w-7xl px-4 pb-5 pt-20 sm:px-6 sm:pb-6 lg:px-8">
          {variant === 'products' && (
            <nav aria-label="Breadcrumb" className="mb-2 text-sm text-indigo-100">
              <a href="/" className="hover:text-white">Trang chủ</a>
              <span className="mx-2" aria-hidden="true">/</span>
              <span aria-current="page" className="font-semibold text-white">Source code</span>
            </nav>
          )}
          <div className="grid items-end gap-4 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <h1 className="max-w-3xl text-[26px] font-extrabold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
                {variant === 'home'
                  ? 'Source code đồ án đã kiểm thử, kèm tài liệu rõ ràng'
                  : 'Tất cả source code đang bán'}
              </h1>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-indigo-100 sm:text-base">
                Hỗ Trợ Lập Trình bán {total} source code đồ án đã kiểm thử
                {total ? `, giá từ ${minPrice.toLocaleString('vi-VN')}đ` : ''},
                mỗi sản phẩm kèm mã nguồn, cơ sở dữ liệu, báo cáo Word, slide, sơ đồ, ảnh giao diện và hướng dẫn cài đặt.
              </p>
            </div>
            <ul className="hidden gap-2.5 text-sm font-semibold text-indigo-50 lg:grid" aria-label="Điểm nổi bật">
              <li className="flex items-center gap-2.5"><IconBadge icon={CheckCircle2} tone="emerald" size={16} className="h-7 w-7 rounded-lg" /> Đã kiểm thử</li>
              <li className="flex items-center gap-2.5"><IconBadge icon={ImageIcon} tone="violet" size={16} className="h-7 w-7 rounded-lg" /> Ảnh giao diện</li>
              <li className="flex items-center gap-2.5"><IconBadge icon={FileText} tone="amber" size={16} className="h-7 w-7 rounded-lg" /> Word, slide, sơ đồ kèm theo</li>
            </ul>
          </div>

          <form
            role="search"
            className="mt-4 flex max-w-4xl items-center gap-2 rounded-2xl bg-white p-1.5 shadow-lg shadow-indigo-950/20 sm:p-2"
            onSubmit={(e) => {
              e.preventDefault();
              gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
          >
            <Search className="ml-2 h-5 w-5 shrink-0 text-slate-600" aria-hidden="true" />
            <label className="sr-only" htmlFor={`marketplace-search-${variant}`}>
              Tìm theo tên đề tài, mã code, công nghệ hoặc chức năng
            </label>
            <input
              id={`marketplace-search-${variant}`}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm đề tài, mã code, công nghệ…"
              className="min-w-0 flex-1 bg-transparent px-1 py-2 text-base text-slate-900 outline-none placeholder:text-slate-500"
              autoComplete="off"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Xóa từ khóa tìm kiếm"
                className="shrink-0 rounded-full p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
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
          <p className="mt-2 text-xs font-medium text-indigo-100">Gõ có dấu hoặc không dấu đều được.</p>
        </div>
      </div>

      <div className="bg-[#f6f8f7]">
        <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
          {/* Toolbar gọn thay sidebar: lọc nhanh, drawer đầy đủ, sắp xếp */}
          <div className="sticky top-16 z-40 -mx-4 border-b border-slate-200 bg-[#f6f8f7]/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
            <div className="flex flex-wrap items-center gap-2">
              <p className="shrink-0 text-sm text-slate-600" role="status">
                <strong className="text-base font-extrabold text-slate-950">{loadedAll || hasFilter ? filtered.length : total}</strong> sản phẩm
                {hasFilter && <span className="hidden sm:inline"> trong {total} đang bán</span>}
              </p>

              <div className="chip-scroll order-3 flex min-w-0 basis-full gap-1.5 overflow-x-auto px-1 py-0.5 lg:order-none lg:basis-auto lg:flex-1" aria-label="Lọc nhanh">
                {quickFilters.map((filter) => (
                  <button
                    key={filter.label}
                    type="button"
                    aria-pressed={filter.active}
                    onClick={filter.onClick}
                    className={`inline-flex min-h-11 shrink-0 items-center rounded-full px-3.5 py-2 text-[13px] font-bold transition ${
                      filter.active
                        ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/25'
                        : 'border border-slate-300 bg-white text-slate-700 hover:border-indigo-300 hover:text-indigo-700'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold text-slate-700 shadow-sm transition hover:border-indigo-300 hover:text-indigo-700"
                aria-haspopup="dialog"
                aria-label="Mở bộ lọc sản phẩm"
              >
                <SlidersHorizontal size={16} aria-hidden="true" />
                <span className="hidden sm:inline">Bộ lọc</span>
                {activeCount > 0 && (
                  <span className="rounded-full bg-indigo-600 px-1.5 py-0.5 text-[11px] font-bold leading-none text-white">
                    {activeCount}
                  </span>
                )}
              </button>

              <label className="hidden shrink-0 items-center gap-2 text-sm text-slate-600 md:flex">
                <span className="font-medium">Sắp xếp</span>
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

            {activeChips.length > 0 && (
              <div className="mt-2 flex flex-wrap items-center gap-1.5" aria-label="Bộ lọc đang áp dụng">
                <span className="text-xs font-bold text-slate-600">Đang lọc:</span>
                {activeChips.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={chip.clear}
                    className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-full bg-indigo-100 py-1.5 pl-3 pr-2 text-xs font-bold text-indigo-800 transition hover:bg-indigo-200"
                    aria-label={`Bỏ lọc ${chip.label}`}
                  >
                    {chip.label} <X size={13} aria-hidden="true" />
                  </button>
                ))}
              </div>
            )}

            <div className="mt-2 flex items-center gap-2 md:hidden">
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <span className="font-medium">Sắp xếp</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortMode)}
                  aria-label="Sắp xếp sản phẩm"
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold text-slate-700 shadow-sm outline-none focus:border-indigo-500"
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

          <div ref={gridRef} className="scroll-mt-36 pt-5">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">
                  {variant === 'home' ? 'Code đang mở bán' : 'Danh sách code'}
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Chọn đề tài phù hợp, xem ảnh giao diện và tài liệu kèm theo ở từng sản phẩm.
                </p>
              </div>
              {hasFilter && (
                <button type="button" onClick={clearFilters} className="text-sm font-bold text-indigo-700 hover:underline">
                  Xóa tất cả bộ lọc
                </button>
              )}
            </div>

            {visible.length > 0 ? (
              visible.length === 1 ? (
                <ProductCard product={visible[0]} featured featuredLabel="Kết quả duy nhất" priority />
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
                  {visible.map((product, index) => (
                    <ProductCard key={product.id} product={product} priority={index === 0} />
                  ))}
                </div>
              )
            ) : (
              <div className="pattern-dots rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
                <span className="mb-4 flex justify-center"><IconBadge icon={SearchX} tone="violet" size={26} className="h-14 w-14 rounded-2xl" /></span>
                <h3 className="text-lg font-extrabold text-slate-950">Không tìm thấy code phù hợp</h3>
                <p className="mx-auto mt-2 max-w-md leading-6 text-slate-600">
                  Thử bỏ bớt bộ lọc, gõ đúng cụm đề tài, mã code hoặc tên công nghệ, ví dụ “xưởng may”, “W005”, “PHP” hay “Python”.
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

            {variant === 'products' && filtered.length > visible.length && (
              <div className="mt-8 text-center">
                <button
                  type="button"
                  onClick={() => setShowCount((c) => c + PAGE_SIZE)}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-7 py-3 font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700"
                >
                  Xem thêm sản phẩm ({visible.length}/{filtered.length}) <ChevronDown size={18} aria-hidden="true" />
                </button>
              </div>
            )}

            {variant === 'home' && (loadedAll ? filtered.length : total) > visible.length && (
              <div className="mt-8 text-center">
                <a
                  href="/products/"
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-7 py-3 font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700"
                >
                  Xem tất cả {loadedAll ? filtered.length : total} sản phẩm <ArrowRight size={18} aria-hidden="true" />
                </a>
              </div>
            )}

            {variant === 'home' && (
              <>
                <section aria-labelledby="buying-standard" className="mt-10">
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      {
                        icon: ShieldCheck,
                        tone: 'emerald' as IconTone,
                        title: 'Đã kiểm thử',
                        text: 'Đăng nhập và các luồng chính đã được kiểm tra trước khi bán.',
                      },
                      {
                        icon: ImageIcon,
                        tone: 'violet' as IconTone,
                        title: 'Ảnh giao diện',
                        text: 'Xem màn hình chương trình, báo cáo và slide trước khi quyết định mua.',
                      },
                      {
                        icon: FileText,
                        tone: 'sky' as IconTone,
                        title: 'Tài liệu chi tiết',
                        text: 'Báo cáo Word, slide, sơ đồ và hướng dẫn cài đặt kèm theo.',
                      },
                      {
                        icon: PackageCheck,
                        tone: 'amber' as IconTone,
                        title: 'Bàn giao có hướng dẫn',
                        text: 'Nhận mã nguồn, dữ liệu mẫu và toàn bộ tài liệu trong gói.',
                      },
                    ].map(({ icon: Icon, tone, title, text }) => (
                      <article key={title} className="pattern-dots rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                        <IconBadge icon={Icon} tone={tone} />
                        <h3 className="mt-3 font-extrabold text-slate-950">{title}</h3>
                        <p className="mt-1.5 text-sm leading-6 text-slate-600">{text}</p>
                      </article>
                    ))}
                  </div>
                  <h2 id="buying-standard" className="sr-only">Điểm nổi bật khi mua</h2>
                </section>

                <section aria-labelledby="buying-steps" className="pattern-grid mt-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                  <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
                    <div>
                      <h2 id="buying-steps" className="text-2xl font-extrabold tracking-tight text-slate-950">Mua và nhận code thế nào?</h2>
                      <p className="mt-2 leading-7 text-slate-600">
                        Giá, tài liệu và cách bàn giao được xác nhận trước khi thanh toán, tránh mua xong mới biết thiếu file.
                      </p>
                    </div>
                    <ol className="grid gap-3 sm:grid-cols-3">
                      {[
                        { icon: Eye, tone: 'sky' as IconTone, title: 'Xem ảnh và tài liệu', text: 'Mở trang chi tiết, xem giao diện, Word, slide và giới hạn của code.' },
                        { icon: MousePointerClick, tone: 'violet' as IconTone, title: 'Xác nhận gói bàn giao', text: 'Nhắn mã code để chốt giá, file nhận được và yêu cầu môi trường.' },
                        { icon: PackageOpen, tone: 'amber' as IconTone, title: 'Nhận và chạy thử', text: 'Nhận gói theo thỏa thuận, cài theo hướng dẫn và báo lại nếu lỗi khi chạy.' },
                      ].map(({ icon: Icon, tone, title, text }, index) => (
                        <li key={title} className="rounded-2xl border border-slate-100 bg-white/85 p-4 shadow-sm">
                          <span className="flex items-center gap-2">
                            <IconBadge icon={Icon} tone={tone} size={18} className="h-9 w-9 rounded-xl" />
                            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600">Bước {index + 1}</span>
                          </span>
                          <h3 className="mt-3 font-extrabold text-slate-950">{title}</h3>
                          <p className="mt-1 text-sm leading-6 text-slate-600">{text}</p>
                        </li>
                      ))}
                    </ol>
                  </div>
                </section>

                <section aria-labelledby="home-faq" className="mt-6 grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
                  <div className="pattern-dots-light relative overflow-hidden rounded-3xl bg-indigo-950 p-6 text-white sm:p-7">
                    <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border-[20px] border-cyan-400/15" />
                    <IconBadge icon={MessageCircle} tone="cyan" size={24} className="relative h-12 w-12 rounded-2xl" />
                    <h2 id="home-faq" className="mt-3 text-2xl font-extrabold">Chưa thấy đề tài phù hợp?</h2>
                    <p className="mt-2 leading-7 text-indigo-100">
                      Nhắn nhu cầu để được tư vấn đề tài phù hợp. Nếu bạn đã có code nhưng đang lỗi, gửi tình trạng để được chẩn đoán trước.
                    </p>
                    <a href="/dich-vu-sua-code/" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 font-bold text-slate-950 transition hover:bg-cyan-300">
                      Xem dịch vụ sửa code <ArrowRight size={18} aria-hidden="true" />
                    </a>
                  </div>
                  <div className="space-y-3">
                    {[
                      [
                        'Mua source code đồ án có báo cáo Word và slide ở đâu?',
                        'Tại Hỗ Trợ Lập Trình, mỗi source code đang bán đều kèm báo cáo Word, slide thuyết trình, sơ đồ thiết kế, ảnh giao diện và hướng dẫn cài đặt, ghi rõ số trang và tài liệu ở trang chi tiết.',
                      ],
                      [
                        'Source code đồ án tại đây giá bao nhiêu, gồm những gì?',
                        'Giá từng sản phẩm ghi rõ trên trang danh sách và trang chi tiết. Gói bàn giao gồm mã nguồn, cơ sở dữ liệu, dữ liệu mẫu, báo cáo Word, slide, sơ đồ, ảnh giao diện và hướng dẫn cài đặt.',
                      ],
                      [
                        'Có source code theo công nghệ nào?',
                        'Có Python, PHP, Laravel, Java Spring Boot, ASP.NET, C# WinForms và Node.js; bạn lọc theo công nghệ, đề tài hoặc mức giá ngay trên trang danh sách.',
                      ],
                      [
                        'Chưa thấy đề tài phù hợp thì sao?',
                        'Hãy nhắn nhu cầu qua Zalo để được tư vấn đề tài gần nhất hoặc hướng xử lý phù hợp.',
                      ],
                      [
                        'Báo cáo Word và slide có khớp code không?',
                        'Mỗi trang chi tiết ghi số trang, số slide, sơ đồ và có ảnh xem trước một phần tài liệu để bạn đối chiếu trước khi mua.',
                      ],
                      [
                        'Mua xong không chạy được thì sao?',
                        'Hãy báo lại bước cài đặt và thông báo lỗi. Phạm vi hỗ trợ được xác nhận cùng gói bàn giao trước khi thanh toán.',
                      ],
                    ].map(([question, answer]) => (
                      <details key={question} className="group rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-extrabold text-slate-950 marker:hidden">
                          <span>{question}</span>
                          <ChevronDown size={18} className="shrink-0 text-indigo-600 transition-transform group-open:rotate-180" aria-hidden="true" />
                        </summary>
                        <p className="mt-2 leading-7 text-slate-600">{answer}</p>
                      </details>
                    ))}
                  </div>
                </section>
              </>
            )}

            {variant === 'products' && (
              <p className="mt-8 flex items-start gap-2 rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-600">
                <BadgeCheck size={18} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
                <span>
                  Mỗi sản phẩm đều ghi rõ công nghệ, ảnh giao diện, tài liệu kèm theo và giá bán.
                </span>
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Drawer lọc dùng chung desktop/mobile, không chiếm chỗ của lưới code */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-labelledby="filter-drawer-title">
          <button
            type="button"
            aria-label="Đóng bộ lọc"
            className="absolute inset-0 h-full w-full bg-slate-950/50"
            onClick={() => setDrawerOpen(false)}
          />
          <div ref={drawerRef} tabIndex={-1} className="absolute inset-y-0 right-0 flex w-[min(22rem,92vw)] flex-col bg-white shadow-2xl outline-none">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <h2 id="filter-drawer-title" className="text-lg font-extrabold text-slate-950">Bộ lọc</h2>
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
                Xem {loadedAll || hasFilter ? filtered.length : total} kết quả
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Marketplace;
