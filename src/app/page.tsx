'use client';

import { useEffect, useRef, useCallback } from 'react';
import { usePOStore } from '@/store/poStore';
import { POSidebar } from '@/components/POSidebar';
import { PODetail } from '@/components/PODetail';
import { EmptyState } from '@/components/EmptyState';
import { PurchaseOrder } from '@/types/po';

export default function Home() {
  const { purchaseOrders, selectedPO, addPurchaseOrder, selectPurchaseOrder, clearPurchaseOrders, hasId } = usePOStore();
  const lastPollRef = useRef<string[]>([]);

  const pollForPOs = useCallback(async () => {
    try {
      const response = await fetch('/api/po');
      const result = await response.json();
      
      if (result.success && result.data) {
        // Process new POs that we haven't seen yet
        result.data.forEach((item: { id: string; data: PurchaseOrder; received_at: string }) => {
          if (!hasId(item.id)) {
            const po: PurchaseOrder = {
              ...item.data,
              id: item.id,
              received_at: item.received_at,
            };
            addPurchaseOrder(po, item.id);
          }
        });
      }
    } catch (error) {
      console.error('Error polling for POs:', error);
    }
  }, [addPurchaseOrder, hasId]);

  useEffect(() => {
    // Poll every 2 seconds
    const interval = setInterval(pollForPOs, 2000);
    pollForPOs(); // Initial poll
    
    return () => clearInterval(interval);
  }, [pollForPOs]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-[var(--border-color)] bg-[var(--bg-secondary)]/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--accent-cyan)] to-[var(--accent-blue)] flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold gradient-text">PO Viewer</h1>
                <p className="text-xs text-[var(--text-muted)]">Purchase Order Management</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="status-dot status-active"></span>
                <span className="text-sm text-[var(--text-secondary)]">Listening on /api/po</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col lg:flex-row max-w-[1800px] mx-auto w-full">
        {/* Sidebar */}
        <aside className="border-r border-[var(--border-color)] bg-[var(--bg-secondary)]/30">
          <POSidebar
            purchaseOrders={purchaseOrders}
            selectedPO={selectedPO}
            onSelectPO={selectPurchaseOrder}
            onClear={clearPurchaseOrders}
          />
        </aside>

        {/* Detail View */}
        <section className="flex-1 p-6 overflow-y-auto">
          {selectedPO ? (
            <PODetail po={selectedPO} />
          ) : (
            <EmptyState />
          )}
        </section>
      </main>
    </div>
  );
}
