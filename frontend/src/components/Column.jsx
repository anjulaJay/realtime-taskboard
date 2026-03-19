import { useDroppable } from "@dnd-kit/core";
import { TaskCard } from "./TaskCard";

export function Column({ col, tasks }) {
  const { setNodeRef } = useDroppable({
    id: col.id,
  });

  return (
    <div className="flex flex-col w-80 bg-gray-200 rounded-lg p-4 min-h-125">
      <h2 className="font-bold mb-4 text-gray-600 uppercase text-sm tracking-widest">
        {col.title}
      </h2>
      <div ref={setNodeRef} className="flex-1">
        {tasks.map((task) => (
          <TaskCard key={task._id} task={task} />
        ))}
      </div>
    </div>
  );
}
