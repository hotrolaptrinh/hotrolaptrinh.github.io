import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { Product } from '../types';
import {
  ArrowLeft, CheckCircle2, ChevronDown, Download, FileText, LifeBuoy,
  ChevronLeft, ChevronRight, FileText as FileTextIcon, Images, Maximize, Monitor, PlayCircle, Presentation, Shapes, View, Wrench, X,
} from 'lucide-react';
import Markdown from 'react-markdown';
import ContactModal from './ContactModal';
import IconBadge from './IconBadge';
import { ArrowRight } from 'lucide-react';
import ProductCard from './ProductCard';
import TestStatusBadge, { testStatusKind } from './TestStatusBadge';
import { documentLabel, formatPrice } from '../lib/products';
import { handleTabListKeyDown, useDialogFocus } from '../lib/useDialogFocus';

interface ProductDetailProps {
  product: Product;
  related?: Product[];
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, related = [] }) => {
  const statusKind = testStatusKind(product.testStatus);
  const gallery = product.gallery.length
    ? product.gallery
    : product.images.map((src, i) => ({ src, caption: product.imageCaptions[i] || product.title, group: 'ui' as const, label: undefined }));
  const groupMeta = [
    ...(product.video ? [{ key: 'video', label: 'Video demo', icon: PlayCircle, iconClass: 'text-rose-500' } as const] : []),
    { key: 'ui', label: 'Giao diện phần mềm', icon: Images, iconClass: 'text-violet-500' },
    { key: 'word', label: 'Báo cáo Word', icon: FileTextIcon, iconClass: 'text-sky-500' },
    { key: 'slide', label: 'Slide thuyết trình', icon: Presentation, iconClass: 'text-orange-500' },
    { key: 'diagram', label: 'Sơ đồ', icon: Shapes, iconClass: 'text-fuchsia-500' },
  ] as const;
  const groups = groupMeta.filter((g) => g.key === 'video' || gallery.some((item) => item.group === g.key));
  const [activeGroup, setActiveGroup] = useState<(typeof groupMeta)[number]['key']>('ui');
  const items = useMemo(() => gallery.filter((item) => item.group === activeGroup), [gallery, activeGroup]);
  const [activeTab, setActiveTab] = useState<'desc' | 'setup' | 'changelog'>('desc');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const touchX = useRef<number | null>(null);
  const fullscreenRef = useRef<HTMLDivElement>(null);
  useDialogFocus(isFullscreen, fullscreenRef, () => setIsFullscreen(false));
  const current = items[Math.min(selectedIndex, Math.max(items.length - 1, 0))] || gallery[0];
  const move = (delta: number) => setSelectedIndex((i) => (i + delta + items.length) % items.length);
  const selectGroup = (key: (typeof groupMeta)[number]['key']) => { setActiveGroup(key); setSelectedIndex(0); };

  useEffect(() => {
    if (!isFullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') move(1);
      if (e.key === 'ArrowLeft') move(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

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
            <div className="flex flex-col lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
              {/* Cột ảnh: ảnh thật kèm chú thích từng màn hình */}
              <div id="product-gallery" className="order-2 min-w-0 lg:order-1 scroll-mt-24 p-4 sm:p-6 lg:bg-slate-50/70 lg:p-8">
                <div className="mb-3 flex flex-wrap gap-2" role="tablist" aria-label="Nhóm ảnh xem trước" onKeyDown={(e) => handleTabListKeyDown(e, (i) => selectGroup(groups[i].key))}>
                  {groups.map(({ key, label, icon: Icon, iconClass }) => {
                    const count = key === 'video' ? 1 : gallery.filter((item) => item.group === key).length;
                    return (
                      <button key={key} type="button" role="tab" id={`gallery-tab-${key}`}
                        aria-selected={activeGroup === key} aria-controls="gallery-panel"
                        tabIndex={activeGroup === key ? 0 : -1}
                        onClick={() => selectGroup(key)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-bold transition ${activeGroup === key ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25' : 'border border-slate-300 bg-white text-slate-700 hover:border-indigo-400 hover:text-indigo-700'}`}>
                        <Icon size={16} className={activeGroup === key ? 'text-white' : iconClass} aria-hidden="true" /> {label}
                        <span className={`rounded-full px-1.5 text-xs ${activeGroup === key ? 'bg-white/20' : 'bg-slate-100'}`}>{count}</span>
                      </button>
                    );
                  })}
                </div>

                <div role="tabpanel" id="gallery-panel" aria-labelledby={`gallery-tab-${activeGroup}`}>
                {activeGroup === 'video' && product.video ? (
                  <figure>
                    <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                      <span className="font-bold text-slate-800">Video demo thao tác thật</span>
                      <span className="font-semibold text-slate-500">{product.video.duration}</span>
                    </div>
                    <div className="overflow-hidden rounded-2xl border border-slate-300 bg-slate-950 shadow-inner">
                      <video
                        key={product.video.src}
                        src={product.video.src}
                        poster={product.video.poster}
                        controls
                        preload="none"
                        playsInline
                        className="aspect-video h-full w-full bg-slate-950 object-contain"
                        aria-label={product.video.caption}
                      >
                        Trình duyệt của bạn chưa hỗ trợ phát video. Hãy xem ảnh giao diện và tài liệu xem trước bên cạnh.
                      </video>
                    </div>
                    <figcaption className="mt-3 text-sm leading-6 text-slate-600">
                      {product.video.caption} Video quay thao tác thật trên dữ liệu demo hư cấu, không phải demo trực tiếp.
                    </figcaption>
                  </figure>
                ) : (
                <figure>
                  <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                    <span className="font-bold text-slate-800">{current?.label || groups.find((g) => g.key === activeGroup)?.label}</span>
                    <span className="flex shrink-0 items-center gap-2">
                      <span className="font-semibold text-slate-500">{selectedIndex + 1} / {items.length}</span>
                      {items.length > 1 && (<>
                        <button type="button" onClick={() => move(-1)} aria-label="Ảnh trước" className="rounded-full border border-slate-300 bg-white p-1.5 text-slate-700 transition hover:border-indigo-500 hover:text-indigo-700"><ChevronLeft size={18} aria-hidden="true" /></button>
                        <button type="button" onClick={() => move(1)} aria-label="Ảnh tiếp theo" className="rounded-full border border-slate-300 bg-white p-1.5 text-slate-700 transition hover:border-indigo-500 hover:text-indigo-700"><ChevronRight size={18} aria-hidden="true" /></button>
                      </>)}
                    </span>
                  </div>
                  <div className="group relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-2xl border border-slate-300 bg-[linear-gradient(145deg,#eef2ff,#f8fafc_55%,#ecfeff)] shadow-inner"
                    onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
                    onTouchEnd={(e) => { if (touchX.current === null) return; const dx = e.changedTouches[0].clientX - touchX.current; if (Math.abs(dx) > 45) move(dx < 0 ? 1 : -1); touchX.current = null; }}>
                    <img key={current?.src} src={current?.src} alt={current?.caption || product.title}
                      width="1900" height="1188" fetchPriority="high" decoding="async" sizes="(min-width: 1024px) 52vw, 100vw"
                      className="h-full max-h-full w-full max-w-full cursor-zoom-in object-contain drop-shadow-sm"
                      onClick={() => setIsFullscreen(true)} />
                    <button type="button" onClick={() => setIsFullscreen(true)} aria-label="Phóng to xem toàn màn hình"
                      className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-slate-950/80 px-3 py-2 text-xs font-bold text-white shadow-lg backdrop-blur transition hover:bg-indigo-600">
                      <Maximize size={15} aria-hidden="true" /> Phóng to
                    </button>
                  </div>
                  <figcaption className="mt-3 text-sm leading-6 text-slate-600">
                    {current?.caption}
                    {activeGroup === 'ui' && product.imageNote ? ` (${product.imageNote.toLowerCase()})` : ''}
                  </figcaption>
                </figure>
                )}

                {activeGroup !== 'video' && items.length > 1 && (
                  <div className="mt-4 flex snap-x gap-3 overflow-x-auto pb-2" role="list" aria-label="Danh sách ảnh xem trước">
                    {items.map((item, index) => (
                      <button key={item.src} type="button" onClick={() => setSelectedIndex(index)}
                        aria-pressed={selectedIndex === index}
                        aria-label={`Xem ảnh ${index + 1}: ${item.caption}`}
                        className={`w-36 shrink-0 snap-start overflow-hidden rounded-xl border-2 bg-white text-left transition sm:w-44 ${selectedIndex === index ? 'border-indigo-600 ring-2 ring-indigo-100' : 'border-slate-200 opacity-80 hover:border-indigo-300 hover:opacity-100'}`}>
                        <span className="block aspect-video bg-slate-100">
                          <img src={item.src} alt="" width="440" height="248" loading="lazy" decoding="async" sizes="176px"
                            className={`h-full w-full ${item.group === 'word' || item.group === 'diagram' ? 'object-contain' : 'object-cover object-top'}`} />
                        </span>
                        <span className="block px-2.5 py-2 text-xs font-bold leading-4 text-slate-700">{item.label || `Ảnh ${index + 1}`}</span>
                      </button>
                    ))}
                  </div>
                )}

                </div>

                <div className="mt-6 grid grid-cols-1 gap-3 min-[480px]:grid-cols-2">
                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
                    <IconBadge icon={CheckCircle2} tone={statusKind === 'smoke' ? 'emerald' : 'indigo'} size={20} className="h-11 w-11 rounded-xl" />
                    <div><p className="text-sm font-bold text-slate-900">Trạng thái kiểm thử</p><p className="text-xs leading-5 text-slate-500">{product.testStatus || 'Chưa ghi trạng thái kiểm thử'}</p></div>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
                    <IconBadge icon={FileText} tone="sky" size={20} className="h-11 w-11 rounded-xl" />
                    <div><p className="text-sm font-bold text-slate-900">Tài liệu bàn giao</p><p className="text-xs leading-5 text-slate-500">{documentLabel(product)}</p></div>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
                    <IconBadge icon={LifeBuoy} tone="amber" size={20} className="h-11 w-11 rounded-xl" />
                    <div><p className="text-sm font-bold text-slate-900">Hỗ trợ cài đặt</p><p className="text-xs leading-5 text-slate-500">Theo hướng dẫn trong gói, trao đổi qua Zalo</p></div>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
                    <IconBadge icon={Monitor} tone="violet" size={20} className="h-11 w-11 rounded-xl" />
                    <div><p className="text-sm font-bold text-slate-900">Yêu cầu môi trường</p><p className="text-xs leading-5 text-slate-500">{product.require[0] || 'Xem trong hướng dẫn của gói'}</p></div>
                  </div>
                </div>
              </div>

              <div className="order-1 flex min-w-0 flex-col p-5 sm:p-6 lg:order-2 lg:p-8">
                <div className="mb-3 flex flex-wrap items-center gap-2 text-sm text-slate-500">
                  <span>Mã code: <span className="font-mono font-bold text-indigo-700">{product.code}</span></span>
                  <span aria-hidden="true">•</span><span>{product.category}</span>
                  <TestStatusBadge status={product.testStatus} />
                </div>
                <h1 className="mb-4 text-3xl font-extrabold leading-tight text-slate-950 lg:text-4xl">{product.title}</h1>
                <p className="mb-5 leading-7 text-slate-600">{product.desc}</p>
                <div className="mb-6 flex flex-wrap items-end gap-x-3 gap-y-1 border-y border-slate-100 py-5">
                  <span className="text-4xl font-extrabold tracking-tight text-indigo-600">{formatPrice(product.price)}</span>
                  {product.originalPrice > product.price && (<span className="mb-1 text-lg text-slate-500 line-through">{formatPrice(product.originalPrice)}</span>)}
                  <span className="mb-1.5 w-full text-sm text-slate-500 sm:w-auto">Xác nhận lại giá, tài liệu và cách bàn giao qua Zalo trước khi thanh toán</span>
                </div>
                <div className="mb-6 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => setIsContactModalOpen(true)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-4 text-lg font-bold text-white shadow-lg shadow-indigo-600/25 transition hover:-translate-y-0.5 hover:bg-indigo-800"
                  >
                    <Download size={22} aria-hidden="true" />
                    Liên hệ mua qua Zalo
                  </button>
                  {product.video ? (
                    <button
                      type="button"
                      onClick={() => {
                        selectGroup('video');
                        document.getElementById('product-gallery')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-indigo-200 bg-indigo-50 px-4 py-4 text-lg font-bold text-indigo-800 transition hover:border-indigo-400 hover:bg-indigo-100"
                    >
                      <PlayCircle size={22} aria-hidden="true" /> Xem video demo
                    </button>
                  ) : product.demo ? (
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
                <div className={`mb-6 rounded-2xl border p-4 leading-relaxed ${statusKind === 'smoke' ? 'border-emerald-200 bg-emerald-50 text-emerald-950' : statusKind === 'untested' ? 'border-amber-300 bg-amber-50 text-amber-950' : 'border-slate-300 bg-slate-50 text-slate-800'}`} role="note">
                  <p className="font-bold">{product.testStatus || 'Chưa ghi trạng thái kiểm thử'}</p>
                  <p className="mt-1 text-sm leading-6">{statusKind === 'smoke' ? 'Bản code đã được chạy thật qua đăng nhập và các luồng chính trước khi đăng bán. Vẫn nên xem yêu cầu môi trường và danh sách tài liệu bàn giao bên dưới trước khi mua.' : statusKind === 'untested' ? 'Bản này còn phần chưa kiểm thử như ghi ở nhãn trên. Hãy trao đổi kỹ về môi trường chạy và phạm vi hỗ trợ trước khi mua.' : 'Sản phẩm chưa ghi trạng thái kiểm thử. Hãy hỏi rõ tình trạng chạy và tài liệu đi kèm trước khi mua.'}</p>
                </div>
                <div className="mb-6">
                  <h2 className="mb-2.5 text-sm font-extrabold uppercase tracking-wider text-slate-900">Công nghệ sử dụng</h2>
                  <div className="flex flex-wrap gap-2">
                    {product.techStack.map((tech) => (
                      <a key={tech} href={`/products/?tech=${encodeURIComponent(tech)}`} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-700">{tech}</a>
                    ))}
                  </div>
                </div>
                {product.documents.length > 0 && (
                  <div className="mb-8">
                    <h2 className="mb-2.5 text-sm font-extrabold uppercase tracking-wider text-slate-900">Bạn nhận được gì</h2>
                    <ul className="space-y-2">
                      {product.documents.map((doc) => (
                        <li key={doc.label} className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-3">
                          <span className="icon-chip tone-sky mt-0.5 h-7 w-7 rounded-lg" aria-hidden="true"><FileText size={15} /></span>
                          <span className="min-w-0">
                            <span className="block font-bold text-slate-900">{doc.label}</span>
                            {documentMeta(doc) && (<span className="mt-0.5 block text-sm leading-6 text-slate-600">{documentMeta(doc)}</span>)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}


              </div>
            </div>

            {/* Chức năng chính */}
            {product.features.length > 0 && (
              <section className="border-t border-slate-100 p-5 sm:p-8" aria-labelledby="features-heading">
                <h2 id="features-heading" className="mb-4 text-2xl font-extrabold text-slate-950">Chức năng chính</h2>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 rounded-xl bg-slate-50 px-4 py-3 leading-6 text-slate-700">
                      <IconBadge icon={CheckCircle2} tone="violet" size={15} className="mt-0.5 h-6 w-6 rounded-md" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Tab mô tả / cài đặt / changelog */}
            <div className="border-t border-slate-100">
              <div className="flex overflow-x-auto border-b border-slate-200" role="tablist" aria-label="Thông tin sản phẩm"
                onKeyDown={(e) => handleTabListKeyDown(e, (i) => setActiveTab((['desc', 'setup', 'changelog'] as const)[i]))}>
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
                    id={`info-tab-${tab}`}
                    aria-selected={activeTab === tab}
                    aria-controls="info-panel"
                    tabIndex={activeTab === tab ? 0 : -1}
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

              <div role="tabpanel" id="info-panel" aria-labelledby={`info-tab-${activeTab}`} className="min-h-[300px] bg-white p-5 sm:p-8">
                {activeTab === 'desc' && (
                  <div id="desc" className="max-w-4xl">
                    <Markdown>{product.description}</Markdown>
                  </div>
                )}

                {activeTab === 'setup' && (
                  <div className="max-w-4xl">
                    <div className="flex gap-3 rounded-xl border border-indigo-200 bg-indigo-50 p-4">
                      <IconBadge icon={Monitor} tone="violet" size={18} className="h-9 w-9 rounded-lg" />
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
          <a href="/products/" className="inline-flex items-center gap-1.5 font-bold text-indigo-700 hover:underline">Xem tất cả sản phẩm <ArrowRight size={16} aria-hidden="true" /></a>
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

      {isFullscreen && current && (
        <div ref={fullscreenRef} tabIndex={-1} className="fixed inset-0 z-[70] flex flex-col bg-black/96 p-3 outline-none sm:p-6" role="dialog" aria-modal="true" aria-label={current.caption}
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => { if (touchX.current === null) return; const dx = e.changedTouches[0].clientX - touchX.current; if (Math.abs(dx) > 45) move(dx < 0 ? 1 : -1); touchX.current = null; }}>
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 pb-3 text-white">
            <p className="min-w-0 text-sm leading-6"><strong>{current.label}</strong> · {selectedIndex + 1}/{items.length}<span className="mt-0.5 block text-white/75">{current.caption}</span></p>
            <button type="button" onClick={() => setIsFullscreen(false)} aria-label="Đóng ảnh toàn màn hình"
              className="shrink-0 rounded-full bg-white/10 p-2.5 text-white transition hover:bg-indigo-600">
              <X size={26} aria-hidden="true" />
            </button>
          </div>
          <div className="relative mx-auto flex min-h-0 w-full max-w-6xl flex-1 items-center justify-center">
            <img src={current.src} alt={current.caption} className="max-h-full max-w-full rounded-lg bg-white object-contain shadow-2xl" />
            {items.length > 1 && (<>
              <button type="button" onClick={() => move(-1)} aria-label="Ảnh trước" className="absolute left-1 top-1/2 -translate-y-1/2 rounded-full bg-white/12 p-3 text-white backdrop-blur transition hover:bg-indigo-600"><ChevronLeft size={26} aria-hidden="true" /></button>
              <button type="button" onClick={() => move(1)} aria-label="Ảnh tiếp theo" className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full bg-white/12 p-3 text-white backdrop-blur transition hover:bg-indigo-600"><ChevronRight size={26} aria-hidden="true" /></button>
            </>)}
          </div>
          <p className="pt-3 text-center text-xs text-white/60">Dùng phím <kbd className="rounded bg-white/15 px-1.5 py-0.5 font-sans font-bold text-white">←</kbd> <kbd className="rounded bg-white/15 px-1.5 py-0.5 font-sans font-bold text-white">→</kbd> để chuyển ảnh, <kbd className="rounded bg-white/15 px-1.5 py-0.5 font-sans font-bold text-white">Esc</kbd> để đóng</p>
        </div>
      )}

      <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} product={product} />
    </>
  );
};

export default ProductDetail;
