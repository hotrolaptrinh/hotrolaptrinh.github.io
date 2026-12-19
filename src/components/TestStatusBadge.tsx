import React from 'react';
import { CheckCircle2, AlertTriangle, HelpCircle } from 'lucide-react';

export function testStatusKind(status?: string): 'smoke' | 'untested' | 'unknown' {
  if (
    status?.startsWith('Đã kiểm thử thật') ||
    status?.startsWith('Đã kiểm thử chức năng') ||
    status?.startsWith('Đã kiểm thử trên Linux')
  )
    return 'smoke';
  if (status?.includes('đang sửa') || status?.includes('GUI cần test') || status?.startsWith('Chưa kiểm thử')) return 'untested';
  return 'unknown';
}

const styles = {
  smoke: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  untested: 'bg-amber-50 text-amber-900 border-amber-300',
  unknown: 'bg-slate-100 text-slate-700 border-slate-300',
};

const TestStatusBadge: React.FC<{ status?: string; className?: string }> = ({ status, className = '' }) => {
  const kind = testStatusKind(status);
  const Icon = kind === 'smoke' ? CheckCircle2 : kind === 'untested' ? AlertTriangle : HelpCircle;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold ${styles[kind]} ${className}`}>
      <Icon size={14} aria-hidden="true" />
      {status || 'Chưa ghi trạng thái kiểm thử'}
    </span>
  );
};

export default TestStatusBadge;
