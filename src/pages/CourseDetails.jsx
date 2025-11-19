import React from "react";
import { useParams, Link } from "react-router-dom";
import courses from "../data/courses";
import VideoPlayer from "../components/VideoPlayer";

export default function CourseDetails() {
  const { id } = useParams();
  const course = courses.find((c) => c.id === id);

  if (!course) return <div className="card">Course not found</div>;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 330px",
        gap: 20,
        alignItems: "flex-start",
      }}
    >
      <div>
        <div
          className="card"
          style={{
            marginBottom: 20,
            padding: 24,
            borderRadius: 16,
            boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
          }}
        >
          <h2 style={{ marginTop: 0, marginBottom: 4, fontSize: 28 }}>
            {course.title}
          </h2>

          <div style={{ color: "#6b7280", fontSize: 15 }}>
            {course.instructor} • {course.duration}
          </div>

          <p style={{ marginTop: 14, lineHeight: "1.6", color: "#374151" }}>
            {course.description}
          </p>

          <div style={{ marginTop: 18 }}>
            <Link
              to="/classroom"
              className="btn"
              style={{
                textDecoration: "none",
                padding: "10px 20px",
                borderRadius: 10,
                background: "#2563eb",
                fontWeight: 600,
              }}
            >
              Join Live Class
            </Link>

            <button
              className="btn"
              style={{
                marginLeft: 10,
                background: "#22c55e",
                padding: "10px 20px",
                borderRadius: 10,
                fontWeight: 600,
                color: "white",
              }}
            >
              Enroll
            </button>
          </div>
        </div>

        <div
          className="card"
          style={{
            padding: 20,
            borderRadius: 16,
            boxShadow: "0 6px 18px rgba(0,0,0,0.05)",
          }}
        >
          <h3 style={{ marginTop: 0, marginBottom: 12 }}>Lessons</h3>

          <ul style={{ paddingLeft: 18 }}>
            {course.lessons.map((lesson) => (
              <li
                key={lesson.id}
                style={{
                  marginBottom: 18,
                  paddingBottom: 12,
                  borderBottom: "1px solid #e5e7eb",
                }}
              >
                <div style={{ fontWeight: 600, fontSize: 16 }}>
                  {lesson.title}
                </div>

                <div style={{ fontSize: 13, color: "#6b7280" }}>
                  {lesson.length}
                </div>

                <div style={{ marginTop: 10 }}>
                  <VideoPlayer src="" poster="" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <aside>
        <div
          className="card"
          style={{
            padding: 20,
            borderRadius: 16,
            boxShadow: "0 6px 18px rgba(0,0,0,0.05)",
            position: "sticky",
            top: 20,
          }}
        >
          <h4 style={{ marginTop: 0, marginBottom: 10 }}>Course Summary</h4>

          <div style={{ color: "#6b7280", fontSize: 14 }}>
            {course.lessons.length} lessons • {course.duration}
          </div>

          <div style={{ marginTop: 18 }}>
            <strong>Instructor</strong>
            <div style={{ marginTop: 6, color: "#374151" }}>
              {course.instructor}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
