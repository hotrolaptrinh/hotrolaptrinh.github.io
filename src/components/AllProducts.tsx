import React, { useEffect, useMemo, useState } from 'react';
import ProductCard from './ProductCard';
import type { Product } from '../types';
import { Filter, Search, SlidersHorizontal, X } from 'lucide-react';
import { testStatusKind } from './TestStatusBadge';

type TestFilter = 'all' | 'smoke' | 'untested' | 'unknown';
type SortMode = 'trust' | 'price-asc' | 'price-desc';

const testOptions: { value: TestFilter; label: string }[] = [
  { value: 'all', label: 'Tất cả trạng thái' },
  { value: 'smoke', label: 'Đã kiểm thử runtime' },
  { value: 'untested', label: 'Cần kiểm thử hoặc sửa thêm' },
  { value: 'unknown', label: 'Chưa ghi trạng thái' },
];

const AllProducts: React.FC<{ products: Product[] }> = ({ products }) => {
  const categories = useMemo(
    () => ['Tất cả', ...Array.from(new Set(products.map((p) => p.category)))],
    [products],
  );
  const maxPrice = useMemo(() => Math.max(...products.map((p) => p.price)), [products]);
  const counts = useMemo(() => ({
    smoke: products.filter((p) => testStatusKind(p.testStatus) === 'smoke').length,
    untested: products.filter((p) => testStatusKind(p.testStatus) === 'untested').length,
    unknown: products.filter((p) => testStatusKind(p.testStatus) === 'unknown').length,
  }), [products]);

  const [activeCategory, setActiveCategory] = useState('Tất cả');
  const [testFilter, setTestFilter] = useState<TestFilter>('all');
  const [priceRange, setPriceRange] = useState(maxPrice);
  const [sortMode, setSortMode] = useState<SortMode>('trust');
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const category = params.get('category');
    if (category && categories.includes(category)) setActiveCategory(category);
    const test = params.get('test');
    if (test === 'smoke' || test === 'untested' || test === 'unknown') setTestFilter(test);
    setQuery(params.get('q') || '');
  }, [categories]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('vi-VN');
    const filtered = products.filter((product) => {
      const matchCategory = activeCategory === 'Tất cả' || product.category === activeCategory;
      const matchTest = testFilter === 'all' || testStatusKind(product.testStatus) === testFilter;
      const matchPrice = product.price <= priceRange;
      const searchable = [product.title, product.desc, product.category, product.testStatus || '', ...product.techStack]
        .join(' ')
        .toLocaleLowerCase('vi-VN');
      return matchCategory && matchTest && matchPrice && (!normalizedQuery || searchable.includes(normalizedQuery));
    });
    if (sortMode === 'price-asc') return [...filtered].sort((a, b) => a.price - b.price);
    if (sortMode === 'price-desc') return [...filtered].sort((a, b) => b.price - a.price);
    return filtered; // đã sắp xếp ưu tiên bản kiểm thử tốt hơn từ server
  }, [products, activeCategory, testFilter, priceRange, query, sortMode]);

  const resetFilters = () => {
    setActiveCategory('Tất cả');
    setTestFilter('all');
    setPriceRange(maxPrice);
    setQuery('');
    setSortMode('trust');
  };

  const filterPanel = (
    <div className="space-y-8">
      <div>
        <h2 className="mb-4 flex items-center gap-2 font-bold text-gray-900">
          <Filter size={18} aria-hidden="true" /> Trạng thái kiểm thử
        </h2>
        <div className="space-y-2">
          {testOptions.map((option) => (
            <label key={option.value} className="flex cursor-pointer items-center gap-3">
              <input
                type="radio"
                name="test-status"
                className="h-4 w-4 accent-indigo-600"
                checked={testFilter === option.value}
                onChange={() => setTestFilter(option.value)}
              />
              <span className={`text-sm ${testFilter === option.value ? 'font-semibold text-indigo-700' : 'text-gray-600'}`}>
                {option.label}
                {option.value !== 'all' && ` (${counts[option.value]})`}
              </span>
            </label>
          ))}
        </div>
        <p className="mt-3 text-xs leading-relaxed text-gray-500">
          Nhãn từng sản phẩm ghi rõ caveat như chưa test MySQL thật, GUI cần test Windows hoặc đang sửa lỗi.
        </p>
      </div>

      <div>
        <h2 className="mb-4 font-bold text-gray-900">Danh mục</h2>
        <div className="space-y-2">
          {categories.map((cat) => (
            <label key={cat} className="flex cursor-pointer items-center gap-3">
              <input
                type="radio"
                name="category"
                className="h-4 w-4 accent-indigo-600"
                checked={activeCategory === cat}
                onChange={() => setActiveCategory(cat)}
              />
              <span className={`text-sm ${activeCategory === cat ? 'font-semibold text-indigo-700' : 'text-gray-600'}`}>{cat}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h2 className="mb-4 font-bold text-gray-900">Giá tối đa</h2>
        <input
          type="range"
          min="99000"
          max={maxPrice}
          step="10000"
          value={priceRange}
          onChange={(e) => setPriceRange(Number(e.target.value))}
          className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-200 accent-indigo-600"
          aria-label="Giá tối đa"
        />
        <div className="mt-2 flex justify-between text-sm text-gray-500">
          <span>99.000đ</span>
          <span className="font-semibold text-indigo-600">{priceRange.toLocaleString('vi-VN')}đ</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f6f8f7] py-8 md:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-gray-500">
          <a href="/" className="hover:text-indigo-600">Trang chủ</a>
          <span className="mx-2" aria-hidden="true">/</span>
          <span aria-current="page" className="font-medium text-gray-700">Source code</span>
        </nav>

        <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 md:text-4xl">Tất cả source code đang bán</h1>
            <p className="mt-2 max-w-2xl text-gray-600">
              {products.length} sản phẩm: {counts.smoke} bản đã smoke test thật, {counts.untested} bản chưa kiểm thử runtime
              {counts.unknown > 0 && `, ${counts.unknown} bản chưa ghi trạng thái`}. Đang hiển thị {filteredProducts.length} kết quả.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:flex-row md:w-auto">
            <label className="relative flex-1 md:max-w-sm">
              <span className="sr-only">Tìm theo tên hoặc công nghệ</span>
              <Search className="absolute left-3.5 top-3 text-gray-400" size={18} aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Tìm theo tên, công nghệ..."
                className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
              />
            </label>
            <label className="flex items-center gap-2 text-sm text-gray-600">
              <span className="whitespace-nowrap font-medium">Sắp xếp</span>
              <select
                value={sortMode}
                onChange={(event) => setSortMode(event.target.value as SortMode)}
                className="rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
              >
                <option value="trust">Ưu tiên đã kiểm thử</option>
                <option value="price-asc">Giá thấp đến cao</option>
                <option value="price-desc">Giá cao đến thấp</option>
              </select>
            </label>
            <button
              type="button"
              className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 shadow-sm md:hidden"
              onClick={() => setShowMobileFilter(true)}
            >
              <SlidersHorizontal size={18} aria-hidden="true" /> Bộ lọc
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-8 md:flex-row">
          <aside className="sticky top-28 hidden h-fit w-72 shrink-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:block">{filterPanel}</aside>

          {showMobileFilter && (
            <div className="fixed inset-0 z-50 bg-white p-6 md:hidden" role="dialog" aria-modal="true" aria-label="Bộ lọc sản phẩm">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-bold">Bộ lọc</h2>
                <button type="button" onClick={() => setShowMobileFilter(false)} aria-label="Đóng bộ lọc">
                  <X size={24} />
                </button>
              </div>
              {filterPanel}
              <button
                type="button"
                onClick={() => setShowMobileFilter(false)}
                className="mt-8 w-full rounded-xl bg-indigo-600 py-3 font-bold text-white"
              >
                Xem {filteredProducts.length} kết quả
              </button>
            </div>
          )}

          <div className="min-w-0 flex-1">
            <div className="mb-5 flex flex-wrap items-center gap-2 text-sm text-slate-600">
              <span className="font-bold text-slate-950">{filteredProducts.length} kết quả</span>
              {activeCategory !== 'Tất cả' && <span className="rounded-full bg-white px-3 py-1 ring-1 ring-slate-200">{activeCategory}</span>}
              {testFilter !== 'all' && <span className="rounded-full bg-white px-3 py-1 ring-1 ring-slate-200">{testOptions.find((o) => o.value === testFilter)?.label}</span>}
              {query && <span className="rounded-full bg-white px-3 py-1 ring-1 ring-slate-200">“{query}”</span>}
              {(activeCategory !== 'Tất cả' || testFilter !== 'all' || query || priceRange < maxPrice) && (
                <button type="button" onClick={resetFilters} className="font-bold text-indigo-600 hover:underline">Xóa bộ lọc</button>
              )}
            </div>
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-gray-100 bg-white py-20 text-center">
                <Filter size={32} className="mx-auto mb-4 text-gray-400" aria-hidden="true" />
                <h2 className="text-lg font-bold text-gray-900">Không tìm thấy sản phẩm</h2>
                <p className="mt-1 text-gray-500">Thử đổi trạng thái kiểm thử, khoảng giá hoặc từ khóa khác.</p>
                <button type="button" onClick={resetFilters} className="mt-4 font-semibold text-indigo-600 hover:underline">
                  Xóa bộ lọc
                </button>
              </div>
            )}

            <div className="mt-12 rounded-3xl bg-slate-950 p-8 text-white">
              <h2 className="text-2xl font-extrabold">Chưa thấy code đúng nhu cầu, hoặc code của bạn đang lỗi?</h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-slate-300">
                Gửi dự án vibe code đang kẹt để được chẩn đoán 49.000đ trong ưu đãi 5 khách đầu tiên, báo phạm vi và giá trước khi sửa.
              </p>
              <a href="/dich-vu-sua-code/" className="mt-6 inline-flex rounded-xl bg-cyan-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-cyan-300">
                Xem dịch vụ sửa code
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllProducts;
