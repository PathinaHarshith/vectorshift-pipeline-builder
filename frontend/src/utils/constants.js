// ── Node Type Constants ──────────────────────────────────────────────────────
export const NODE_TYPES = {
  INPUT: 'customInput',
  OUTPUT: 'customOutput',
  LLM: 'llm',
  TEXT: 'text',
  FILTER: 'filter',
  TRANSFORM: 'transform',
  CONDITION: 'condition',
  MERGE: 'merge',
  DELAY: 'delay',
};

// ── Node Display Config ──────────────────────────────────────────────────────
export const NODE_CONFIG = {
  [NODE_TYPES.INPUT]: {
    label: 'Input',
    icon: '⬇',
    colorClass: 'node-input',
    description: 'Pipeline data entry point',
  },
  [NODE_TYPES.OUTPUT]: {
    label: 'Output',
    icon: '⬆',
    colorClass: 'node-output',
    description: 'Pipeline data exit point',
  },
  [NODE_TYPES.LLM]: {
    label: 'LLM',
    icon: '✦',
    colorClass: 'node-llm',
    description: 'Large language model inference',
  },
  [NODE_TYPES.TEXT]: {
    label: 'Text',
    icon: '¶',
    colorClass: 'node-text',
    description: 'Static or templated text',
  },
  [NODE_TYPES.FILTER]: {
    label: 'Filter',
    icon: '⊿',
    colorClass: 'node-filter',
    description: 'Filter data by condition',
  },
  [NODE_TYPES.TRANSFORM]: {
    label: 'Transform',
    icon: '⇄',
    colorClass: 'node-transform',
    description: 'Transform data format',
  },
  [NODE_TYPES.CONDITION]: {
    label: 'Condition',
    icon: '◇',
    colorClass: 'node-condition',
    description: 'Branch based on expression',
  },
  [NODE_TYPES.MERGE]: {
    label: 'Merge',
    icon: '⊕',
    colorClass: 'node-merge',
    description: 'Combine multiple inputs',
  },
  [NODE_TYPES.DELAY]: {
    label: 'Delay',
    icon: '⏱',
    colorClass: 'node-delay',
    description: 'Delay data flow',
  },
};

// ── Grid & Layout ────────────────────────────────────────────────────────────
export const GRID_SIZE = 20;

// ── Edge Style ───────────────────────────────────────────────────────────────
export const DEFAULT_EDGE_OPTIONS = {
  type: 'smoothstep',
  animated: true,
};

// ── API ──────────────────────────────────────────────────────────────────────
export const API_BASE_URL = 'http://localhost:8000';
export const PARSE_ENDPOINT = `${API_BASE_URL}/pipelines/parse`;

// ── Variable Regex ───────────────────────────────────────────────────────────
// Matches valid JS identifiers inside {{ }}
export const VARIABLE_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
