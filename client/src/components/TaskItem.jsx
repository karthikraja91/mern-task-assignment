export default function TaskItem({ task, onDelete, onToggle }) {
    return (
      <div style={{ marginBottom: "10px" }}>
        <span style={{ textDecoration: task.completed ? "line-through" : "none" }}>
          {task.title}
        </span>
        <button onClick={() => onToggle(task.id, { completed: !task.completed })}>
          {task.completed ? "Undo" : "Complete"}
        </button>
        <button onClick={() => onDelete(task.id)}>Delete</button>
      </div>
    );
  }
  