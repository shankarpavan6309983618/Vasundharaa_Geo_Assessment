import React from "react";
import { useState } from "react";


const names = ["Pavan", "Rahul", "Anjali", "Sneha", "Rohit", "Kiran"];

export default function SearchList() {
  const [q, setQ] = useState("");

  const highlight = (text) => {
    if (!q) return text;
    const parts = text.split(new RegExp(`(${q})`, "gi"));
    return parts.map((p, i) =>
      p.toLowerCase() === q.toLowerCase()
        ? <b key={i}>{p}</b>
        : p
    );
  };

  const filtered = names.filter(n => n.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <h2>Search</h2>
      <input value={q} onChange={e => setQ(e.target.value)} />
      <p>Results: {filtered.length}</p>
      {filtered.map(n => <div key={n}>{highlight(n)}</div>)}
    </div>
  );
}
