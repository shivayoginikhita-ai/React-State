import { useState } from "react";

export default function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;

    onAddTask({ title, priority });
    setTitle("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Enter task"
        value={title}
        onChange={e => setTitle(e.target.value)} />

      <select value={priority}
        onChange={e => setPriority(e.target.value)}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <button>Add Task</button>
    </form>
  );
}