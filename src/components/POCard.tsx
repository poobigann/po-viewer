'use client';

import { PurchaseOrder } from '@/types/po';
import { formatCurrency, formatDate } from '@/lib/utils';

interface POCardProps {
  po: PurchaseOrder;
  isSelected: boolean;
  onClick: () => void;
  index: number;
}

export function POCard({ po, isSelected, onClick, index }: POCardProps) {
  const lineItemCount = po.tables.reduce((acc, table) => acc + table.length, 0);

  return (
    <div
      onClick={onClick}
      className={`glass-card glass-card-hover cursor-pointer p-5 opacity-0 animate-fade-in-up ${
        isSelected ? 'ring-2 ring-[var(--accent-blue)] border-[var(--accent-blue)]' : ''
      }`}
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="info-label">Order Number</p>
          <p className="mono text-lg font-semibold text-[var(--accent-cyan)]">
            #{po.order_number}
          </p>
        </div>
        <span className="badge badge-emerald">
          {formatCurrency(po.total_amount, po.currency)}
        </span>
      </div>

      <div className="space-y-2">
        <div>
          <p className="info-label">Supplier</p>
          <p className="info-value text-sm truncate">{po.supplier_name}</p>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-[var(--border-color)]">
          <div className="flex items-center gap-4">
            <span className="text-xs text-[var(--text-muted)]">
              {formatDate(po.creation_date)}
            </span>
            <span className="badge badge-blue text-xs">
              {lineItemCount} item{lineItemCount !== 1 ? 's' : ''}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
