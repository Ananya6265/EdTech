import React from "react";
import { Link } from "react-router-dom";

export default function CourseCard({ course }) {
  return (
    <div
      className="card"
      style={{
        padding: "18px",
        borderRadius: "16px",
        background: "white",
        boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
        transition: "0.3s",
        border: "1px solid #e5e7eb",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      <div
        className="course-thumb"
        style={{
          background: "linear-gradient(135deg, #2575fc, #6a11cb)",
          color: "white",
          padding: "30px 20px",
          borderRadius: "14px",
          textAlign: "center",
          fontSize: "18px",
          fontWeight: "700",
          marginBottom: "14px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        }}
      >
        {course.title}
      </div>

      <h3
        style={{
          margin: "8px 0 6px",
          fontSize: "20px",
          fontWeight: "700",
          color: "#222",
        }}
      >
        {course.title}
      </h3>

      <div style={{ color: "var(--muted)", fontSize: 13 }}>
        {course.instructor} • {course.duration}
      </div>

      <p
        style={{
          marginTop: 10,
          fontSize: 14,
          lineHeight: "1.5",
          color: "var(--muted)",
        }}
      >
        {course.description}
      </p>

      <div
        style={{
          marginTop: 12,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Link
          to={`/courses/${course.id}`}
          className="btn"
          style={{
            textDecoration: "none",
            background: "#2575fc",
            color: "white",
            padding: "8px 16px",
            borderRadius: "10px",
            fontWeight: "600",
            fontSize: "14px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
          }}
        >
          View Course
        </Link>

        <div style={{ fontSize: 12, color: "var(--muted)" }}>
          {course.lessons.length} lessons
        </div>
      </div>
    </div>
  );
}
