import React from "react";

export default function Footer() {
  return (
    <footer
      className="footer"
      style={{
        marginTop: 40,
        padding: "20px 0",
        textAlign: "center",
        fontSize: 15,
        color: "#555",
        background: "linear-gradient(90deg, #eef2ff, #f8f9ff)",
        borderTop: "1px solid #e3e6f0",
        letterSpacing: "0.3px",
      }}
    >
      <div style={{ marginBottom: 6 }}>
        © {new Date().getFullYear()} <strong>EduSpace</strong>
      </div>

      <div style={{ fontSize: 14, opacity: 0.85 }}>
        Built with <span ></span> • Simple demo UI
      </div>
    </footer>
  );
}
