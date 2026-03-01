import { useState } from 'react';
import { BaseNode, NodeField, NodeInfo } from './BaseNode';

// ── 1. Filter Node ───────────────────────────────────────────────────────────
export const FilterNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || '');
  const [mode, setMode] = useState(data?.mode || 'include');

  return (
    <BaseNode
      id={id}
      title="Filter"
      icon="⊿"
      colorClass="node-filter"
      inputs={[{ id: 'data', label: 'data' }]}
      outputs={[
        { id: 'pass', label: 'pass' },
        { id: 'fail', label: 'fail' },
      ]}
    >
      <NodeField label="Condition">
        <input
          type="text"
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          placeholder="e.g. value > 0"
        />
      </NodeField>
      <NodeField label="Mode">
        <select value={mode} onChange={(e) => setMode(e.target.value)}>
          <option value="include">Include matching</option>
          <option value="exclude">Exclude matching</option>
        </select>
      </NodeField>
    </BaseNode>
  );
};

// ── 2. Transform Node ────────────────────────────────────────────────────────
export const TransformNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data?.operation || 'uppercase');

  return (
    <BaseNode
      id={id}
      title="Transform"
      icon="⇄"
      colorClass="node-transform"
      inputs={[{ id: 'input', label: 'input' }]}
      outputs={[{ id: 'output', label: 'output' }]}
    >
      <NodeField label="Operation">
        <select value={operation} onChange={(e) => setOperation(e.target.value)}>
          <option value="uppercase">Uppercase</option>
          <option value="lowercase">Lowercase</option>
          <option value="trim">Trim whitespace</option>
          <option value="json_parse">JSON Parse</option>
          <option value="json_stringify">JSON Stringify</option>
          <option value="base64_encode">Base64 Encode</option>
          <option value="base64_decode">Base64 Decode</option>
        </select>
      </NodeField>
      <NodeInfo>Applies a transformation to the input data.</NodeInfo>
    </BaseNode>
  );
};

// ── 3. Condition Node ────────────────────────────────────────────────────────
export const ConditionNode = ({ id, data }) => {
  const [expr, setExpr] = useState(data?.expr || '');

  return (
    <BaseNode
      id={id}
      title="Condition"
      icon="◇"
      colorClass="node-condition"
      inputs={[{ id: 'value', label: 'value' }]}
      outputs={[
        { id: 'true', label: 'true' },
        { id: 'false', label: 'false' },
      ]}
    >
      <NodeField label="Expression">
        <input
          type="text"
          value={expr}
          onChange={(e) => setExpr(e.target.value)}
          placeholder="e.g. x !== null"
        />
      </NodeField>
      <NodeInfo>Routes to true/false output based on expression result.</NodeInfo>
    </BaseNode>
  );
};

// ── 4. Merge Node ────────────────────────────────────────────────────────────
export const MergeNode = ({ id, data }) => {
  const [strategy, setStrategy] = useState(data?.strategy || 'concat');

  return (
    <BaseNode
      id={id}
      title="Merge"
      icon="⊕"
      colorClass="node-merge"
      inputs={[
        { id: 'a', label: 'A' },
        { id: 'b', label: 'B' },
      ]}
      outputs={[{ id: 'result', label: 'result' }]}
    >
      <NodeField label="Strategy">
        <select value={strategy} onChange={(e) => setStrategy(e.target.value)}>
          <option value="concat">Concatenate</option>
          <option value="zip">Zip (pair items)</option>
          <option value="merge_obj">Merge objects</option>
          <option value="first">First non-null</option>
        </select>
      </NodeField>
    </BaseNode>
  );
};

// ── 5. Delay Node ────────────────────────────────────────────────────────────
export const DelayNode = ({ id, data }) => {
  const [duration, setDuration] = useState(data?.duration || 1000);
  const [unit, setUnit] = useState(data?.unit || 'ms');

  return (
    <BaseNode
      id={id}
      title="Delay"
      icon="⏱"
      colorClass="node-delay"
      inputs={[{ id: 'input', label: 'input' }]}
      outputs={[{ id: 'output', label: 'output' }]}
    >
      <NodeField label="Duration">
        <div style={{ display: 'flex', gap: 6 }}>
          <input
            type="number"
            value={duration}
            min={0}
            onChange={(e) => setDuration(e.target.value)}
            style={{ flex: 1 }}
          />
          <select value={unit} onChange={(e) => setUnit(e.target.value)} style={{ width: 60 }}>
            <option value="ms">ms</option>
            <option value="s">s</option>
            <option value="m">m</option>
          </select>
        </div>
      </NodeField>
      <NodeInfo>Delays data flow by the specified duration.</NodeInfo>
    </BaseNode>
  );
};
