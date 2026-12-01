import { useState, useReducer } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import TaskSummary from "./components/TaskSummary";
import "./App.css";

function reducer(tasks, action) {
  switch (action.type) {
    case "add":
      return [...tasks, action.task];

    case "toggle":
      return tasks.map(t =>
        t.id === action.id
          ? { ...t, completed: !t.completed } : t
      );

    case "delete":
      return tasks.filter(t => t.id !== action.id);

    default:
      return tasks;
  }
}

export default function App() {
  const [tasks, dispatch] = useReducer(reducer, []);
  const [filter, setFilter] = useState("All");

  function addTask(task) {
    dispatch({
      type: "add",
      task: { ...task, id: Date.now(), completed: false }
    });
  }

  const visible = tasks.filter(t =>
    filter === "All" ||
    (filter === "Completed" ? t.completed : !t.completed)
  );

  return (
    <div className="container">
      <h1>My Task Manager</h1>

      <TaskForm onAddTask={addTask} />

      <TaskSummary tasks={tasks} />

      <button onClick={() => setFilter("All")}>All</button>
      <button onClick={() => setFilter("Pending")}>Pending</button>
      <button onClick={() => setFilter("Completed")}>Completed</button>

      <TaskList tasks={visible}
        onToggle={id => dispatch({ type: "toggle", id })}
        onDelete={id => dispatch({ type: "delete", id })}
      />
    </div>
  );
}