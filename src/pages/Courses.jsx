import React, { useState } from "react";
import CourseCard from "../components/CourseCard";
import courses from "../data/courses";

export default function Courses() {
  const [query, setQuery] = useState("");
  const filtered = courses.filter((c) =>
    c.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{ padding: "10px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <h2 style={{ margin: 0, fontSize: 28, fontWeight: 700 }}>
          Explore Courses
        </h2>

        <input
          placeholder="Search courses..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{
            padding: "10px 14px",
            borderRadius: 10,
            border: "1px solid #d1d5db",
            width: 240,
            fontSize: 15,
            boxShadow: "0px 2px 6px rgba(0,0,0,0.07)",
            transition: "0.2s",
          }}
        />
      </div>

      <div
        className="grid"
        style={{ gap: 20 }}
      >
        {filtered.map((c) => (
          <CourseCard key={c.id} course={c} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div
          style={{
            marginTop: 30,
            padding: 20,
            background: "#f9fafb",
            borderRadius: 10,
            textAlign: "center",
            color: "#6b7280",
            fontSize: 16,
            boxShadow: "0px 3px 10px rgba(0,0,0,0.05)",
          }}
        >
          No courses found.
        </div>
      )}
    </div>
  );
}
