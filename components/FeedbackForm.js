// components/FeedbackForm.js
"use client";
import { useState } from "react";
import API from "../lib/api";

export default function FeedbackForm() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Bug",
  });

  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.description.length < 20) {
      return setMessage("Description must be at least 20 characters");
    }

    try {
      await API.post("/feedback", form);
      setMessage("Submitted successfully ✅");
      setForm({ title: "", description: "", category: "Bug" });
    } catch {
      setMessage("Error submitting ❌");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-5 space-y-4">
      <input
        placeholder="Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        required
        className="border p-2 w-full"
      />

      <textarea
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        className="border p-2 w-full"
      />

      <select
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      >
        <option>Bug</option>
        <option>Feature Request</option>
        <option>Improvement</option>
        <option>Other</option>
      </select>

      <button className="bg-blue-500 text-white px-4 py-2">
        Submit
      </button>

      <p>{message}</p>
    </form>
  );
}