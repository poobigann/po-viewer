'use client';

import { PurchaseOrder } from '@/types/po';
import { formatCurrency, formatDate, formatQuantity, formatUnitPrice, getRelativeTime } from '@/lib/utils';

interface PODetailProps {
  po: PurchaseOrder;
}

export function PODetail({ po }: PODetailProps) {
  const allLineItems = po.tables.flat();

  return (
    <div className="space-y-6 opacity-0 animate-fade-in-up">
      {/* Header */}
      <div className="glass-card p-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="status-dot status-active"></span>
              <span className="text-sm text-[var(--text-secondary)]">Active Order</span>
            </div>
            <h1 className="text-3xl font-bold gradient-text mono">
              PO #{po.order_number}
            </h1>
          </div>
          <div className="text-right">
            <p className="info-label">Total Amount</p>
            <p className="text-3xl font-bold text-[var(--accent-emerald)]">
              {formatCurrency(po.total_amount, po.currency)}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-[var(--border-color)]">
          <div>
            <p className="info-label">Created</p>
            <p className="info-value">{formatDate(po.creation_date)}</p>
          </div>
          <div>
            <p className="info-label">Currency</p>
            <p className="info-value">{po.currency}</p>
          </div>
          <div>
            <p className="info-label">Payment Terms</p>
            <p className="info-value">Net {po.net_d} Days</p>
          </div>
          <div>
            <p className="info-label">Received</p>
            <p className="info-value">{po.received_at ? getRelativeTime(po.received_at) : 'N/A'}</p>
          </div>
        </div>
      </div>

      {/* Parties */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Supplier */}
        <div className="glass-card p-6 opacity-0 animate-fade-in-up stagger-1">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--accent-blue)] to-[var(--accent-cyan)] flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h2 className="text-lg font-semibold">Supplier</h2>
          </div>
          <div className="space-y-3">
            <div>
              <p className="info-label">Name</p>
              <p className="info-value font-medium">{po.supplier_name}</p>
            </div>
            <div>
              <p className="info-label">Address</p>
              <p className="info-value text-sm">{po.supplier_address}</p>
            </div>
          </div>
        </div>

        {/* Ship To */}
        <div className="glass-card p-6 opacity-0 animate-fade-in-up stagger-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--accent-emerald)] to-[var(--accent-cyan)] flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h2 className="text-lg font-semibold">Ship To</h2>
          </div>
          <div className="space-y-3">
            <div>
              <p className="info-label">Name</p>
              <p className="info-value font-medium">{po.ship_to_name}</p>
            </div>
            <div>
              <p className="info-label">Address</p>
              <p className="info-value text-sm">{po.ship_to_address}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bill To */}
      <div className="glass-card p-6 opacity-0 animate-fade-in-up stagger-3">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--accent-amber)] to-[var(--accent-rose)] flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h2 className="text-lg font-semibold">Billing Information</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <p className="info-label">Bill To</p>
            <p className="info-value font-medium">{po.bill_to_name}</p>
          </div>
          <div>
            <p className="info-label">Instructions</p>
            <p className="info-value text-sm leading-relaxed">{po.bill_to_instructions}</p>
          </div>
        </div>
      </div>

      {/* Line Items */}
      <div className="glass-card p-6 opacity-0 animate-fade-in-up stagger-4">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--accent-cyan)] to-[var(--accent-blue)] flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h2 className="text-lg font-semibold">Line Items</h2>
          </div>
          <span className="badge badge-blue">
            {allLineItems.length} item{allLineItems.length !== 1 ? 's' : ''}
          </span>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[var(--border-color)]">
          <table className="po-table">
            <thead>
              <tr>
                <th>Line</th>
                <th>Part Number</th>
                <th>Delivery Date</th>
                <th className="text-right">Qty</th>
                <th>UoM</th>
                <th className="text-right">Unit Price</th>
                <th className="text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {allLineItems.map((item, idx) => (
                <tr key={idx}>
                  <td className="mono text-[var(--text-muted)]">{item.line_no}</td>
                  <td className="mono font-medium text-[var(--accent-cyan)]">{item.part_number}</td>
                  <td>{formatDate(item.delivery_date)}</td>
                  <td className="text-right mono">{formatQuantity(item.quantity)}</td>
                  <td className="text-[var(--text-secondary)]">{item.unit_of_measure}</td>
                  <td className="text-right mono">{formatUnitPrice(item.unit_price, po.currency)}</td>
                  <td className="text-right mono font-medium text-[var(--accent-emerald)]">
                    {formatCurrency(item.amount, po.currency)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-[var(--bg-secondary)]">
                <td colSpan={6} className="text-right font-semibold text-[var(--text-secondary)] border-t border-[var(--border-accent)]">
                  Total
                </td>
                <td className="text-right mono font-bold text-lg text-[var(--accent-emerald)] border-t border-[var(--border-accent)]">
                  {formatCurrency(po.total_amount, po.currency)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
