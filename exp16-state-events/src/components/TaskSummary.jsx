export default function TaskSummary({ tasks }) {
  const completed = tasks.filter(t => t.completed).length;

  return (
    <p>
      Total: {tasks.length} |
      Pending: {tasks.length - completed} |
      Completed: {completed}
    </p>
  );
}