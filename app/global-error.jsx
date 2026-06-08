'use client';

// Catches errors in the root layout itself. Must render its own <html>/<body>.
export default function GlobalError({ error, reset }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', margin: 0 }}>
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f9fafb', padding: 16 }}>
          <div style={{ maxWidth: 420, textAlign: 'center', background: '#fff', borderRadius: 16, padding: 32, boxShadow: '0 10px 25px rgba(0,0,0,0.08)' }}>
            <h1 style={{ fontSize: 20, fontWeight: 600, color: '#1f2937', marginBottom: 8 }}>Application error</h1>
            <p style={{ color: '#6b7280', fontSize: 14, marginBottom: 24 }}>
              A critical error occurred. Please reload the page.
            </p>
            <button
              onClick={() => reset()}
              style={{ padding: '10px 20px', borderRadius: 8, background: '#1e3a8a', color: '#fff', border: 'none', fontSize: 14, fontWeight: 500, cursor: 'pointer' }}
            >
              Reload
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
