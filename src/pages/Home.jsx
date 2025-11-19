import React from "react"; 
import { Link } from "react-router-dom";
import CourseCard from "../components/CourseCard";
import courses from "../data/courses";

export default function Home() {
  return (
    <div style={{ padding: "20px" }}>


<section
  className="card"
  style={{
    position: "relative",
    padding: "80px 32px",
    marginBottom: 40,
    borderRadius: 24,
    overflow: "hidden",
    color: "white",
    textAlign: "center",
    boxShadow: "0 12px 30px rgba(0,0,0,0.25)",
  }}
>
  <img
    src="https://marmore-assets-v2.s3.eu-west-1.amazonaws.com/insights/migrated/EdTech-Blog_1200x600.jpg"
    alt="hero"
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      filter: "brightness(0.45)",
    }}
  />

  <div style={{ position: "relative", zIndex: 10 }}>
    <h1
      style={{
        margin: 0,
        fontSize: "40px",
        fontWeight: 900,
        letterSpacing: "0.6px",
        textShadow: "0 3px 12px rgba(0,0,0,0.4)",
      }}
    >
      Learn Anywhere, Anytime
    </h1>

    <p
      style={{
        color: "rgba(255,255,255,0.9)",
        marginTop: 12,
        fontSize: 18,
        maxWidth: 600,
        marginInline: "auto",
        lineHeight: "26px",
        textShadow: "0 2px 8px rgba(0,0,0,0.4)",
      }}
    >
      Build future-ready skills with short courses & live classes.
    </p>

    <div style={{ marginTop: 28 }}>
      <Link
        to="/courses"
        className="btn"
        style={{
          textDecoration: "none",
          background: "white",
          padding: "14px 28px",
          borderRadius: 14,
          color: "#4B2EFF",
          fontWeight: 700,
          fontSize: 16,
          boxShadow: "0 4px 14px rgba(255,255,255,0.6)",
          transition: "0.25s",
        }}
      >
        Explore Courses
      </Link>
    </div>
  </div>
</section>

      <section className="p-5" style={{ marginBottom: 60 }}>
        <h2
          style={{
            marginBottom: 20,
            fontSize: 28,
            fontWeight: 800,
            color: "#333",
          }}
        >
          Popular Courses
        </h2>

        <div
          className="grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "26px",
          }}
        >
          {courses.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      </section>




      
 <div
        style={{
          marginTop: 40,
          borderRadius: 20,
          overflow: "hidden",
          boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
        }}
      >
        <img
          src="https://www.eschoolnews.com/files/2024/10/AI-use-schools.jpeg"
          alt=""
          style={{
            width: "100%",
            height: "auto",
            display: "block",
          }}
        />
      </div>
     
    </div>
  );
}
