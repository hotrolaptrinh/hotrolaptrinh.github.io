import React, { useState } from 'react';
import type { Product } from '../types';
import {
  ArrowLeft, ShieldCheck,
  BrushCleaning, Download, BookOpenCheck,
  Monitor, Smartphone, Database, Server, Globe,
  ZoomIn, Maximize, ChevronLeft, ChevronRight, X, LifeBuoy,
  View
} from 'lucide-react';
import Markdown from 'react-markdown';
import ContactModal from './ContactModal';
import ProductCard from './ProductCard';
import TestStatusBadge, { testStatusKind } from './TestStatusBadge';

interface ProductDetailProps {
  product: Product;
  related?: Product[];
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, related = [] }) => {
  const statusKind = testStatusKind(product.testStatus);
  const isPlaceholder = product.image.includes('noimage');
  const isIllustration = product.image.includes('/img/covers/');
  const code = product.id.split('-')[0].toUpperCase();
  const [activeTab, setActiveTab] = useState<'desc' | 'setup' | 'changelog'>('desc');
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [startIndex, setStartIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  React.useEffect(() => {
    setSelectedImage(product.image);
    setStartIndex(0);
  }, [product]);

  const thumbnails = product.images || [];
  const visibleThumbnails = thumbnails.slice(startIndex, startIndex + 3);

  const handleNext = () => {
    if (startIndex + 4 < thumbnails.length) {
      setStartIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (startIndex > 0) {
      setStartIndex(prev => prev - 1);
    }
  };

  return (
    <>
      <div className="min-h-screen bg-[#f6f8f7] pt-24 pb-12 animate-fade-in">
        <div className="max-w-7xl mx-auto px-0 sm:px-6 lg:px-8">
          {/* Breadcrumb & Back */}
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 px-4 text-sm text-gray-500 sm:px-0">
            <a href="/" className="hover:text-indigo-600">Trang chủ</a>
            <span aria-hidden="true">/</span>
            <a href="/products/" className="inline-flex items-center hover:text-indigo-600">
              <ArrowLeft size={16} className="mr-1" aria-hidden="true" /> Source code
            </a>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="font-semibold text-gray-700">{code}</span>
          </nav>

          <div className="bg-white rounded-[2rem] shadow-xl shadow-slate-200/60 border border-slate-200 overflow-hidden">
            <div className="flex flex-col lg:grid lg:grid-cols-[1.05fr_0.95fr] gap-0">

              {/* Left Column: Images */}
              <div className="order-2 p-4 sm:p-6 lg:order-1 lg:p-10 lg:bg-slate-50/70">
                <div className="relative aspect-video rounded-2xl overflow-hidden shadow-lg border border-gray-100 mb-4 group bg-gray-100">
                  <img
                    src={selectedImage}
                    alt={isPlaceholder ? `Ảnh giữ chỗ cho ${product.title}, không phải ảnh chụp giao diện thật` : isIllustration ? `Ảnh minh họa cho ${product.title}, không phải ảnh chụp giao diện thật` : `${product.title}. ${product.imageNote || ''}`}
                    className={`w-full h-full object-contain transition-transform duration-500 ${isZoomed ? 'scale-150 cursor-zoom-out' : 'cursor-zoom-in'}`}
                    onClick={() => setIsZoomed(!isZoomed)}
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-indigo-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
                      {product.category}
                    </span>
                  </div>
                  {(isPlaceholder || isIllustration || product.imageNote) && (
                    <div className="absolute bottom-4 left-4 rounded-md bg-slate-900/85 px-3 py-1.5 text-xs font-semibold text-white">
                      {isIllustration ? 'Ảnh minh họa, không phải ảnh chụp giao diện thật' : isPlaceholder ? 'Ảnh giữ chỗ, chưa phải ảnh chụp giao diện thật' : product.imageNote}
                    </div>
                  )}

                  {/* Image Controls */}
                  <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => { e.stopPropagation(); setIsZoomed(!isZoomed); }}
                      className="p-2 bg-white/90 backdrop-blur rounded-lg shadow-lg hover:bg-white text-gray-700 transition-colors"
                      title="Zoom"
                    >
                      <ZoomIn size={20} />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); setIsFullscreen(true); }}
                      className="p-2 bg-white/90 backdrop-blur rounded-lg shadow-lg hover:bg-white text-gray-700 transition-colors"
                      title="Fullscreen"
                    >
                      <Maximize size={20} />
                    </button>
                  </div>
                </div>

                {/* Thumbnails Carousel */}
                {thumbnails.length > 0 && (
                  <div className="relative flex items-center gap-2 select-none">
                    {thumbnails.length > 4 && (
                      <button
                        onClick={handlePrev}
                        disabled={startIndex === 0}
                        className={`p-1.5 rounded-full bg-white shadow-md border border-gray-200 text-gray-600 hover:text-indigo-600 transition-colors ${startIndex === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-50'}`}
                      >
                        <ChevronLeft size={20} />
                      </button>
                    )}

                    <div className="flex-1 grid grid-cols-3 gap-2">
                      {visibleThumbnails.map((thumbnail, index) => (
                        <div
                          key={startIndex + index}
                          onClick={() => setSelectedImage(thumbnail)}
                          className={`aspect-video rounded-lg overflow-hidden border-2 cursor-pointer transition-all ${selectedImage === thumbnail ? 'border-indigo-600 ring-2 ring-indigo-100' : 'border-transparent opacity-70 hover:opacity-100'}`}
                        >
                          <img
                            src={thumbnail}
                            alt="Thumbnail"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>

                    {thumbnails.length > 4 && (
                      <button
                        onClick={handleNext}
                        disabled={startIndex + 4 >= thumbnails.length}
                        className={`p-1.5 rounded-full bg-white shadow-md border border-gray-200 text-gray-600 hover:text-indigo-600 transition-colors ${startIndex + 4 >= thumbnails.length ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-50'}`}
                      >
                        <ChevronRight size={20} />
                      </button>
                    )}
                  </div>
                )}

                {/* Trust Badges */}
                <div className="mt-8 grid grid-cols-1 gap-3 min-[480px]:grid-cols-2">
                  <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-100">
                    <ShieldCheck className={`${statusKind === 'smoke' ? 'text-emerald-500' : statusKind === 'untested' ? 'text-amber-500' : 'text-slate-400'} w-8 h-8`} />
                    <div>
                      <p className="font-bold text-gray-900 text-sm">Trạng thái kiểm thử</p>
                      <p className="text-xs text-gray-500">{product.testStatus || "Chưa ghi trạng thái kiểm thử"}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-100">
                    <BrushCleaning className="text-green-500 w-8 h-8" />
                    <div>
                      <p className="font-bold text-gray-900 text-sm">Source rõ cấu trúc</p>
                      <p className="text-xs text-gray-500">Xem kỹ mô tả, công nghệ và yêu cầu môi trường</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-100">
                    <LifeBuoy className="text-green-500 w-8 h-8" />
                    <div>
                      <p className="font-bold text-gray-900 text-sm">Cam kết hỗ trợ</p>
                      <p className="text-xs text-gray-500">Trao đổi qua Zalo</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-100">
                    <BookOpenCheck className="text-green-500 w-8 h-8" />
                    <div>
                      <p className="font-bold text-gray-900 text-sm">Tài liệu đi kèm</p>
                      <p className="text-xs text-gray-500">Ghi rõ trong mô tả sản phẩm</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Info */}
              <div className="order-1 flex flex-col p-5 sm:p-6 lg:order-2 lg:p-10">
                <div className="mb-3 flex flex-wrap items-center gap-2 text-sm text-gray-500">
                  <span>Mã code: <span className="font-semibold text-indigo-600">{code}</span></span>
                  <span aria-hidden="true">•</span>
                  <span>{product.category}</span>
                  <TestStatusBadge status={product.testStatus} />
                </div>

                <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
                  {product.title}
                </h1>

                <div className="mb-6 flex flex-wrap items-end gap-3 border-b border-gray-100 pb-6">
                  <span className="text-4xl font-extrabold tracking-tight text-indigo-600">
                    {product.price.toLocaleString('vi-VN')}đ
                  </span>
                  {product.originalPrice > product.price && (
                    <>
                      <span className="mb-1 text-xl text-gray-400 line-through">
                        {product.originalPrice.toLocaleString('vi-VN')}đ
                      </span>
                      <span className="mb-2 rounded bg-red-100 px-2 py-0.5 text-xs font-bold text-red-600">
                        -{(100 - (product.price / product.originalPrice) * 100).toFixed(0)}%
                      </span>
                    </>
                  )}
                  <span className="mb-1.5 text-sm text-gray-500">Xác nhận lại giá và cách bàn giao qua Zalo trước khi thanh toán</span>
                </div>

                <div className={`mb-8 rounded-2xl border p-4 leading-relaxed ${statusKind === 'smoke' ? 'border-emerald-200 bg-emerald-50 text-emerald-950' : statusKind === 'untested' ? 'border-amber-300 bg-amber-50 text-amber-950' : 'border-slate-300 bg-slate-50 text-slate-800'}`} role="note">
                  <p className="font-bold">{product.testStatus || 'Chưa ghi trạng thái kiểm thử'}</p>
                  <p className="mt-1 text-sm">
                    {statusKind === 'smoke'
                      ? 'Bản này đã được chạy smoke test thật khi xây dựng. Vẫn nên xem yêu cầu môi trường và hỏi rõ tài liệu đi kèm trước khi mua.'
                      : statusKind === 'untested'
                        ? 'Bản này chưa được kiểm thử runtime, mới kiểm tra cấu trúc và tĩnh. Hãy trao đổi kỹ về môi trường chạy và phạm vi hỗ trợ trước khi mua; nếu cần bản chạy ngay, xem các sản phẩm đã smoke test thật.'
                        : 'Sản phẩm này chưa ghi trạng thái kiểm thử trên trang. Hãy hỏi rõ tình trạng chạy, ảnh/demo thật và tài liệu đi kèm trước khi mua.'}
                  </p>
                  {statusKind !== 'smoke' && (
                    <a href="/products/?test=smoke" className="mt-2 inline-block text-sm font-bold text-indigo-600 hover:underline">
                      Xem các bản đã smoke test thật →
                    </a>
                  )}
                </div>

                {/* Tech Stack Chips */}
                <div className="mb-8">
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Công nghệ sử dụng</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.techStack.map((tech, idx) => (
                      <span key={idx} className="inline-flex items-center px-3 py-1.5 rounded-lg border border-gray-200 bg-gray-50 text-gray-700 text-sm font-medium">
                        {tech === 'React' || tech === 'ReactJS' ? <Globe size={14} className="mr-1.5 text-blue-500" /> :
                          tech === 'Node.js' ? <Server size={14} className="mr-1.5 text-green-600" /> :
                            tech === 'Flutter' ? <Smartphone size={14} className="mr-1.5 text-blue-400" /> :
                              <Database size={14} className="mr-1.5 text-gray-500" />}
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Short Description */}
                <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                  {product.desc}
                </p>

                {/* Actions */}
                <div className="mt-auto flex flex-col gap-3 sm:flex-row sm:gap-4">
                  <button
                    type="button"
                    onClick={() => setIsContactModalOpen(true)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-4 text-lg font-bold text-white shadow-lg shadow-indigo-600/25 transition-all hover:-translate-y-0.5 hover:bg-indigo-700"
                  >
                    <Download size={24} aria-hidden="true" />
                    Liên hệ mua qua Zalo
                  </button>
                  {product.demo ? (
                    <a href={product.demo} target="_blank" rel="noreferrer" className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-slate-200 bg-white px-4 py-4 text-lg font-bold text-slate-800 transition-colors hover:border-indigo-300 hover:bg-indigo-50">
                      <View size={24} aria-hidden="true" />
                      Xem demo
                    </a>
                  ) : (
                    <a href="/dich-vu-sua-code/" className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-cyan-200 bg-cyan-50 px-4 py-4 text-center text-lg font-bold text-cyan-900 transition-colors hover:bg-cyan-100">
                      Code của bạn đang lỗi? Xem dịch vụ sửa
                    </a>
                  )}
                </div>
                <p className="mt-3 text-sm text-gray-500">
                  Nhắn mã {code} để xác nhận tài liệu đi kèm, cách thanh toán, bàn giao và phạm vi hỗ trợ cài đặt trước khi chuyển tiền.
                </p>
              </div>
            </div>

            {/* Detailed Tabs */}
            <div className="border-t border-gray-100">
              <div className="flex overflow-x-auto border-b border-slate-200" role="tablist" aria-label="Thông tin sản phẩm">
                <button
                  onClick={() => setActiveTab('desc')}
                  className={`shrink-0 px-5 py-4 font-bold text-sm sm:px-8 focus:outline-none border-b-2 transition-colors ${activeTab === 'desc' ? 'border-indigo-600 text-indigo-700' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                >
                  <span className="hidden md:inline">Mô tả chi tiết</span>
                  <span className="md:hidden">Mô tả</span>
                </button>
                <button
                  onClick={() => setActiveTab('setup')}
                  className={`shrink-0 px-5 py-4 font-bold text-sm sm:px-8 focus:outline-none border-b-2 transition-colors ${activeTab === 'setup' ? 'border-indigo-600 text-indigo-700' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                >
                  <span className="hidden md:inline">Hướng dẫn cài đặt</span>
                  <span className="md:hidden">Cài đặt</span>
                </button>
                <button
                  onClick={() => setActiveTab('changelog')}
                  className={`shrink-0 px-5 py-4 font-bold text-sm sm:px-8 focus:outline-none border-b-2 transition-colors ${activeTab === 'changelog' ? 'border-indigo-600 text-indigo-700' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                >
                  <span className="hidden md:inline">Change log</span>
                  <span className="md:hidden">Log</span>
                </button>
              </div>

              <div className="p-4 lg:p-6 bg-white min-h-[300px]">
                {activeTab === 'desc' && (
                  <div id="desc">
                    <div className="text-gray-600 mb-6 leading-relaxed">
                      <Markdown>{product.description}</Markdown>
                    </div>

                  </div>
                )}

                {activeTab === 'setup' && (
                  <div className="max-w-4xl space-y-6">
                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex gap-3">
                      <Monitor className="text-blue-600 flex-shrink-0" />
                      <div>
                        <h4 className="font-bold text-blue-900">Yêu cầu hệ thống</h4>
                        <ul>
                          {product.require.map((require, i) => (
                            <li key={i} className="mb-1">
                              <span>{require}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <ol className="relative border-l border-gray-200 ml-3 space-y-8 mt-6">
                      {product.setup.map((setup, i) => (
                        <li className="mb-10 ml-6" key={i}>
                          <span className="absolute flex items-center justify-center w-8 h-8 bg-indigo-100 rounded-full -left-4 ring-4 ring-white">
                            <span className="font-bold text-indigo-700">{i + 1}</span>
                          </span>
                          <h3 className="font-bold text-gray-900 mb-1">{setup.title}</h3>
                          <Markdown>{setup.description}</Markdown>
                        </li>
                      ))}

                    </ol>
                  </div>
                )}

                {activeTab === 'changelog' && (
                  <div className="max-w-4xl">
                    <ul className="relative border-l border-gray-200">
                      {product.changelog.map((changelog, i) => (
                        <li className="mb-10 ml-6" key={i}>
                          <span className="absolute flex items-center justify-center w-8 h-8 bg-indigo-100 rounded-full -left-4 ring-4 ring-white">
                            <span className="font-bold text-indigo-700">-</span>
                          </span>
                          <Markdown>{changelog}</Markdown>
                        </li>
                      ))}

                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8" aria-labelledby="related-heading">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <h2 id="related-heading" className="text-2xl font-extrabold text-gray-900">Source code liên quan</h2>
            <a href="/products/" className="font-bold text-indigo-600 hover:underline">Xem tất cả sản phẩm →</a>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      {/* Fullscreen Modal */}
      {isFullscreen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 animate-fade-in">
          <button
            onClick={() => setIsFullscreen(false)}
            className="absolute top-4 right-4 text-white/70 hover:text-white p-2 transition-colors"
          >
            <X size={32} />
          </button>
          <img
            src={selectedImage}
            alt="Fullscreen"
            className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
          />
        </div>
      )}

      {/* Contact Modal */}
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        product={product}
      />
    </>
  );
};

export default ProductDetail;