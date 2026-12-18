import React, { useState } from 'react';
import type { Product } from '../types';
import {
  ArrowLeft, CheckCircle2, ChevronDown, Download, FileText, LifeBuoy,
  Maximize, Monitor, View, Wrench, X, ZoomIn,
} from 'lucide-react';
import Markdown from 'react-markdown';
import ContactModal from './ContactModal';
import ProductCard from './ProductCard';
import TestStatusBadge, { testStatusKind } from './TestStatusBadge';
import { documentLabel, formatPrice } from '../lib/products';

interface ProductDetailProps {
  product: Product;
  related?: Product[];
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, related = [] }) => {
  const statusKind = testStatusKind(product.testStatus);
  const isPlaceholder = product.image.includes('noimage');
  const isIllustration = product.image.includes('/img/covers/');
  const gallery = product.images.length ? product.images : [product.image];
  const [activeTab, setActiveTab] = useState<'desc' | 'setup' | 'changelog'>('desc');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const captionFor = (index: number) =>
    product.imageCaptions[index] ||
    (isIllustration
      ? `Ảnh minh họa cho ${product.title}, không phải ảnh chụp giao diện thật`
      : isPlaceholder
        ? `Ảnh giữ chỗ cho ${product.title}, chưa phải ảnh chụp giao diện thật`
        : `Ảnh giao diện ${index + 1} của ${product.title}${product.imageNote ? `. ${product.imageNote}` : ''}`);

  const documentMeta = (doc: Product['documents'][number]) =>
    [
      doc.format,
      doc.pages ? `${doc.pages} trang` : '',
      doc.slides ? `${doc.slides} slide` : '',
      doc.diagrams ? `${doc.diagrams} sơ đồ` : '',
      doc.detail,
    ]
      .filter(Boolean)
      .join(' · ');

  return (
    <>
      <div className="min-h-screen bg-[#f6f8f7] pb-12 pt-24 md:pt-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-sm text-slate-500">
            <a href="/" className="hover:text-indigo-700">Trang chủ</a>
            <span aria-hidden="true">/</span>
            <a href="/products/" className="inline-flex items-center hover:text-indigo-700">
              <ArrowLeft size={16} className="mr-1" aria-hidden="true" /> Source code
            </a>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="font-semibold text-slate-700">{product.code}</span>
          </nav>

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col lg:grid lg:grid-cols-[1.05fr_0.95fr]">
              {/* Cột ảnh: ảnh thật kèm chú thích từng màn hình */}
              <div className="order-2 p-4 sm:p-6 lg:order-1 lg:bg-slate-50/70 lg:p-8">
                <figure>
                  <div className="group relative aspect-video overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                    <img
                      src={gallery[selectedIndex]}
                      alt={captionFor(selectedIndex)}
                      width="1600"
                      height="900"
                      className={`h-full w-full object-cover object-top transition-transform duration-500 ${
                        isZoomed ? 'scale-150 cursor-zoom-out' : 'cursor-zoom-in'
                      }`}
                      onClick={() => setIsZoomed(!isZoomed)}
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-indigo-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                      {product.category}
                    </span>
                    <div className="absolute bottom-3 right-3 flex gap-2">
                      <button
                        type="button"
                        onClick={() => setIsZoomed(!isZoomed)}
                        className="rounded-lg bg-white/92 p-2 text-slate-700 shadow transition hover:bg-white"
                        aria-label={isZoomed ? 'Thu nhỏ ảnh' : 'Phóng to ảnh'}
                      >
                        <ZoomIn size={19} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsFullscreen(true)}
                        className="rounded-lg bg-white/92 p-2 text-slate-700 shadow transition hover:bg-white"
                        aria-label="Xem ảnh toàn màn hình"
                      >
                        <Maximize size={19} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <figcaption className="mt-3 text-sm leading-6 text-slate-600">
                    {captionFor(selectedIndex)}
                    {product.imageNote && !product.imageCaptions[selectedIndex] ? '' : product.imageNote ? ` (${product.imageNote.toLowerCase()})` : ''}
                  </figcaption>
                </figure>

                {gallery.length > 1 && (
                  <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4" role="list" aria-label="Ảnh giao diện sản phẩm">
                    {gallery.map((image, index) => (
                      <button
                        key={image}
                        type="button"
                        onClick={() => {
                          setSelectedIndex(index);
                          setIsZoomed(false);
                        }}
                        aria-pressed={selectedIndex === index}
                        aria-label={`Xem ảnh ${index + 1}: ${captionFor(index)}`}
                        className={`aspect-video overflow-hidden rounded-lg border-2 transition ${
                          selectedIndex === index
                            ? 'border-indigo-600 ring-2 ring-indigo-100'
                            : 'border-transparent opacity-75 hover:opacity-100'
                        }`}
                      >
                        <img src={image} alt="" width="400" height="225" loading="lazy" className="h-full w-full object-cover object-top" />
                      </button>
                    ))}
                  </div>
                )}

                <div className="mt-6 grid grid-cols-1 gap-3 min-[480px]:grid-cols-2">
                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
                    <CheckCircle2
                      className={`h-8 w-8 shrink-0 ${statusKind === 'smoke' ? 'text-emerald-600' : 'text-slate-400'}`}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-bold text-slate-900">Trạng thái kiểm thử</p>
                      <p className="text-xs leading-5 text-slate-500">{product.testStatus || 'Chưa ghi trạng thái kiểm thử'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
                    <FileText className="h-8 w-8 shrink-0 text-indigo-600" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-bold text-slate-900">Tài liệu bàn giao</p>
                      <p className="text-xs leading-5 text-slate-500">{documentLabel(product)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
                    <LifeBuoy className="h-8 w-8 shrink-0 text-indigo-600" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-bold text-slate-900">Hỗ trợ cài đặt</p>
                      <p className="text-xs leading-5 text-slate-500">Theo hướng dẫn trong gói, trao đổi qua Zalo</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
                    <Monitor className="h-8 w-8 shrink-0 text-indigo-600" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-bold text-slate-900">Yêu cầu môi trường</p>
                      <p className="text-xs leading-5 text-slate-500">{product.require[0] || 'Xem trong hướng dẫn của gói'}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cột thông tin mua */}
              <div className="order-1 flex flex-col p-5 sm:p-6 lg:order-2 lg:p-8">
                <div className="mb-3 flex flex-wrap items-center gap-2 text-sm text-slate-500">
                  <span>
                    Mã code: <span className="font-mono font-bold text-indigo-700">{product.code}</span>
                  </span>
                  <span aria-hidden="true">•</span>
                  <span>{product.category}</span>
                  <TestStatusBadge status={product.testStatus} />
                </div>

                <h1 className="mb-4 text-3xl font-extrabold leading-tight text-slate-950 lg:text-4xl">
                  {product.title}
                </h1>

                <p className="mb-5 leading-7 text-slate-600">{product.desc}</p>

                <div className="mb-6 flex flex-wrap items-end gap-x-3 gap-y-1 border-y border-slate-100 py-5">
                  <span className="text-4xl font-extrabold tracking-tight text-indigo-600">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice > product.price && (
                    <span className="mb-1 text-lg text-slate-400 line-through">{formatPrice(product.originalPrice)}</span>
                  )}
                  <span className="mb-1.5 w-full text-sm text-slate-500 sm:w-auto">
                    Xác nhận lại giá, tài liệu và cách bàn giao qua Zalo trước khi thanh toán
                  </span>
                </div>

                <div
                  className={`mb-6 rounded-2xl border p-4 leading-relaxed ${
                    statusKind === 'smoke'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                      : statusKind === 'untested'
                        ? 'border-amber-300 bg-amber-50 text-amber-950'
                        : 'border-slate-300 bg-slate-50 text-slate-800'
                  }`}
                  role="note"
                >
                  <p className="font-bold">{product.testStatus || 'Chưa ghi trạng thái kiểm thử'}</p>
                  <p className="mt-1 text-sm leading-6">
                    {statusKind === 'smoke'
                      ? 'Bản code đã được chạy thật qua đăng nhập và các luồng chính trước khi đăng bán. Vẫn nên xem yêu cầu môi trường và danh sách tài liệu bàn giao bên dưới trước khi mua.'
                      : statusKind === 'untested'
                        ? 'Bản này còn phần chưa kiểm thử như ghi ở nhãn trên. Hãy trao đổi kỹ về môi trường chạy và phạm vi hỗ trợ trước khi mua.'
                        : 'Sản phẩm chưa ghi trạng thái kiểm thử. Hãy hỏi rõ tình trạng chạy và tài liệu đi kèm trước khi mua.'}
                  </p>
                </div>

                <div className="mb-6">
                  <h2 className="mb-2.5 text-sm font-extrabold uppercase tracking-wider text-slate-900">Công nghệ sử dụng</h2>
                  <div className="flex flex-wrap gap-2">
                    {product.techStack.map((tech) => (
                      <a
                        key={tech}
                        href={`/products/?tech=${encodeURIComponent(tech)}`}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-700"
                      >
                        {tech}
                      </a>
                    ))}
                  </div>
                </div>

                {product.documents.length > 0 && (
                  <div className="mb-8">
                    <h2 className="mb-2.5 text-sm font-extrabold uppercase tracking-wider text-slate-900">Bạn nhận được gì</h2>
                    <ul className="space-y-2">
                      {product.documents.map((doc) => (
                        <li key={doc.label} className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-3">
                          <FileText size={18} className="mt-0.5 shrink-0 text-indigo-600" aria-hidden="true" />
                          <span className="min-w-0">
                            <span className="block font-bold text-slate-900">{doc.label}</span>
                            {documentMeta(doc) && (
                              <span className="mt-0.5 block text-sm leading-6 text-slate-600">{documentMeta(doc)}</span>
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-auto flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => setIsContactModalOpen(true)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-4 text-lg font-bold text-white shadow-lg shadow-indigo-600/25 transition hover:-translate-y-0.5 hover:bg-indigo-800"
                  >
                    <Download size={22} aria-hidden="true" />
                    Liên hệ mua qua Zalo
                  </button>
                  {product.demo ? (
                    <a
                      href={product.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-slate-200 bg-white px-4 py-4 text-lg font-bold text-slate-800 transition hover:border-indigo-300 hover:bg-indigo-50"
                    >
                      <View size={22} aria-hidden="true" /> Xem demo
                    </a>
                  ) : (
                    <a
                      href="/dich-vu-sua-code/"
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-cyan-200 bg-cyan-50 px-4 py-4 text-center font-bold text-cyan-900 transition hover:bg-cyan-100"
                    >
                      <Wrench size={20} aria-hidden="true" /> Code của bạn đang lỗi? Xem dịch vụ sửa
                    </a>
                  )}
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  Nhắn mã {product.code} để xác nhận tài liệu bàn giao, cách thanh toán và phạm vi hỗ trợ cài đặt trước khi chuyển tiền.
                </p>
              </div>
            </div>

            {/* Chức năng chính */}
            {product.features.length > 0 && (
              <section className="border-t border-slate-100 p-5 sm:p-8" aria-labelledby="features-heading">
                <h2 id="features-heading" className="mb-4 text-2xl font-extrabold text-slate-950">Chức năng chính</h2>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 rounded-xl bg-slate-50 px-4 py-3 leading-6 text-slate-700">
                      <CheckCircle2 size={18} className="mt-1 shrink-0 text-indigo-600" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Tab mô tả / cài đặt / changelog */}
            <div className="border-t border-slate-100">
              <div className="flex overflow-x-auto border-b border-slate-200" role="tablist" aria-label="Thông tin sản phẩm">
                {(
                  [
                    ['desc', 'Mô tả chi tiết'],
                    ['setup', 'Hướng dẫn cài đặt'],
                    ['changelog', 'Lịch sử cập nhật'],
                  ] as const
                ).map(([tab, label]) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab}
                    onClick={() => setActiveTab(tab)}
                    className={`shrink-0 border-b-2 px-5 py-4 text-sm font-bold transition sm:px-8 ${
                      activeTab === tab
                        ? 'border-indigo-600 text-indigo-700'
                        : 'border-transparent text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="min-h-[300px] bg-white p-5 sm:p-8">
                {activeTab === 'desc' && (
                  <div id="desc" className="max-w-4xl">
                    <Markdown>{product.description}</Markdown>
                  </div>
                )}

                {activeTab === 'setup' && (
                  <div className="max-w-4xl">
                    <div className="flex gap-3 rounded-xl border border-indigo-200 bg-indigo-50 p-4">
                      <Monitor className="shrink-0 text-indigo-600" aria-hidden="true" />
                      <div>
                        <h3 className="font-bold text-indigo-950">Yêu cầu hệ thống</h3>
                        <ul className="mt-1 list-disc space-y-1 pl-5 text-slate-700">
                          {product.require.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <ol className="relative ml-3 mt-8 space-y-8 border-l border-slate-200">
                      {product.setup.map((step, i) => (
                        <li className="ml-6" key={step.title}>
                          <span className="absolute -left-4 flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700 ring-4 ring-white">
                            {i + 1}
                          </span>
                          <h3 className="mb-1 font-bold text-slate-900">{step.title}</h3>
                          <div className="leading-7 text-slate-600">
                            <Markdown>{step.description}</Markdown>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {activeTab === 'changelog' && (
                  <ul className="max-w-4xl space-y-3">
                    {product.changelog.map((entry) => (
                      <li key={entry} className="rounded-xl bg-slate-50 px-4 py-3 leading-6 text-slate-700">
                        <Markdown>{entry}</Markdown>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* FAQ riêng của sản phẩm */}
            {product.faq.length > 0 && (
              <section className="border-t border-slate-100 p-5 sm:p-8" aria-labelledby="faq-heading">
                <h2 id="faq-heading" className="mb-4 text-2xl font-extrabold text-slate-950">Câu hỏi thường gặp</h2>
                <div className="max-w-4xl divide-y divide-slate-200 rounded-2xl border border-slate-200">
                  {product.faq.map((item, index) => (
                    <div key={item.q}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(openFaq === index ? null : index)}
                        aria-expanded={openFaq === index}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-slate-900 transition hover:bg-slate-50"
                      >
                        {item.q}
                        <ChevronDown
                          size={19}
                          aria-hidden="true"
                          className={`shrink-0 text-indigo-600 transition-transform ${openFaq === index ? 'rotate-180' : ''}`}
                        />
                      </button>
                      {openFaq === index && (
                        <p className="px-5 pb-5 leading-7 text-slate-600">{item.a}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>

      {/* Liên quan: chỉ sản phẩm published; chưa có thì nói thật */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8" aria-labelledby="related-heading">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <h2 id="related-heading" className="text-2xl font-extrabold text-slate-950">Source code liên quan</h2>
          <a href="/products/" className="font-bold text-indigo-700 hover:underline">Xem tất cả sản phẩm →</a>
        </div>
        {related.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center">
            <p className="mx-auto max-w-xl leading-7 text-slate-600">
              Gian hàng đang hoàn thiện thêm sản phẩm theo chuẩn mới (kiểm thử thật, ảnh thật, tài liệu đầy đủ)
              và sẽ mở dần tại đây. Chưa thấy đề tài phù hợp, bạn có thể nhắn nhu cầu qua Zalo hoặc xem dịch vụ sửa code.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <a href="/products/" className="rounded-xl bg-indigo-600 px-5 py-2.5 font-bold text-white transition hover:bg-indigo-800">
                Xem source code đang bán
              </a>
              <a href="/dich-vu-sua-code/" className="rounded-xl border border-cyan-300 bg-cyan-50 px-5 py-2.5 font-bold text-cyan-900 transition hover:bg-cyan-100">
                Dịch vụ sửa code vibe code
              </a>
            </div>
          </div>
        )}
      </section>

      {isFullscreen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/95 p-4" role="dialog" aria-modal="true" aria-label={captionFor(selectedIndex)}>
          <button
            type="button"
            onClick={() => setIsFullscreen(false)}
            aria-label="Đóng ảnh toàn màn hình"
            className="absolute right-4 top-4 rounded-full p-2 text-white/80 transition hover:text-white"
          >
            <X size={30} aria-hidden="true" />
          </button>
          <img src={gallery[selectedIndex]} alt={captionFor(selectedIndex)} className="max-h-full max-w-full rounded-lg object-contain shadow-2xl" />
        </div>
      )}

      <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} product={product} />
    </>
  );
};

export default ProductDetail;
