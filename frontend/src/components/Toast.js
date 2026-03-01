import { useState, useCallback, useEffect, useRef } from 'react';

let _addToast = null;

/**
 * Global toast trigger — call toast.success/error/info from anywhere.
 */
export const toast = {
  success: (msg) => _addToast?.({ type: 'success', msg }),
  error:   (msg) => _addToast?.({ type: 'error',   msg }),
  info:    (msg) => _addToast?.({ type: 'info',     msg }),
  warn:    (msg) => _addToast?.({ type: 'warn',     msg }),
};

const COLORS = {
  success: { bg: 'var(--green-dim)', border: 'var(--green)',  icon: '✓' },
  error:   { bg: 'var(--red-dim)',   border: 'var(--red)',    icon: '✗' },
  info:    { bg: 'var(--accent2-dim)', border: 'var(--accent2)', icon: 'ℹ' },
  warn:    { bg: 'var(--accent-dim)', border: 'var(--accent)', icon: '⚠' },
};

let nextId = 0;

export const ToastContainer = () => {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback(({ type, msg }) => {
    const id = ++nextId;
    setToasts((prev) => [...prev, { id, type, msg }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  useEffect(() => {
    _addToast = addToast;
    return () => { _addToast = null; };
  }, [addToast]);

  if (!toasts.length) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: 70,
      right: 20,
      zIndex: 10000,
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      pointerEvents: 'none',
    }}>
      {toasts.map((t) => {
        const c = COLORS[t.type];
        return (
          <div
            key={t.id}
            style={{
              background: c.bg,
              border: `1px solid ${c.border}`,
              borderRadius: 8,
              padding: '10px 14px',
              fontFamily: 'IBM Plex Mono, monospace',
              fontSize: 12,
              color: c.border,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
              animation: 'slideInToast 0.2s ease',
              minWidth: 220,
              maxWidth: 340,
            }}
          >
            <span style={{ fontSize: 14 }}>{c.icon}</span>
            <span style={{ color: 'var(--text)', flex: 1 }}>{t.msg}</span>
          </div>
        );
      })}
    </div>
  );
};
