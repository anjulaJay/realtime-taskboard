import { useState, useEffect } from "react";
import { DndContext } from "@dnd-kit/core";
import { io } from "socket.io-client";
import axios from "axios";
import { Column } from "./components/Column";
import { COLUMNS } from "./constants";

const socket = io("http://localhost:5000");

function App() {
  const [tasks, setTasks] = useState([]);

  // 1. Load Initial Tasks
  useEffect(() => {
    axios.get("http://localhost:5000/tasks").then((res) => {
      setTasks(res.data);
    });

    // 2. Real-time Update Listener
    socket.on("board-updated", (updatedTask) => {
      setTasks((prev) =>
        prev.map((t) =>
          t._id === updatedTask.id
            ? { ...t, status: updatedTask.newStatus }
            : t,
        ),
      );
    });

    return () => socket.off("board-updated");
  }, []);

  // 3. Handle Drag End
  function handleDragEnd(event) {
    const { active, over } = event;
    if (!over) return;

    const taskId = active.id;
    const newStatus = over.id;

    // Optimistic Update (move the task immediately on the UI)
    setTasks((prev) =>
      prev.map((t) => (t._id === taskId ? { ...t, status: newStatus } : t)),
    );

    // update the backend and notify other clients
    socket.emit("task-moved", { id: taskId, newStatus });
  }

  return (
    <div className="min-h-screen bg-slate-50 p-10 font-sans">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-slate-800">
          Team Sprint Board
        </h1>
        <p className="text-slate-500 mt-2">
          Real-time Collaborative Task Management
        </p>
      </header>

      <div className="flex gap-6 justify-center">
        <DndContext onDragEnd={handleDragEnd}>
          {COLUMNS.map((col) => (
            <Column
              key={col.id}
              col={col}
              tasks={tasks.filter((t) => t.status === col.id)}
            />
          ))}
        </DndContext>
      </div>
    </div>
  );
}

export default App;
