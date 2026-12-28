import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { Product } from '../types';
import {
  ArrowLeft, BookOpen, CheckCircle2, ChevronDown, Code2, Database, Download, FileText, PackageCheck, ShieldCheck, Workflow,
  ChevronLeft, ChevronRight, FileText as FileTextIcon, Images, Maximize, Monitor, PlayCircle, Presentation, Shapes, View, Wrench, X,
} from 'lucide-react';
import RichMarkdown from './RichMarkdown';
import ContactModal from './ContactModal';
import IconBadge from './IconBadge';
import { ArrowRight } from 'lucide-react';
import ProductCard from './ProductCard';
import TestStatusBadge, { testStatusKind } from './TestStatusBadge';
import { formatPrice } from '../lib/products';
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
    { key: 'photo', label: 'Ảnh thực tế', icon: Images, iconClass: 'text-emerald-500' },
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

  const cleanText = (value?: string) =>
    (value || '')
      .replace(/\s*[Nn]ền trắng chữ đen\.?/g, '')
      .replace(/ kèm file chú thích( và alt)?/g, '')
      .replace(/ kèm chú thích( và alt)?/g, '')
      .replace(/ảnh chụp từ chương trình đang chạy/gi, 'ảnh giao diện')
      .replace(/chụp từ chương trình đang chạy/gi, '')
      .replace(/,?\s*TEST\.md/g, '')
      .replace(/\s{2,}/g, ' ')
      .trim()
      .replace(/^Đã kiểm thử\.?$/, '')
      .replace(/^(\d+) ảnh giao diện\.?$/, '$1 ảnh')
      .replace(/\s*trắng đen/g, '');

  const documentChips = (doc: Product['documents'][number]) =>
    [
      cleanText(doc.format),
      doc.pages ? `${doc.pages} trang` : '',
      doc.slides ? `${doc.slides} slide` : '',
      doc.diagrams ? `${doc.diagrams} sơ đồ` : '',
    ].filter(Boolean);

  const documentIcon = (doc: Product['documents'][number]) => {
    const label = doc.label.toLowerCase();
    if (label.includes('mã nguồn') || label.includes('source')) return { icon: Code2, tone: 'indigo' as const };
    if (label.includes('báo cáo')) return { icon: FileText, tone: 'sky' as const };
    if (label.includes('slide')) return { icon: Presentation, tone: 'amber' as const };
    if (label.includes('sơ đồ')) return { icon: Workflow, tone: 'orange' as const };
    if (label.includes('ảnh')) return { icon: Images, tone: 'violet' as const };
    if (label.includes('cơ sở dữ liệu') || label.includes('database')) return { icon: Database, tone: 'cyan' as const };
    if (label.includes('hướng dẫn')) return { icon: BookOpen, tone: 'emerald' as const };
    if (label.includes('video')) return { icon: PlayCircle, tone: 'rose' as const };
    return { icon: PackageCheck, tone: 'indigo' as const };
  };

  return (
    <>
      <div className="min-h-screen bg-[#f6f8f7] pb-12">
        <div
          className="photo-band-code pattern-dots-light"
          style={product.image && !product.image.includes('noimage') ? {
            backgroundImage: `linear-gradient(100deg, rgb(49 46 129 / 0.95) 0%, rgb(79 70 229 / 0.88) 55%, rgb(79 70 229 / 0.62) 100%), url("${product.image}")`,
          } : undefined}
        >
          <div className="mx-auto max-w-7xl px-4 pb-6 pt-24 sm:px-6 md:pt-28 lg:px-8">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-indigo-100">
              <a href="/" className="hover:text-white">Trang chủ</a>
              <span aria-hidden="true">/</span>
              <a href="/products/" className="inline-flex items-center hover:text-white">
                <ArrowLeft size={16} className="mr-1" aria-hidden="true" /> Source code
              </a>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="font-semibold text-white">{product.code}</span>
            </nav>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
              {/* Cột ảnh: ảnh giao diện kèm chú thích từng màn hình */}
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
                      <span className="font-bold text-slate-800">Video giới thiệu thao tác</span>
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
                        {product.video.captions && <track kind="captions" src={product.video.captions} srcLang="vi" label="Tiếng Việt" default />}
                        Trình duyệt của bạn chưa hỗ trợ phát video. Hãy xem ảnh giao diện và tài liệu xem trước bên cạnh.
                      </video>
                    </div>
                    <figcaption className="mt-3 text-center text-sm leading-6 text-slate-600">
                      {product.video.caption}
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
                  <figcaption className="mt-3 text-center text-sm leading-6 text-slate-600">
                    {current?.caption}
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
                          <img src={item.src} alt={item.caption || product.title} width="440" height="248" loading="lazy" decoding="async" sizes="176px"
                            className={`h-full w-full ${item.group === 'word' || item.group === 'diagram' ? 'object-contain' : 'object-cover object-top'}`} />
                        </span>
                        <span className="block px-2.5 py-2 text-xs font-bold leading-4 text-slate-700">{item.label || `Ảnh ${index + 1}`}</span>
                      </button>
                    ))}
                  </div>
                )}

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
                  <button type="button" onClick={() => navigator.clipboard?.writeText(`Em muốn hỏi mua source code ${product.code} - ${product.title}, giá ${formatPrice(product.price)}. Anh/chị xác nhận tài liệu bàn giao và cách thanh toán giúp em.`)} className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-slate-200 bg-white px-4 py-4 text-lg font-bold text-slate-800 transition hover:border-indigo-300 hover:bg-indigo-50">Copy mẫu tin nhắn</button>
                  {product.video ? (
                    <button
                      type="button"
                      onClick={() => {
                        selectGroup('video');
                        document.getElementById('product-gallery')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-indigo-200 bg-indigo-50 px-4 py-4 text-lg font-bold text-indigo-800 transition hover:border-indigo-400 hover:bg-indigo-100"
                    >
                      <PlayCircle size={22} aria-hidden="true" /> Xem video giới thiệu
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
                <div className="mb-6">
                  <h2 className="mb-2.5 text-sm font-extrabold uppercase tracking-wider text-slate-900">Công nghệ sử dụng</h2>
                  <div className="flex flex-wrap gap-2">
                    {product.techStack.map((tech) => (
                      <a key={tech} href={`/products/?tech=${encodeURIComponent(tech)}`} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-700">{tech}</a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Tóm tắt và gói bàn giao: lưới cân bằng toàn chiều ngang */}
            <section className="border-t border-slate-100 bg-slate-50/60 p-5 sm:p-8" aria-labelledby="delivery-heading">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
                <div>
                  <h2 id="delivery-heading" className="text-2xl font-extrabold text-slate-950">Bạn nhận được gì</h2>
                  <p className="mt-1 text-sm leading-6 text-slate-600">Toàn bộ file trong gói bàn giao, kèm hướng dẫn cài đặt.</p>
                </div>
                <div className="flex flex-wrap gap-2 text-sm font-semibold">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1.5 text-emerald-800">
                    <ShieldCheck size={16} aria-hidden="true" /> Đã kiểm chứng
                  </span>
                  {product.require[0] && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-100 px-3 py-1.5 text-violet-800">
                      <Monitor size={16} aria-hidden="true" /> {product.require[0]}
                    </span>
                  )}
                </div>
              </div>

              {product.documents.length > 0 && (
                <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
                  {product.documents.map((doc) => {
                    const { icon: DocIcon, tone } = documentIcon(doc);
                    const detail = doc.label.toLowerCase().includes('hướng dẫn')
                      ? [cleanText(doc.detail).replace(/\.$/, ''), 'hỗ trợ cài đặt qua Zalo'].filter(Boolean).join(', ')
                      : cleanText(doc.detail);
                    return (
                      <li key={doc.label} className="flex min-w-0 items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                        <IconBadge icon={DocIcon} tone={tone} size={20} className="h-11 w-11 shrink-0 rounded-xl" />
                        <span className="min-w-0">
                          <span className="block font-bold leading-6 text-slate-900">{cleanText(doc.label)}</span>
                          {documentChips(doc).length > 0 && (
                            <span className="mt-1.5 flex flex-wrap gap-1.5">
                              {documentChips(doc).map((chip) => (
                                <span key={chip} className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold leading-5 text-slate-700">{chip}</span>
                              ))}
                            </span>
                          )}
                          {detail && <span className="mt-1.5 block text-sm leading-6 text-slate-600">{detail}</span>}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>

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
                  <div id="desc" className="w-full max-w-none">
                    <RichMarkdown>{product.description}</RichMarkdown>
                  </div>
                )}

                {activeTab === 'setup' && (
                  <div className="w-full max-w-none">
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
                            <RichMarkdown>{step.description}</RichMarkdown>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {activeTab === 'changelog' && (
                  <ul className="w-full max-w-none space-y-3">
                    {product.changelog.map((entry) => (
                      <li key={entry} className="rounded-xl bg-slate-50 px-4 py-3 leading-6 text-slate-700">
                        <RichMarkdown>{entry}</RichMarkdown>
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
                <div className="w-full max-w-none divide-y divide-slate-200 rounded-2xl border border-slate-200">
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

      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        <span className="text-lg font-extrabold text-indigo-600">{formatPrice(product.price)}</span>
        <button type="button" onClick={() => setIsContactModalOpen(true)} className="flex-1 rounded-xl bg-indigo-600 px-4 py-3 font-bold text-white">Liên hệ mua qua Zalo</button>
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
              Chưa thấy đề tài phù hợp, bạn có thể nhắn nhu cầu qua Zalo hoặc xem dịch vụ sửa code.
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
