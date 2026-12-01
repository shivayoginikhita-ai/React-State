export default function TaskList({ tasks, onToggle, onDelete }) {
  return (
    <ul>
      {tasks.map(t => (
        <li key={t.id}>
          <input type="checkbox"
            checked={t.completed}
            onChange={() => onToggle(t.id)} />

          <span className={t.completed ? "done" : ""}>
            {t.title} - {t.priority}
          </span>

          <button onClick={() => onDelete(t.id)}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}