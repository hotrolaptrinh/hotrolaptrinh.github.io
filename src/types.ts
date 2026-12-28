import React from 'react';

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface ProductDocument {
  label: string;
  format?: string;
  detail?: string;
  pages?: number;
  slides?: number;
  diagrams?: number;
}

export interface GalleryItem {
  src: string;
  caption: string;
  group: 'ui' | 'word' | 'slide' | 'diagram' | 'photo';
  label?: string;
}

export interface ProductVideo {
  src: string;
  poster: string;
  duration: string;
  durationSeconds: number;
  caption: string;
  captions?: string;
}

export interface Product {
  id: string;
  /** Mã ngắn hiển thị trên thẻ, ví dụ W003. */
  code: string;
  title: string;
  price: number;
  originalPrice: number;
  description: string;
  category: 'Website' | 'Mobile App' | 'Desktop' | 'AI/Data' | 'Script' | 'Game' | 'Other';
  techStack: string[];
  image: string;
  desc: string;
  images: string[];
  imageCaptions: string[];
  gallery: GalleryItem[];
  demo: string;
  video?: ProductVideo;
  require: string[];
  setup: { title: string; description: string }[];
  changelog: string[];
  testStatus?: string;
  imageNote?: string;
  features: string[];
  keywords: string[];
  documents: ProductDocument[];
  faq: { q: string; a: string }[];
  /** Ngày đăng ISO, dùng sắp xếp "Mới nhất". */
  date: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  popular: boolean;
}
