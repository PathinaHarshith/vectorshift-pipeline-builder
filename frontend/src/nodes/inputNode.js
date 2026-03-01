import { useState } from 'react';
import { BaseNode, NodeField } from './BaseNode';

export const InputNode = ({ id, data }) => {
  const [name, setName] = useState(
    data?.inputName || id.replace('customInput-', 'input_')
  );
  const [inputType, setInputType] = useState(data?.inputType || 'Text');

  return (
    <BaseNode
      id={id}
      title="Input"
      icon="⬇"
      colorClass="node-input"
      outputs={[{ id: 'value', label: 'value' }]}
    >
      <NodeField label="Name">
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
      </NodeField>
      <NodeField label="Type">
        <select value={inputType} onChange={(e) => setInputType(e.target.value)}>
          <option value="Text">Text</option>
          <option value="File">File</option>
          <option value="Number">Number</option>
          <option value="Boolean">Boolean</option>
        </select>
      </NodeField>
    </BaseNode>
  );
};
