import React from "react";
import { useState } from "react";

export default function TodoApp() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");

  const addTask = () => {
    if (!text.trim()) return;
    setTasks([...tasks, { id: Date.now(), text, completed: false }]);
    setText("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const filtered = tasks.filter(t =>
    filter === "all" ? true :
    filter === "active" ? !t.completed :
    t.completed
  );

  return (
    <div>
      <h2>Todo App</h2>
      <input value={text} onChange={e => setText(e.target.value)} />
      <button onClick={addTask}>Add</button>

      <div>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("active")}>Active</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>

      {filtered.map(t => (
        <div key={t.id}>
          <input type="checkbox" checked={t.completed} onChange={() => toggleTask(t.id)} />
          {t.text}
        </div>
      ))}
    </div>
  );
}
