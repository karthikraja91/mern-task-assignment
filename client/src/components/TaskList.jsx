import { FaTrash, FaEdit } from "react-icons/fa";

export default function TaskList({ tasks, onDelete, onEdit, onToggle }) {
  if (!tasks || tasks.length === 0) return <p>No tasks yet</p>;

  return (
    <table className="task-table">
      <thead>
        <tr>
          <th>Title</th>
          <th>Completed</th>
          <th>Created At</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {tasks.map((task) => (
          <tr key={task.id}>
            <td style={{ textDecoration: task.completed ? "line-through" : "none" }}>
              {task.title}
            </td>
            <td>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggle(task.id, { completed: !task.completed })}
              />
            </td>
            <td>{new Date(task.createdAt).toLocaleString()}</td>
            <td>
              <button className="icon-btn" onClick={() => onEdit(task)}>
                <FaEdit />
              </button>
              <button className="icon-btn" onClick={() => onDelete(task.id)}>
                <FaTrash />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
