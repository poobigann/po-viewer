'use client';

import { PurchaseOrder } from '@/types/po';
import { POCard } from './POCard';
import { EmptyState } from './EmptyState';

interface POSidebarProps {
  purchaseOrders: PurchaseOrder[];
  selectedPO: PurchaseOrder | null;
  onSelectPO: (po: PurchaseOrder) => void;
  onClear: () => void;
}

export function POSidebar({ purchaseOrders, selectedPO, onSelectPO, onClear }: POSidebarProps) {
  return (
    <div className="w-full lg:w-96 flex-shrink-0 flex flex-col h-full">
      <div className="p-4 border-b border-[var(--border-color)]">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Purchase Orders</h2>
            <p className="text-sm text-[var(--text-muted)]">
              {purchaseOrders.length} received
            </p>
          </div>
          {purchaseOrders.length > 0 && (
            <button
              onClick={onClear}
              className="text-xs text-[var(--text-muted)] hover:text-[var(--accent-rose)] transition-colors"
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {purchaseOrders.length === 0 ? (
          <div className="text-center py-8 text-[var(--text-muted)]">
            <p className="text-sm">Waiting for POs...</p>
          </div>
        ) : (
          purchaseOrders.map((po, index) => (
            <POCard
              key={po.id || index}
              po={po}
              isSelected={selectedPO?.id === po.id}
              onClick={() => onSelectPO(po)}
              index={index}
            />
          ))
        )}
      </div>
    </div>
  );
}
