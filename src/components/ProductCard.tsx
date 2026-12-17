import React from 'react';
import type { Product } from '../types';
import { ArrowRight } from 'lucide-react';
import TestStatusBadge from './TestStatusBadge';

interface ProductCardProps {
    product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const code = product.id.split('-')[0].toUpperCase();
    const isPlaceholder = product.image.includes('noimage');
    const isIllustration = product.image.includes('/img/covers/');
    return (
        <a
            href={`/products/${product.id}/`}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
            <div className="relative aspect-video overflow-hidden bg-gray-100">
                <img
                    src={product.image}
                    alt={isPlaceholder ? `Ảnh giữ chỗ cho ${product.title}, không phải ảnh chụp giao diện thật` : isIllustration ? `Ảnh minh họa cho ${product.title}, không phải ảnh chụp giao diện thật` : product.title}
                    loading="lazy"
                    decoding="async"
                    width="800"
                    height="450"
                    className="h-full w-full object-cover"
                />
                <div className="absolute left-3 top-3 rounded-md bg-white/90 px-2 py-1 text-xs font-bold uppercase tracking-wide text-indigo-600 backdrop-blur">
                    {product.category} · {code}
                </div>
                {(isPlaceholder || isIllustration) && (
                    <div className="absolute bottom-3 left-3 rounded-md bg-slate-900/80 px-2 py-1 text-xs font-semibold text-white">
                        {isIllustration ? 'Ảnh minh họa, không phải ảnh chụp giao diện thật' : 'Ảnh giữ chỗ, chưa phải ảnh giao diện thật'}
                    </div>
                )}
            </div>

            <div className="flex flex-1 flex-col p-5">
                <h3 className="mb-3 line-clamp-2 text-lg font-bold text-gray-900 transition-colors group-hover:text-indigo-600">
                    {product.title}
                </h3>

                <div className="mb-3">
                    <TestStatusBadge status={product.testStatus} />
                </div>

                <div className="mb-4 flex flex-wrap gap-2">
                    {product.techStack.slice(0, 3).map((tech) => (
                        <span key={tech} className="rounded border border-gray-200 bg-gray-50 px-2 py-1 text-xs text-gray-600">
                            {tech}
                        </span>
                    ))}
                    {product.techStack.length > 3 && (
                        <span className="rounded border border-gray-200 bg-gray-50 px-2 py-1 text-xs text-gray-600">+{product.techStack.length - 3}</span>
                    )}
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-4">
                    <div>
                        <span className="text-xl font-bold text-indigo-600">
                            {product.price.toLocaleString('vi-VN')}đ
                        </span>
                        {product.originalPrice > product.price && (
                            <span className="mx-2 text-xs text-gray-500 line-through">
                                {product.originalPrice.toLocaleString('vi-VN')}đ
                            </span>
                        )}
                    </div>
                    <span className="inline-flex items-center gap-1 text-sm font-bold text-indigo-700">
                        Xem chi tiết <ArrowRight size={16} aria-hidden="true" />
                    </span>
                </div>
            </div>
        </a>
    );
};

export default ProductCard;
