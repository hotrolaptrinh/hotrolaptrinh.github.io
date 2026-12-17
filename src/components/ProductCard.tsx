import React from 'react';
import type { Product } from '../types';
import { ArrowRight, ImageIcon } from 'lucide-react';
import TestStatusBadge from './TestStatusBadge';

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const code = product.id.split('-')[0].toUpperCase();
  const isPlaceholder = product.image.includes('noimage');
  const isIllustration = product.image.includes('/img/covers/');
  const imageLabel = isIllustration
    ? 'Ảnh minh họa, không phải ảnh chụp giao diện thật'
    : isPlaceholder
      ? 'Ảnh giữ chỗ, chưa phải ảnh giao diện thật'
      : product.imageNote;
  const alt = imageLabel ? `${product.title}. ${imageLabel}` : product.title;

  return (
    <a
      href={`/products/${product.id}/`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-slate-300/40"
    >
      <div className="relative aspect-video overflow-hidden bg-slate-100">
        <img
          src={product.image}
          alt={alt}
          loading="lazy"
          decoding="async"
          width="800"
          height="450"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="rounded-full bg-slate-950/85 px-2.5 py-1 font-mono text-[11px] font-bold tracking-wide text-white backdrop-blur">
            {code}
          </span>
          <span className="rounded-full bg-white/92 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-slate-700 backdrop-blur">
            {product.category}
          </span>
        </div>
        {imageLabel && (
          <div className="absolute bottom-3 left-3 right-3 flex items-center gap-1.5 rounded-lg bg-slate-950/82 px-2.5 py-1.5 text-[11px] font-semibold leading-4 text-white backdrop-blur">
            <ImageIcon size={13} className="shrink-0" aria-hidden="true" />
            <span className="line-clamp-1">{imageLabel}</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3">
          <TestStatusBadge status={product.testStatus} />
        </div>
        <h3 className="line-clamp-2 min-h-[3.5rem] text-lg font-extrabold leading-7 text-slate-950 transition group-hover:text-indigo-700">
          {product.title}
        </h3>

        <div className="mb-5 mt-4 flex flex-wrap gap-1.5">
          {product.techStack.slice(0, 3).map((tech) => (
            <span key={tech} className="rounded-md bg-slate-100 px-2 py-1 font-mono text-[11px] font-semibold text-slate-600">
              {tech}
            </span>
          ))}
          {product.techStack.length > 3 && (
            <span className="rounded-md bg-slate-100 px-2 py-1 font-mono text-[11px] font-semibold text-slate-600">
              +{product.techStack.length - 3}
            </span>
          )}
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-slate-100 pt-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">Giá niêm yết</p>
            <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
              <span className="text-2xl font-extrabold tracking-tight text-indigo-600">
                {product.price.toLocaleString('vi-VN')}đ
              </span>
              {product.originalPrice > product.price && (
                <span className="text-xs font-medium text-slate-400 line-through">
                  {product.originalPrice.toLocaleString('vi-VN')}đ
                </span>
              )}
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-indigo-50 px-3 py-2 text-sm font-bold text-indigo-700 transition group-hover:bg-indigo-600 group-hover:text-white">
            Chi tiết <ArrowRight size={15} aria-hidden="true" />
          </span>
        </div>
      </div>
    </a>
  );
};

export default ProductCard;
