import React from 'react';
import type { LucideIcon } from 'lucide-react';

export type IconTone = 'indigo' | 'violet' | 'sky' | 'cyan' | 'amber' | 'orange' | 'rose' | 'emerald';

/** Chip icon SVG nhiều màu dùng chung toàn site, thay cho emoji/icon đơn sắc.
 *  Màu emerald chỉ dành cho trạng thái đã kiểm thử. */
const IconBadge: React.FC<{ icon: LucideIcon; tone?: IconTone; size?: number; className?: string }> = ({
  icon: Icon,
  tone = 'indigo',
  size = 22,
  className = 'h-11 w-11',
}) => (
  <span className={`icon-chip tone-${tone} ${className}`} aria-hidden="true">
    <Icon size={size} strokeWidth={2.2} />
  </span>
);

export default IconBadge;
