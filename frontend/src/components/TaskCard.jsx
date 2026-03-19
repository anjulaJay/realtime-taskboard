import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";

export function TaskCard({ task }) {
  const { attributes, listners, setNodeRef, transform } = useDraggable({
    id: task._id,
  });

  const style = {
    transform: CSS.Translate.toString(transform),
  };
  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listners}
      {...attributes}
      className="bg-white p-4 mb-2 rounded shadow-sm border border-gray-200 cursor-grab active:cursor-grabbing"
    >
      <p className="text-gray-700 font-medium">{task.content}</p>
    </div>
  );
}
