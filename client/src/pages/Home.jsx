import { useState, useEffect } from "react";
import TaskForm from "../components/TaskForm.jsx";
import TaskList from "../components/TaskList.jsx";
import { getTasks, createTask, updateTask, deleteTask } from "../api/taskApi.js";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [editTask, setEditTask] = useState(null); // for editing

  const fetchTasks = async () => {
    const data = await getTasks();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleCreate = async (task) => {
    if (editTask) {
      await updateTask(editTask.id, task);
      setEditTask(null);
    } else {
      await createTask(task);
    }
    fetchTasks();
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    fetchTasks();
  };

  const handleToggle = async (id, task) => {
    await updateTask(id, task);
    fetchTasks();
  };

  const handleEdit = (task) => {
    setEditTask(task);
  };

  return (
    <div className="container">
      <h1 style={{ textAlign: "center" }}>Task Management</h1>
      <TaskForm onSubmit={handleCreate} initialData={editTask} />
      <TaskList tasks={tasks} onDelete={handleDelete} onEdit={handleEdit} onToggle={handleToggle} />
    </div>
  );
}
