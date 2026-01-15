import { useState, useEffect } from "react";

export default function TaskForm({ onSubmit, initialData }) {
  const [title, setTitle] = useState("");
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setCompleted(initialData.completed);
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) return;
    onSubmit({ title, completed });
    setTitle("");
    setCompleted(false);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Task title"
        required
        style={{ width: "70%", padding: "8px", marginRight: "10px" }}
      />
      <label>
        Completed:
        <input
          type="checkbox"
          checked={completed}
          onChange={(e) => setCompleted(e.target.checked)}
          style={{ marginLeft: "5px", marginRight: "10px"}}
        />
      </label>
      <button type="submit">{initialData ? "Update" : "Add"}</button>
    </form>
  );
}
