export const DraggableNode = ({ type, label, icon }) => {
  const onDragStart = (event) => {
    event.dataTransfer.setData(
      'application/reactflow',
      JSON.stringify({ nodeType: type })
    );
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className="draggable-node"
      onDragStart={onDragStart}
      draggable
      title={`Drag to add ${label} node`}
    >
      {icon && <span className="node-icon">{icon}</span>}
      <span>{label}</span>
    </div>
  );
};
