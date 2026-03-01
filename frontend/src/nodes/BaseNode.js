import { Handle, Position } from 'reactflow';
import { useMemo } from 'react';

/**
 * BaseNode — unified abstraction for all pipeline nodes.
 *
 * Props:
 *   id          — ReactFlow node id
 *   title       — display title
 *   icon        — emoji/string icon
 *   badge       — optional small badge (e.g. model name)
 *   colorClass  — CSS class e.g. 'node-input', 'node-llm'
 *   inputs      — [{ id, label, style? }]  left-side handles
 *   outputs     — [{ id, label, style? }]  right-side handles
 *   children    — node body content (fields)
 *   style       — optional extra wrapper style
 */
export const BaseNode = ({
  id,
  title,
  icon,
  badge,
  colorClass = '',
  inputs = [],
  outputs = [],
  children,
  style = {},
}) => {
  // Compute vertical percentages so handles are evenly spaced
  const inputPositions = useMemo(
    () => calcHandlePositions(inputs.length),
    [inputs.length]
  );
  const outputPositions = useMemo(
    () => calcHandlePositions(outputs.length),
    [outputs.length]
  );

  return (
    <div className={`node-wrapper ${colorClass}`} style={style}>
      {/* ── Input (target) handles ─────────────────────────── */}
      {inputs.map((input, i) => (
        <div key={input.id}>
          <Handle
            type="target"
            position={Position.Left}
            id={`${id}-${input.id}`}
            style={{ top: `${inputPositions[i]}%`, ...(input.style || {}) }}
          />
          {input.label && (
            <span
              className="handle-label"
              style={{
                position: 'absolute',
                left: 12,
                top: `calc(${inputPositions[i]}% - 8px)`,
              }}
            >
              {input.label}
            </span>
          )}
        </div>
      ))}

      {/* ── Output (source) handles ────────────────────────── */}
      {outputs.map((output, i) => (
        <div key={output.id}>
          <Handle
            type="source"
            position={Position.Right}
            id={`${id}-${output.id}`}
            style={{ top: `${outputPositions[i]}%`, ...(output.style || {}) }}
          />
          {output.label && (
            <span
              className="handle-label"
              style={{
                position: 'absolute',
                right: 12,
                top: `calc(${outputPositions[i]}% - 8px)`,
                textAlign: 'right',
              }}
            >
              {output.label}
            </span>
          )}
        </div>
      ))}

      {/* ── Header ────────────────────────────────────────── */}
      <div className="node-header">
        <div className="node-icon-wrap">{icon}</div>
        <span className="node-title">{title}</span>
        {badge && <span className="node-badge">{badge}</span>}
      </div>

      {/* ── Body ──────────────────────────────────────────── */}
      <div className="node-body">{children}</div>
    </div>
  );
};

/**
 * Spread n handles evenly between 20% and 80% of node height.
 */
const calcHandlePositions = (count) => {
  if (count === 0) return [];
  if (count === 1) return [50];
  return Array.from({ length: count }, (_, i) => 20 + (60 / (count - 1)) * i);
};

// ── Field helpers ──────────────────────────────────────────────────────────

/** Labelled field wrapper */
export const NodeField = ({ label, children }) => (
  <div className="node-field">
    {label && <label>{label}</label>}
    {children}
  </div>
);

/** Muted info text */
export const NodeInfo = ({ children }) => (
  <div className="node-info">{children}</div>
);
