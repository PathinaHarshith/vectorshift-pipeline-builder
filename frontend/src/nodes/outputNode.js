import { useState } from 'react';
import { BaseNode, NodeField } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const [name, setName] = useState(
    data?.outputName || id.replace('customOutput-', 'output_')
  );
  const [outputType, setOutputType] = useState(data?.outputType || 'Text');

  return (
    <BaseNode
      id={id}
      title="Output"
      icon="⬆"
      colorClass="node-output"
      inputs={[{ id: 'value', label: 'value' }]}
    >
      <NodeField label="Name">
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
      </NodeField>
      <NodeField label="Type">
        <select value={outputType} onChange={(e) => setOutputType(e.target.value)}>
          <option value="Text">Text</option>
          <option value="Image">Image</option>
          <option value="File">File</option>
          <option value="JSON">JSON</option>
        </select>
      </NodeField>
    </BaseNode>
  );
};
