import React, { useMemo, useState } from 'react';
import ProductCard from './ProductCard';
import type { Product } from '../types';
import { ArrowRight } from 'lucide-react';

interface ProductListProps {
    products: Product[];
    limit?: number;
    total?: number;
}

const ProductList: React.FC<ProductListProps> = ({ products, limit, total }) => {
    const categories = useMemo(
        () => ['Tất cả', ...Array.from(new Set(products.map((p) => p.category)))],
        [products],
    );
    const [activeCategory, setActiveCategory] = useState('Tất cả');

    const filtered = activeCategory === 'Tất cả'
        ? products
        : products.filter((p) => p.category === activeCategory);
    const visible = limit ? filtered.slice(0, limit) : filtered;
    const totalCount = total ?? products.length;

    return (
        <section id="products" className="bg-[#f6f8f7] py-12 md:py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-10 flex flex-col items-center justify-between gap-6 md:flex-row">
                    <div className="text-center md:text-left">
                        <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.18em] text-indigo-600">Kho source code</p>
                        <h2 className="mb-2 text-3xl font-extrabold tracking-tight text-slate-950 md:text-4xl">Source code đang bán</h2>
                        <p className="max-w-2xl leading-7 text-slate-600">
                            Ưu tiên hiển thị bản đã smoke test thật trước. Bản chưa kiểm thử runtime vẫn ghi rõ trên thẻ sản phẩm để bạn trao đổi kỹ trước khi mua.
                        </p>
                    </div>

                    <div className="flex w-full gap-2 overflow-x-auto pb-2 md:w-auto md:pb-0">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => setActiveCategory(cat)}
                                aria-pressed={activeCategory === cat}
                                className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                                    activeCategory === cat
                                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
                                        : 'border border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:text-indigo-700'
                                }`}
                            >
                                {cat}{cat !== 'Tất cả' ? ` (${products.filter((p) => p.category === cat).length})` : ` (${products.length})`}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-3">
                    {visible.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                <div className="mt-12 flex flex-wrap justify-center gap-3 text-center">
                    <a
                        href="/products/"
                        className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-8 py-3 font-bold text-white shadow-lg shadow-indigo-600/20 transition-colors hover:bg-indigo-700"
                    >
                        Xem tất cả {totalCount} sản phẩm <ArrowRight size={18} aria-hidden="true" />
                    </a>
                    <a
                        href="/products/?test=smoke"
                        className="inline-flex items-center gap-2 rounded-xl border border-emerald-300 bg-white px-8 py-3 font-bold text-emerald-800 transition-colors hover:bg-emerald-50"
                    >
                        Chỉ xem bản đã smoke test thật
                    </a>
                </div>
            </div>
        </section>
    );
};

export default ProductList;
