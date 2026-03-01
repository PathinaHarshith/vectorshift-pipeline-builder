import { useEffect } from 'react';

/**
 * Generic modal with overlay. Closes on Escape or overlay click.
 */
export const Modal = ({ onClose, children, maxWidth = 460 }) => {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-box"
        style={{ maxWidth }}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
};

/**
 * Pipeline result modal — shows num_nodes, num_edges, is_dag.
 */
export const PipelineResultModal = ({ result, onClose }) => {
  const dagColor = result.is_dag ? 'var(--green)' : 'var(--red)';

  return (
    <Modal onClose={onClose}>
      <div className="modal-title">
        ✦ Pipeline Analysis
        <span style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--text-muted)' }}>
          Press ESC to close
        </span>
      </div>

      <div className="modal-stats">
        <div className="modal-stat">
          <div className="modal-stat-value" style={{ color: 'var(--accent2)' }}>
            {result.num_nodes}
          </div>
          <div className="modal-stat-label">Nodes</div>
        </div>
        <div className="modal-stat">
          <div className="modal-stat-value" style={{ color: 'var(--accent)' }}>
            {result.num_edges}
          </div>
          <div className="modal-stat-label">Edges</div>
        </div>
        <div className="modal-stat">
          <div className="modal-stat-value" style={{ color: dagColor }}>
            {result.is_dag ? '✓' : '✗'}
          </div>
          <div className="modal-stat-label">Is DAG</div>
        </div>
      </div>

      <div
        style={{
          background: result.is_dag ? 'var(--green-dim)' : 'var(--red-dim)',
          border: `1px solid ${dagColor}`,
          borderRadius: 8,
          padding: '10px 14px',
          marginBottom: 16,
          fontSize: 12,
          color: dagColor,
          fontFamily: 'IBM Plex Mono, monospace',
          lineHeight: 1.6,
        }}
      >
        {result.is_dag
          ? '✓  Valid Directed Acyclic Graph — no cycles detected. Pipeline can be executed safely.'
          : '✗  Cycle detected — not a valid DAG. Remove circular connections before running.'}
      </div>

      <button className="modal-close" onClick={onClose}>
        ✕  Close
      </button>
    </Modal>
  );
};

/**
 * Confirm dialog modal.
 */
export const ConfirmModal = ({ title, message, onConfirm, onCancel }) => (
  <Modal onClose={onCancel} maxWidth={380}>
    <div className="modal-title">{title}</div>
    <p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 20, lineHeight: 1.6 }}>
      {message}
    </p>
    <div style={{ display: 'flex', gap: 10 }}>
      <button
        className="modal-close"
        onClick={onConfirm}
        style={{ flex: 1, background: 'var(--red-dim)', borderColor: 'var(--red)', color: 'var(--red)' }}
      >
        Confirm
      </button>
      <button className="modal-close" onClick={onCancel} style={{ flex: 1 }}>
        Cancel
      </button>
    </div>
  </Modal>
);
