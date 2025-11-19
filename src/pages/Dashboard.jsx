import React from "react";
import CourseCard from "../components/CourseCard";
import courses from "../data/courses";

export default function Dashboard() {
  const enrolled = courses.slice(0, 2);

  return (
    <div style={{ padding: "8px" }}>
      <div
        className="card"
        style={{
          marginBottom: 20,
          padding: "22px 24px",
          borderRadius: 14,
          background: "linear-gradient(135deg, #2575fc, #6a11cb)",
          color: "white",
          boxShadow: "0 6px 16px rgba(0,0,0,0.15)",
        }}
      >
        <h2 style={{ margin: 0, fontWeight: 800, fontSize: 28 }}>Welcome back!</h2>
        <p style={{ color: "rgba(255,255,255,0.9)", marginTop: 6, fontSize: 15 }}>
          Resume your learning journey
        </p>
      </div>

      <section>
        <h3
          style={{
            marginBottom: 12,
            fontSize: 22,
            fontWeight: 700,
            color: "#1f2937",
          }}
        >
          Enrolled Courses
        </h3>

        <div className="grid" style={{ gap: 20 }}>
          {enrolled.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      </section>

      <section style={{ marginTop: 32 }}>
        <h3
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: "#1f2937",
            marginBottom: 10,
          }}
        >
          Upcoming Live Classes
        </h3>

        <div
          className="card"
          style={{
            padding: 18,
            borderRadius: 12,
            boxShadow: "0 4px 10px rgba(0,0,0,0.07)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 17,
                  marginBottom: 4,
                }}
              >
                Intro to React — Live Q&A
              </div>
              <div style={{ color: "var(--muted)", fontSize: 14 }}>
                Nov 25, 2025 • 5:00 PM IST
              </div>
            </div>

            <div>
              <a
                href="/classroom"
                className="btn"
                style={{
                  textDecoration: "none",
                  padding: "10px 18px",
                  borderRadius: 10,
                  background: "#2575fc",
                  color: "white",
                  fontWeight: 700,
                  boxShadow: "0 3px 10px rgba(0,0,0,0.15)",
                  transition: "0.2s",
                }}
              >
                Join
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
