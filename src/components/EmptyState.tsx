'use client';

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center p-8">
      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[var(--accent-blue)]/20 to-[var(--accent-cyan)]/20 flex items-center justify-center mb-6 animate-pulse-glow">
        <svg className="w-12 h-12 text-[var(--accent-cyan)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      </div>
      <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
        No Purchase Orders Yet
      </h3>
      <p className="text-[var(--text-secondary)] max-w-md mb-6">
        Send a POST request to <code className="mono text-[var(--accent-cyan)] bg-[var(--bg-card)] px-2 py-1 rounded">/api/po</code> with your PO JSON data
      </p>
      <div className="glass-card p-4 text-left w-full max-w-lg">
        <p className="info-label mb-2">Example cURL</p>
        <pre className="mono text-xs text-[var(--text-secondary)] overflow-x-auto whitespace-pre-wrap">
{`curl -X POST <your-ngrok-url>/api/po \\
  -H "Content-Type: application/json" \\
  -d '{"order_number": "123", ...}'`}
        </pre>
      </div>
    </div>
  );
}
