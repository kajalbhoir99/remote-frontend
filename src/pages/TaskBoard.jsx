import React, { useEffect, useState } from "react";
import * as Y from "yjs";
import { WebrtcProvider } from "y-webrtc";

const TaskBoard = ({ workspaceId = "team-taskboard" }) => {
  const [tasks, setTasks] = useState({ todo: [], inProgress: [], done: [] });
  const [newTask, setNewTask] = useState("");
  const [selectedTask, setSelectedTask] = useState(null);
  const [yMap, setYMap] = useState(null);

  useEffect(() => {
    // Initialize Y.js document
    const doc = new Y.Doc();
    const provider = new WebrtcProvider(workspaceId, doc);
    const map = doc.getMap("tasks");

    // Initialize default state if empty
    if (!map.has("data")) {
      map.set("data", JSON.stringify({ todo: [], inProgress: [], done: [] }));
    }

    setYMap(map);
    setTasks(JSON.parse(map.get("data")));

    // Observe updates from others
    map.observe(() => {
      const updated = map.get("data");
      setTasks(JSON.parse(updated));
    });

    return () => {
      provider.destroy();
      doc.destroy();
    };
  }, [workspaceId]);

  // Update shared data
  const updateSharedTasks = (updatedTasks) => {
    if (yMap) {
      yMap.set("data", JSON.stringify(updatedTasks));
    }
  };

  const addTask = () => {
    if (!newTask.trim()) return;
    const task = {
      id: Date.now(),
      title: newTask.trim(),
      description: "",
      label: "",
      dueDate: "",
    };
    const updated = { ...tasks, todo: [...tasks.todo, task] };
    updateSharedTasks(updated);
    setNewTask("");
  };

  const moveTask = (id, from, to) => {
    const task = tasks[from].find((t) => t.id === id);
    const updated = {
      ...tasks,
      [from]: tasks[from].filter((t) => t.id !== id),
      [to]: [...tasks[to], task],
    };
    updateSharedTasks(updated);
  };

  const deleteTask = (id, from) => {
    const updated = {
      ...tasks,
      [from]: tasks[from].filter((t) => t.id !== id),
    };
    updateSharedTasks(updated);
  };

  const updateTaskDetails = (updatedTask) => {
    const updated = { ...tasks };
    for (const key of Object.keys(updated)) {
      updated[key] = updated[key].map((t) =>
        t.id === updatedTask.id ? updatedTask : t
      );
    }
    updateSharedTasks(updated);
  };

  const clearAll = () => {
    if (window.confirm("Clear all tasks?")) {
      const cleared = { todo: [], inProgress: [], done: [] };
      updateSharedTasks(cleared);
    }
  };

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-6 text-blue-700">
        🤝 Collaborative Task Board
      </h1>

      {/* Add Task */}
      <div className="flex gap-2 mb-6">
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Enter a new task..."
          className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={addTask}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Add
        </button>
        <button
          onClick={clearAll}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
        >
          Clear All
        </button>
      </div>

      {/* Task Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <TaskColumn
          title="📝 To Do"
          color="border-blue-500"
          tasks={tasks.todo}
          moveLabel="Start"
          onMove={(id) => moveTask(id, "todo", "inProgress")}
          onDelete={(id) => deleteTask(id, "todo")}
          onOpen={(t) => setSelectedTask(t)}
        />
        <TaskColumn
          title="⚙️ In Progress"
          color="border-yellow-500"
          tasks={tasks.inProgress}
          moveLabel="Complete"
          onMove={(id) => moveTask(id, "inProgress", "done")}
          onDelete={(id) => deleteTask(id, "inProgress")}
          onOpen={(t) => setSelectedTask(t)}
        />
        <TaskColumn
          title="✅ Done"
          color="border-green-500"
          tasks={tasks.done}
          moveLabel="Restart"
          onMove={(id) => moveTask(id, "done", "todo")}
          onDelete={(id) => deleteTask(id, "done")}
          onOpen={(t) => setSelectedTask(t)}
        />
      </div>

      {selectedTask && (
        <TaskModal
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
          onSave={updateTaskDetails}
        />
      )}
    </div>
  );
};

// Task Column
const TaskColumn = ({ title, color, tasks, onMove, onDelete, onOpen, moveLabel }) => (
  <div
    className={`bg-white rounded-xl shadow-md p-4 border-t-4 ${color} flex flex-col h-full`}
  >
    <h2 className="text-xl font-semibold mb-4">{title}</h2>
    <div className="space-y-3 overflow-y-auto">
      {tasks.length === 0 && (
        <p className="text-gray-400 text-sm text-center">No tasks yet</p>
      )}
      {tasks.map((task) => (
        <div
          key={task.id}
          className="bg-gray-50 border rounded-lg p-3 shadow-sm hover:shadow-md transition flex justify-between items-center"
        >
          <div className="cursor-pointer" onClick={() => onOpen(task)}>
            <h3 className="font-medium">{task.title}</h3>
            {task.label && (
              <span className="text-xs text-gray-500">🏷️ {task.label}</span>
            )}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => onMove(task.id)}
              className="text-xs bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
            >
              {moveLabel}
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="text-xs bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
            >
              ✕
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// Modal Component
const TaskModal = ({ task, onClose, onSave }) => {
  const [editableTask, setEditableTask] = useState(task);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditableTask((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    onSave(editableTask);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-lg p-6 w-96">
        <h2 className="text-xl font-semibold mb-4">📝 Edit Task</h2>
        <label className="block mb-2 text-sm font-medium">Title</label>
        <input
          name="title"
          value={editableTask.title}
          onChange={handleChange}
          className="w-full border rounded p-2 mb-3"
        />
        <label className="block mb-2 text-sm font-medium">Description</label>
        <textarea
          name="description"
          value={editableTask.description}
          onChange={handleChange}
          className="w-full border rounded p-2 mb-3"
          rows={3}
        />
        <label className="block mb-2 text-sm font-medium">Label</label>
        <input
          name="label"
          value={editableTask.label}
          onChange={handleChange}
          className="w-full border rounded p-2 mb-3"
        />
        <label className="block mb-2 text-sm font-medium">Due Date</label>
        <input
          type="date"
          name="dueDate"
          value={editableTask.dueDate}
          onChange={handleChange}
          className="w-full border rounded p-2 mb-3"
        />
        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskBoard;
