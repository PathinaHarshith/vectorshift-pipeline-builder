import { create } from 'zustand';
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  MarkerType,
} from 'reactflow';
import { DEFAULT_EDGE_OPTIONS } from './utils/constants';
import { generateNodeID } from './utils/graphUtils';

export const useStore = create((set, get) => ({
  nodes: [],
  edges: [],
  nodeIDs: {},

  // ── ID Generation ───────────────────────────────────────────────────────
  getNodeID: (type) => {
    const { id, updatedIDs } = generateNodeID(type, get().nodeIDs);
    set({ nodeIDs: updatedIDs });
    return id;
  },

  // ── Node Operations ─────────────────────────────────────────────────────
  addNode: (node) => {
    set({ nodes: [...get().nodes, node] });
  },

  updateNodeField: (nodeId, fieldName, fieldValue) => {
    set({
      nodes: get().nodes.map((node) => {
        if (node.id === nodeId) {
          return { ...node, data: { ...node.data, [fieldName]: fieldValue } };
        }
        return node;
      }),
    });
  },

  // ── Canvas Operations ───────────────────────────────────────────────────
  clearCanvas: () => {
    set({ nodes: [], edges: [], nodeIDs: {} });
  },

  // ── ReactFlow Handlers ──────────────────────────────────────────────────
  onNodesChange: (changes) => {
    set({ nodes: applyNodeChanges(changes, get().nodes) });
  },

  onEdgesChange: (changes) => {
    set({ edges: applyEdgeChanges(changes, get().edges) });
  },

  onConnect: (connection) => {
    set({
      edges: addEdge(
        {
          ...connection,
          ...DEFAULT_EDGE_OPTIONS,
          markerEnd: {
            type: MarkerType.ArrowClosed,
            height: 16,
            width: 16,
          },
        },
        get().edges
      ),
    });
  },
}));
