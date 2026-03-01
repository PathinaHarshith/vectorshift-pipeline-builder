import { VARIABLE_REGEX } from './constants';

/**
 * Generate a unique node ID for a given type.
 * @param {string} type - node type string
 * @param {object} existingIDs - map of type -> count
 * @returns {{ id: string, updatedIDs: object }}
 */
export const generateNodeID = (type, existingIDs = {}) => {
  const updatedIDs = { ...existingIDs };
  if (updatedIDs[type] === undefined) updatedIDs[type] = 0;
  updatedIDs[type] += 1;
  return { id: `${type}-${updatedIDs[type]}`, updatedIDs };
};

/**
 * Extract unique valid JS variable names from {{varName}} patterns.
 * @param {string} text
 * @returns {string[]}
 */
export const extractVariables = (text) => {
  const vars = [];
  const seen = new Set();
  const regex = new RegExp(VARIABLE_REGEX.source, 'g');
  let match;
  while ((match = regex.exec(text)) !== null) {
    if (!seen.has(match[1])) {
      seen.add(match[1]);
      vars.push(match[1]);
    }
  }
  return vars;
};

/**
 * Validate that a string is a valid JavaScript variable name.
 * @param {string} name
 * @returns {boolean}
 */
export const isValidVarName = (name) =>
  /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(name);

/**
 * Build adjacency list and in-degree map from edges.
 * @param {string[]} nodeIds
 * @param {Array} edges
 * @returns {{ adj: object, inDegree: object }}
 */
export const buildAdjacencyList = (nodeIds, edges) => {
  const adj = {};
  const inDegree = {};
  nodeIds.forEach((id) => {
    adj[id] = [];
    inDegree[id] = 0;
  });
  edges.forEach(({ source, target }) => {
    if (adj[source] !== undefined && inDegree[target] !== undefined) {
      adj[source].push(target);
      inDegree[target] += 1;
    }
  });
  return { adj, inDegree };
};

/**
 * Check if the given nodes and edges form a Directed Acyclic Graph (DAG).
 * Uses Kahn's topological sort algorithm.
 * @param {Array} nodes
 * @param {Array} edges
 * @returns {boolean}
 */
export const isDAG = (nodes, edges) => {
  if (!nodes || nodes.length === 0) return true;

  const nodeIds = nodes.map((n) => n.id);
  const { adj, inDegree } = buildAdjacencyList(nodeIds, edges);

  // Start with all zero in-degree nodes
  const queue = nodeIds.filter((id) => inDegree[id] === 0);
  let visited = 0;

  while (queue.length > 0) {
    const node = queue.shift();
    visited += 1;
    for (const neighbor of adj[node]) {
      inDegree[neighbor] -= 1;
      if (inDegree[neighbor] === 0) queue.push(neighbor);
    }
  }

  return visited === nodeIds.length;
};

/**
 * Get pipeline summary stats.
 * @param {Array} nodes
 * @param {Array} edges
 * @returns {{ numNodes: number, numEdges: number, isDag: boolean, nodeTypes: object }}
 */
export const getPipelineSummary = (nodes, edges) => {
  const nodeTypes = nodes.reduce((acc, n) => {
    acc[n.type] = (acc[n.type] || 0) + 1;
    return acc;
  }, {});
  return {
    numNodes: nodes.length,
    numEdges: edges.length,
    isDag: isDAG(nodes, edges),
    nodeTypes,
  };
};
