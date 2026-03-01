import { useState } from 'react';
import { BaseNode, NodeField, NodeInfo } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  const [model, setModel] = useState(data?.model || 'gpt-4o');
  const [temperature, setTemperature] = useState(data?.temperature ?? 0.7);

  return (
    <BaseNode
      id={id}
      title="LLM"
      icon="✦"
      badge={model}
      colorClass="node-llm"
      inputs={[
        { id: 'system', label: 'system' },
        { id: 'prompt', label: 'prompt' },
      ]}
      outputs={[{ id: 'response', label: 'response' }]}
    >
      <NodeField label="Model">
        <select value={model} onChange={(e) => setModel(e.target.value)}>
          <option value="gpt-4o">GPT-4o</option>
          <option value="gpt-4-turbo">GPT-4 Turbo</option>
          <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
          <option value="claude-3-5-sonnet">Claude 3.5 Sonnet</option>
          <option value="claude-3-opus">Claude 3 Opus</option>
          <option value="gemini-1.5-pro">Gemini 1.5 Pro</option>
        </select>
      </NodeField>
      <NodeField label={`Temperature: ${temperature}`}>
        <input
          type="range"
          min="0" max="2" step="0.1"
          value={temperature}
          onChange={(e) => setTemperature(parseFloat(e.target.value))}
          style={{ width: '100%', accentColor: 'var(--accent)' }}
        />
      </NodeField>
      <NodeInfo>Accepts a system prompt and user prompt, returns a response.</NodeInfo>
    </BaseNode>
  );
};
