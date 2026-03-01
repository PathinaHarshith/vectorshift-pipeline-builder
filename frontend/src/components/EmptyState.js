export const EmptyState = () => (
  <div style={{
    position: 'absolute',
    inset: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    pointerEvents: 'none',
    zIndex: 2,
    gap: 12,
  }}>
    <div style={{
      width: 64,
      height: 64,
      borderRadius: '50%',
      border: '2px dashed var(--border)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 26,
      color: 'var(--border)',
      marginBottom: 4,
    }}>
      ⬡
    </div>
    <div style={{
      fontFamily: 'IBM Plex Mono, monospace',
      fontSize: 13,
      color: 'var(--text-muted)',
      fontWeight: 500,
      letterSpacing: '0.04em',
    }}>
      Empty Pipeline
    </div>
    <div style={{
      fontFamily: 'IBM Plex Sans, sans-serif',
      fontSize: 12,
      color: 'var(--border-bright)',
      textAlign: 'center',
      lineHeight: 1.7,
      maxWidth: 260,
    }}>
      Drag nodes from the toolbar above<br />
      and connect them to build a pipeline
    </div>
    <div style={{
      marginTop: 8,
      display: 'flex',
      gap: 16,
      fontSize: 11,
      color: 'var(--border)',
      fontFamily: 'IBM Plex Mono, monospace',
    }}>
      <span>⌘Z  Undo</span>
      <span>Del  Remove</span>
      <span>⌘A  Select All</span>
    </div>
  </div>
);
