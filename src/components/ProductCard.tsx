import React from 'react';
import type { Product } from '../types';
import { ArrowRight, BadgeCheck, Check, FileText, ImageIcon, MonitorPlay, PlayCircle, Shapes } from 'lucide-react';
import TestStatusBadge from './TestStatusBadge';
import { documentLabel, formatPrice } from '../lib/products';

interface ProductCardProps {
  product: Product;
  featured?: boolean;
  priority?: boolean;
}

function shortFeature(feature: string): string {
  const firstClause = feature.split(/[;:]/)[0].trim();
  return firstClause.length > 92 ? `${firstClause.slice(0, 89).trim()}…` : firstClause;
}

/** Thẻ sản phẩm kiểu sàn mua bán. Khi chỉ có một kết quả, thẻ chuyển
 *  thành khối nổi bật ngang rộng để ảnh và gói bàn giao dễ đánh giá. */
const ProductCard: React.FC<ProductCardProps> = ({ product, featured = false, priority = false }) => {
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

  const word = product.documents.find((d) => d.pages);
  const slides = product.documents.find((d) => d.slides);
  const diagrams = Math.max(0, ...product.documents.map((d) => d.diagrams || 0));
  const deliverables = [
    word?.pages ? { icon: FileText, label: `Word ${word.pages} trang`, chip: 'border-sky-200 bg-sky-50 text-sky-800', iconClass: 'text-sky-600' } : null,
    slides?.slides ? { icon: MonitorPlay, label: `Slide ${slides.slides} trang`, chip: 'border-orange-200 bg-orange-50 text-orange-800', iconClass: 'text-orange-600' } : null,
    diagrams ? { icon: Shapes, label: `${diagrams} sơ đồ`, chip: 'border-violet-200 bg-violet-50 text-violet-800', iconClass: 'text-violet-600' } : null,
    product.video ? { icon: PlayCircle, label: `Video demo ${product.video.duration}`, chip: 'border-rose-200 bg-rose-50 text-rose-800', iconClass: 'text-rose-600' } : null,
  ].filter(Boolean) as { icon: typeof FileText; label: string; chip: string; iconClass: string }[];

  if (featured) {
    return (
      <article className="group overflow-hidden rounded-3xl border border-indigo-200 bg-white shadow-lg shadow-indigo-950/5 transition hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-950/10 lg:grid lg:grid-cols-[minmax(0,1.12fr)_minmax(340px,0.88fr)]">
        <a href={`/products/${product.id}/`} className="block bg-[#e8e6df]" aria-label={`Xem chi tiết ${product.title}`}>
          <span className="relative block aspect-[16/10] overflow-hidden lg:h-full lg:min-h-[390px] lg:aspect-auto">
            <img
              src={product.image}
              alt={alt}
              loading="eager"
              fetchPriority={priority ? 'high' : 'auto'}
              decoding="async"
              width="1280"
              height="800"
              className="absolute inset-0 h-full w-full object-contain transition duration-500 group-hover:scale-[1.01]"
            />
          </span>
          {imageLabel && (
            <span className="flex items-center gap-2 border-t border-slate-100 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-600">
              <span className="rounded bg-slate-950 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">{product.code}</span>
              <ImageIcon size={14} className="shrink-0 text-indigo-600" aria-hidden="true" />
              {imageLabel}
            </span>
          )}
        </a>

        <div className="flex min-w-0 flex-col p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-white">
              <BadgeCheck size={14} aria-hidden="true" /> Sản phẩm nổi bật
            </span>
            <TestStatusBadge status={product.testStatus} />
          </div>

          <h3 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-[28px]">
            <a href={`/products/${product.id}/`} className="transition hover:text-indigo-700">
              {product.title}
            </a>
          </h3>
          <p className="mt-3 line-clamp-3 leading-7 text-slate-600">{product.desc}</p>

          {product.features.length > 0 && (
            <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-700">
              {product.features.slice(0, 3).map((feature) => (
                <li key={feature} className="flex gap-2">
                  <span className="icon-chip tone-violet mt-0.5 h-5 w-5 rounded-md" aria-hidden="true"><Check size={13} strokeWidth={3} /></span>
                  <span>{shortFeature(feature)}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-5 flex flex-wrap gap-1.5" aria-label="Công nghệ và tài liệu kèm theo">
            <span className="rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700">{product.category}</span>
            {product.techStack.map((tech) => (
              <span key={tech} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">{tech}</span>
            ))}
            {deliverables.map(({ icon: Icon, label, chip, iconClass }) => (
              <span key={label} className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-bold ${chip}`}>
                <Icon size={13} className={iconClass} aria-hidden="true" /> {label}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-slate-100 pt-5 lg:mt-auto">
            <p>
              <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">Giá niêm yết</span>
              <span className="mt-1 flex flex-wrap items-baseline gap-x-2">
                <span className="text-3xl font-extrabold tracking-tight text-indigo-600">{formatPrice(product.price)}</span>
                {product.originalPrice > product.price && (
                  <span className="text-sm font-medium text-slate-400 line-through">{formatPrice(product.originalPrice)}</span>
                )}
              </span>
            </p>
            <a
              href={`/products/${product.id}/`}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-bold text-white shadow-md shadow-indigo-600/20 transition hover:bg-indigo-700"
            >
              Xem chi tiết <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <a
      href={`/products/${product.id}/`}
      className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-lg hover:shadow-slate-300/40"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#e8e6df]">
        <img
          src={product.image}
          alt={alt}
          loading="eager"
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          width="960"
          height="600"
          className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.015]"
        />
      </div>

      {imageLabel && (
        <p className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50 px-4 py-2 text-[11px] font-semibold leading-4 text-slate-600">
          <span className="rounded bg-slate-950 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">{product.code}</span>
          <ImageIcon size={13} className="shrink-0 text-indigo-600" aria-hidden="true" /> {imageLabel}
        </p>
      )}

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex flex-wrap items-center gap-1.5">
          <TestStatusBadge status={product.testStatus} />
          <span className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-800">
            <FileText size={13} className="text-sky-600" aria-hidden="true" />
            {documentLabel(product)}
          </span>
        </div>

        <h3 className="line-clamp-3 text-[15px] font-bold leading-[1.4rem] text-slate-950 transition group-hover:text-indigo-700">
          {product.title}
        </h3>

        <div className="mb-3 mt-2.5 flex flex-wrap gap-1.5">
          <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-bold text-indigo-700">{product.category}</span>
          {product.techStack.slice(0, 2).map((tech) => (
            <span key={tech} className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">{tech}</span>
          ))}
          {product.techStack.length > 2 && (
            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">+{product.techStack.length - 2}</span>
          )}
        </div>

        <div className="mt-auto flex items-end justify-between gap-2 border-t border-slate-100 pt-3">
          <p className="min-w-0">
            <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500">Giá niêm yết</span>
            <span className="mt-0.5 flex flex-wrap items-baseline gap-x-1.5">
              <span className="text-xl font-extrabold tracking-tight text-indigo-600">{formatPrice(product.price)}</span>
              {product.originalPrice > product.price && (
                <span className="text-xs font-medium text-slate-400 line-through">{formatPrice(product.originalPrice)}</span>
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
