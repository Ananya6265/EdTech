import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header
      style={{
        width: "100%",
        padding: "15px 40px",
        background: "linear-gradient(135deg, #2575fc, #6a11cb)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <img
          src="https://static.vecteezy.com/system/resources/thumbnails/007/092/484/small_2x/education-technology-logo-design-vector.jpg"
          alt="logo"
          width="65"
          height="65"
          style={{
            borderRadius: "12px",
            boxShadow: "0 4px 10px rgba(255,255,255,0.4)",
            objectFit: "cover",
          }}
        />

        <h2
          style={{
            margin: 0,
            fontSize: "32px",
            fontWeight: "800",
            color: "white",
            letterSpacing: "1px",
          }}
        >
          <Link
            to="/"
            style={{
              textDecoration: "none",
              color: "white",
            }}
          >
            EduSpace
          </Link>
        </h2>
      </div>

      <nav
        style={{
          display: "flex",
          alignItems: "center",
          gap: "25px",
        }}
      >
        <NavLink
          to="/"
          end
          style={{
            textDecoration: "none",
            color: "white",
            fontSize: "17px",
            fontWeight: "600",
            padding: "6px 10px",
            borderRadius: "8px",
          }}
        >
          Home
        </NavLink>

        <NavLink
          to="/courses"
          style={{
            textDecoration: "none",
            color: "white",
            fontSize: "17px",
            fontWeight: "600",
            padding: "6px 10px",
            borderRadius: "8px",
          }}
        >
          Courses
        </NavLink>

        <NavLink
          to="/classroom"
          style={{
            textDecoration: "none",
            color: "white",
            fontSize: "17px",
            fontWeight: "600",
            padding: "6px 10px",
            borderRadius: "8px",
          }}
        >
          Virtual Classroom
        </NavLink>

        <NavLink
          to="/dashboard"
          style={{
            textDecoration: "none",
            color: "white",
            fontSize: "17px",
            fontWeight: "600",
            padding: "6px 10px",
            borderRadius: "8px",
          }}
        >
          Dashboard
        </NavLink>

        <Link
          to="/login"
          style={{
            background: "#e63946",
            padding: "8px 18px",
            borderRadius: "10px",
            color: "white",
            textDecoration: "none",
            fontWeight: "700",
            fontSize: "16px",
            boxShadow: "0px 3px 10px rgba(0,0,0,0.2)",
            transition: "0.3s",
          }}
        >
          Login
        </Link>
      </nav>
    </header>
  );
}
