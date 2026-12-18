import React from 'react';
import type { Product } from '../types';
import { ArrowRight, FileText, ImageIcon } from 'lucide-react';
import TestStatusBadge from './TestStatusBadge';
import { documentLabel, formatPrice } from '../lib/products';

/** Thẻ sản phẩm gọn kiểu sàn mua bán: ảnh thật, mã, tên, công nghệ,
 *  nhãn kiểm thử/tài liệu trung thực, giá và nút xem chi tiết. */
const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const isPlaceholder = product.image.includes('noimage');
  const isIllustration = product.image.includes('/img/covers/');
  const imageLabel = isIllustration
    ? 'Ảnh minh họa, không phải ảnh chụp giao diện thật'
    : isPlaceholder
      ? 'Ảnh giữ chỗ, chưa phải ảnh giao diện thật'
      : product.imageNote;
  const caption = product.imageCaptions[0];
  const alt = caption
    ? `${caption} (${product.code})`
    : imageLabel
      ? `${product.title}. ${imageLabel}`
      : `Ảnh giao diện ${product.title}`;

  return (
    <a
      href={`/products/${product.id}/`}
      className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-lg hover:shadow-slate-300/40"
    >
      <div className="relative aspect-video overflow-hidden bg-slate-100">
        <img
          src={product.image}
          alt={alt}
          loading="eager"
          decoding="async"
          width="800"
          height="450"
          className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-2.5 top-2.5 rounded-md bg-slate-950/85 px-2 py-0.5 font-mono text-[11px] font-bold tracking-wide text-white">
          {product.code}
        </span>
        {imageLabel && (
          <span className="absolute inset-x-2.5 bottom-2.5 flex items-center gap-1.5 rounded-lg bg-slate-950/85 px-2.5 py-1.5 text-[11px] font-semibold leading-4 text-white">
            <ImageIcon size={13} className="shrink-0" aria-hidden="true" />
            <span>{imageLabel}</span>
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex flex-wrap items-center gap-1.5">
          <TestStatusBadge status={product.testStatus} />
          <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600">
            <FileText size={13} aria-hidden="true" />
            {documentLabel(product)}
          </span>
        </div>

        <h3 className="line-clamp-2 min-h-[2.75rem] text-[15px] font-bold leading-[1.375rem] text-slate-950 transition group-hover:text-indigo-700">
          {product.title}
        </h3>

        <div className="mb-3 mt-2.5 flex flex-wrap gap-1.5">
          <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-bold text-indigo-700">
            {product.category}
          </span>
          {product.techStack.slice(0, 3).map((tech) => (
            <span key={tech} className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
              {tech}
            </span>
          ))}
          {product.techStack.length > 3 && (
            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
              +{product.techStack.length - 3}
            </span>
          )}
        </div>

        <div className="mt-auto flex items-end justify-between gap-2 border-t border-slate-100 pt-3">
          <p className="min-w-0">
            <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">Giá niêm yết</span>
            <span className="mt-0.5 flex flex-wrap items-baseline gap-x-1.5">
              <span className="text-xl font-extrabold tracking-tight text-indigo-600">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-xs font-medium text-slate-400 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </span>
          </p>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-indigo-50 px-3 py-2 text-sm font-bold text-indigo-700 transition group-hover:bg-indigo-600 group-hover:text-white">
            Chi tiết <ArrowRight size={15} aria-hidden="true" />
          </span>
        </div>
      </div>
    </a>
  );
};

export default ProductCard;
