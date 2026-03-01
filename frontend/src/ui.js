import { useState, useRef, useCallback, useEffect } from 'react';
import ReactFlow, { Controls, Background, MiniMap, useReactFlow } from 'reactflow';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import { FilterNode, TransformNode, ConditionNode, MergeNode, DelayNode } from './nodes/extraNodes';
import { EmptyState } from './components/EmptyState';
import { GRID_SIZE, NODE_TYPES } from './utils/constants';

import 'reactflow/dist/style.css';

const proOptions = { hideAttribution: true };

const nodeTypes = {
  [NODE_TYPES.INPUT]:     InputNode,
  [NODE_TYPES.OUTPUT]:    OutputNode,
  [NODE_TYPES.LLM]:       LLMNode,
  [NODE_TYPES.TEXT]:      TextNode,
  [NODE_TYPES.FILTER]:    FilterNode,
  [NODE_TYPES.TRANSFORM]: TransformNode,
  [NODE_TYPES.CONDITION]: ConditionNode,
  [NODE_TYPES.MERGE]:     MergeNode,
  [NODE_TYPES.DELAY]:     DelayNode,
};

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
  clearCanvas: state.clearCanvas,
});

// Inner component — needs to be inside ReactFlowProvider to use useReactFlow
const FlowCanvas = () => {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const {
    nodes, edges, getNodeID, addNode,
    onNodesChange, onEdgesChange, onConnect, clearCanvas,
  } = useStore(selector, shallow);

  // ── Keyboard shortcuts ──────────────────────────────────────────────────
  useEffect(() => {
    const onKeyDown = (e) => {
      // Ctrl+Shift+X → clear canvas
      if (e.ctrlKey && e.shiftKey && e.key === 'X') {
        e.preventDefault();
        if (nodes.length > 0) clearCanvas();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [nodes.length, clearCanvas]);

  // ── Drop handler ────────────────────────────────────────────────────────
  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      if (!reactFlowInstance) return;

      const rawData = event.dataTransfer.getData('application/reactflow');
      if (!rawData) return;

      const { nodeType: type } = JSON.parse(rawData);
      if (!type) return;

      const bounds = reactFlowWrapper.current.getBoundingClientRect();
      const position = reactFlowInstance.project({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      });

      const nodeID = getNodeID(type);
      addNode({ id: nodeID, type, position, data: { id: nodeID, nodeType: type } });
    },
    [reactFlowInstance, getNodeID, addNode]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  return (
    <div ref={reactFlowWrapper} className="canvas-wrapper">
      {/* Empty state — shown when no nodes exist */}
      {nodes.length === 0 && <EmptyState />}

      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onInit={setReactFlowInstance}
        nodeTypes={nodeTypes}
        proOptions={proOptions}
        snapGrid={[GRID_SIZE, GRID_SIZE]}
        snapToGrid
        connectionLineType="smoothstep"
        deleteKeyCode="Delete"
        fitView
      >
        <Background color="#1e2535" gap={GRID_SIZE} size={1} />
        <Controls showInteractive={false} />
        <MiniMap
          nodeColor={(n) => {
            const colors = {
              customInput: '#3b8bff', customOutput: '#00e5a0',
              llm: '#f0a500', text: '#a855f7', filter: '#ff4560',
              transform: '#7eb8ff', condition: '#f0c800',
              merge: '#00c882', delay: '#c084fc',
            };
            return colors[n.type] || '#2a3348';
          }}
          maskColor="rgba(0,0,0,0.55)"
          style={{ borderRadius: 8 }}
        />
      </ReactFlow>
    </div>
  );
};

export const PipelineUI = () => <FlowCanvas />;
