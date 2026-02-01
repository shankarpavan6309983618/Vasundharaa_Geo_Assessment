import React from "react";
import { useState } from "react";


export default function UserForm() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    let e = {};
    if (!form.name.trim()) e.name = "Name required";
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid email";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = e => {
    e.preventDefault();
    if (validate()) alert("Submitted");
  };

  return (
    <form onSubmit={submit}>
      <h2>User Form</h2>
      <input placeholder="Name" value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })} />
      {errors.name && <p>{errors.name}</p>}

      <input placeholder="Email" value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })} />
      {errors.email && <p>{errors.email}</p>}

      <input type="password" placeholder="Password"
        value={form.password}
        onChange={e => setForm({ ...form, password: e.target.value })} />

      <button>Submit</button>
    </form>
  );
}
