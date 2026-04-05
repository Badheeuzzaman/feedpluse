// app/dashboard/page.js
"use client";
import { useEffect, useState } from "react";
import API, { setAuthToken } from "../../lib/api";

export default function Dashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setAuthToken(token);

    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await API.get("/feedback");
    setData(res.data.data);
  };

  const updateStatus = async (id, status) => {
    await API.patch(`/feedback/${id}`, { status });
    fetchData();
  };

  return (
    <div className="p-5">
      <h1>Dashboard</h1>

      {data.map((item) => (
        <div key={item._id} className="border p-3 my-2">
          <h2>{item.title}</h2>

          <p>{item.ai_summary}</p>

          <p>
            Sentiment:
            <span
              className={
                item.ai_sentiment === "Positive"
                  ? "text-green-500"
                  : item.ai_sentiment === "Negative"
                  ? "text-red-500"
                  : "text-gray-500"
              }
            >
              {item.ai_sentiment}
            </span>
          </p>

          <p>Priority: {item.ai_priority}</p>

          <select
            value={item.status}
            onChange={(e) => updateStatus(item._id, e.target.value)}
          >
            <option>New</option>
            <option>In Review</option>
            <option>Resolved</option>
          </select>
        </div>
      ))}
    </div>
  );
}