import { useState, useEffect, useRef, useCallback } from 'react';
import { Handle, Position } from 'reactflow';
import { NodeField } from './BaseNode';
import { extractVariables } from '../utils/graphUtils';

// Min/max dimensions for the text node
const MIN_WIDTH = 220;
const MAX_WIDTH = 480;
const CHAR_WIDTH_PX = 7.5;
const PADDING_PX = 48;

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [width, setWidth] = useState(MIN_WIDTH);
  const textareaRef = useRef(null);

  // Extract unique variable names — memoized to avoid handle flicker
  const variables = extractVariables(currText);

  // Auto-resize textarea height and node width on text change
  const resize = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;

    // Height
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;

    // Width — based on longest line character count
    const longestLine = currText.split('\n').reduce(
      (max, line) => Math.max(max, line.length),
      0
    );
    const computed = longestLine * CHAR_WIDTH_PX + PADDING_PX;
    setWidth(Math.max(MIN_WIDTH, Math.min(MAX_WIDTH, computed)));
  }, [currText]);

  useEffect(() => { resize(); }, [resize]);

  const handleChange = (e) => {
    setCurrText(e.target.value);
  };

  // Compute vertical handle positions for variables
  const getVarTop = (i) =>
    variables.length === 1 ? 50 : 20 + (60 / (variables.length - 1)) * i;

  return (
    <div className="node-wrapper node-text" style={{ width }}>
      {/* ── Dynamic variable input handles ─────────────────── */}
      {variables.map((varName, i) => {
        const top = getVarTop(i);
        return (
          <div key={varName}>
            <Handle
              type="target"
              position={Position.Left}
              id={`${id}-${varName}`}
              style={{ top: `${top}%` }}
            />
            <span
              className="handle-label"
              style={{ position: 'absolute', left: 12, top: `calc(${top}% - 8px)` }}
            >
              {varName}
            </span>
          </div>
        );
      })}

      {/* ── Output handle ──────────────────────────────────── */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{ top: '50%' }}
      />

      {/* ── Header ─────────────────────────────────────────── */}
      <div className="node-header">
        <div className="node-icon-wrap">¶</div>
        <span className="node-title">Text</span>
        {variables.length > 0 && (
          <span className="node-badge">
            {variables.length} var{variables.length !== 1 ? 's' : ''}
          </span>
        )}
      </div>

      {/* ── Body ───────────────────────────────────────────── */}
      <div className="node-body">
        <NodeField label="Content">
          <textarea
            ref={textareaRef}
            value={currText}
            onChange={handleChange}
            rows={1}
            placeholder="Enter text… use {{varName}} for variables"
            style={{ minHeight: 60, lineHeight: 1.6, resize: 'none' }}
          />
        </NodeField>

        {/* Variable chips */}
        {variables.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {variables.map((v) => (
              <span key={v} className="var-chip">{v}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
