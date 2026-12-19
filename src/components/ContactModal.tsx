import React, { useRef, useState } from 'react';
import { useDialogFocus } from '../lib/useDialogFocus';
import { X, MessageCircle, Facebook, Copy } from 'lucide-react';
import { CONTACT } from '../consts';
import type { Product } from '../types';

interface ContactModalProps {
    isOpen: boolean;
    onClose: () => void;
    product?: Product;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose, product }) => {
    const [copied, setCopied] = useState(false);
    const dialogRef = useRef<HTMLDivElement>(null);
    useDialogFocus(isOpen, dialogRef, onClose);
    if (!isOpen) return null;

    const code = product ? product.id.split('-')[0].toUpperCase() : '';
    const message = product
        ? `Chào bạn, mình muốn hỏi mua source code ${code} - ${product.title}, giá niêm yết ${product.price.toLocaleString('vi-VN')}đ, trạng thái kiểm thử: ${product.testStatus || 'chưa ghi'}. Bạn xác nhận giúp mình tài liệu đi kèm, cách bàn giao và phạm vi hỗ trợ cài đặt nhé.`
        : 'Chào bạn, mình muốn hỏi mua source code.';

    const copyMessage = async () => {
        await navigator.clipboard.writeText(message);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2500);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
            <div className="absolute inset-0" onClick={onClose}></div>

            <div ref={dialogRef} tabIndex={-1} className="relative z-10 w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-2xl outline-none">
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Đóng"
                    className="absolute right-4 top-4 z-20 rounded-full p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
                >
                    <X size={24} />
                </button>

                <div className="p-6 text-center">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                        <MessageCircle size={24} />
                    </div>
                    <h3 id="contact-modal-title" className="mb-1 text-xl font-bold text-gray-900">Liên hệ mua code</h3>
                    {product ? (
                        <p className="mb-4 text-sm text-gray-600">
                            <strong>{code}</strong> · {product.price.toLocaleString('vi-VN')}đ · {product.testStatus}
                        </p>
                    ) : (
                        <p className="mb-4 text-sm text-gray-500">Gửi tin nhắn để xác nhận giá, tài liệu và cách bàn giao</p>
                    )}

                    <div className="mb-5 flex justify-center">
                        <div className="rounded-xl border border-gray-100 bg-white p-2 shadow-sm">
                            <img src="/img/qrzalo.jpg" alt="Mã QR Zalo" className="h-32 w-32 object-contain" />
                            <p className="mt-2 text-[10px] font-medium uppercase tracking-wide text-gray-400">Quét mã Zalo {CONTACT.zaloDisplay}</p>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <button
                            type="button"
                            onClick={copyMessage}
                            className="flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-200 bg-indigo-50 py-3 px-6 text-base font-bold text-indigo-700 transition hover:bg-indigo-100"
                        >
                            <Copy size={18} aria-hidden="true" /> {copied ? 'Đã sao chép tin nhắn mẫu' : 'Sao chép tin nhắn mẫu'}
                        </button>
                        <a
                            href={CONTACT.zaloUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 py-3 px-6 text-base font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:bg-blue-700"
                        >
                            <MessageCircle size={18} aria-hidden="true" /> Chat qua Zalo
                        </a>
                        <a
                            href={CONTACT.messengerUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex w-full items-center justify-center gap-3 rounded-xl border border-gray-200 bg-white py-3 px-6 text-base font-bold text-gray-700 transition-all hover:border-blue-200 hover:bg-gray-50 hover:text-blue-600"
                        >
                            <Facebook size={20} className="text-blue-600" aria-hidden="true" /> Chat Messenger
                        </a>
                    </div>

                    <p className="sr-only" role="status" aria-live="polite">{copied ? 'Đã sao chép tin nhắn mẫu vào bộ nhớ tạm.' : ''}</p>
                    <p className="mt-5 border-t border-gray-50 pt-4 text-xs text-gray-500">
                        Giá, tài liệu đi kèm, cách thanh toán và phạm vi hỗ trợ được xác nhận trước khi chuyển tiền.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ContactModal;
