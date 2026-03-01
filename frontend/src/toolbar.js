import { useState } from 'react';
import { DraggableNode } from './draggableNode';
import { NODE_TYPES, NODE_CONFIG } from './utils/constants';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { ConfirmModal } from './components/Modal';
import { toast } from './components/Toast';

const nodeList = Object.values(NODE_TYPES).map((type) => ({
  type,
  ...NODE_CONFIG[type],
}));

export const PipelineToolbar = () => {
  const [showConfirm, setShowConfirm] = useState(false);
  const { clearCanvas, nodes } = useStore(
    (s) => ({ clearCanvas: s.clearCanvas, nodes: s.nodes }),
    shallow
  );

  const handleClear = () => {
    if (nodes.length === 0) {
      toast.info('Canvas is already empty');
      return;
    }
    setShowConfirm(true);
  };

  const confirmClear = () => {
    clearCanvas();
    setShowConfirm(false);
    toast.success('Canvas cleared');
  };

  return (
    <>
      <div className="toolbar">
        <div className="toolbar-logo">VectorShift</div>
        <span className="toolbar-label">Nodes</span>
        <div className="toolbar-nodes">
          {nodeList.map((n) => (
            <DraggableNode key={n.type} type={n.type} label={n.label} icon={n.icon} />
          ))}
        </div>

        {/* Clear canvas button */}
        <button className="toolbar-action-btn danger" onClick={handleClear} title="Clear canvas (Ctrl+Shift+X)">
          ⊗ Clear
        </button>
      </div>

      {showConfirm && (
        <ConfirmModal
          title="⚠ Clear Canvas"
          message={`This will remove all ${nodes.length} node${nodes.length !== 1 ? 's' : ''} and all connections. This action cannot be undone.`}
          onConfirm={confirmClear}
          onCancel={() => setShowConfirm(false)}
        />
      )}
    </>
  );
};
