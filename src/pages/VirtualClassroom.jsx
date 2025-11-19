import React from "react";
import ChatBox from "../components/ChatBox";
import VideoPlayer from "../components/VideoPlayer";

export default function VirtualClassroom() {
  const sampleVideo = "";

  return (
    <div style={{ display: "grid", gap: 20 }}>
      <h2
        style={{
          fontSize: "28px",
          fontWeight: "800",
          marginBottom: "10px",
          color: "#1f2937",
        }}
      >
        Virtual Classroom
      </h2>

      <div
        className="classroom-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: 20,
        }}
      >
        <div>
          <div
            className="video-area card"
            style={{
              background: "white",
              padding: 20,
              borderRadius: 16,
              boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                background: "#f3f4f6",
                padding: "10px 14px",
                borderRadius: 12,
              }}
            >
              <div style={{ fontWeight: 700, fontSize: "18px" }}>
                 Live: Intro to React
              </div>
              <div style={{ color: "#6b7280", fontWeight: 600 }}>00:22:13</div>
            </div>

            <div
              style={{
                marginTop: 14,
                borderRadius: 16,
                overflow: "hidden",
                border: "1px solid #e5e7eb",
              }}
            >
              <VideoPlayer src={sampleVideo} poster={""} />
            </div>

            <div
              className="toolbar"
              style={{
                marginTop: 16,
                display: "flex",
                gap: 12,
                justifyContent: "center",
              }}
            >
              <button
                className="btn"
                style={{
                  padding: "10px 20px",
                  background: "#2563eb",
                  color: "white",
                  borderRadius: 10,
                  border: "none",
                  fontWeight: 600,
                  cursor: "pointer",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
                }}
              >
                 <i class="fa-solid fa-microphone"></i>
              </button>

              <button
                className="btn"
                style={{
                  padding: "10px 20px",
                  background: "#059669",
                  color: "white",
                  borderRadius: 10,
                  border: "none",
                  fontWeight: 600,
                  cursor: "pointer",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
                }}
              >
                <i class="fa-solid fa-camera"></i>
              </button>

              <button
                className="btn"
                style={{
                  padding: "10px 20px",
                  background: "#7c3aed",
                  color: "white",
                  borderRadius: 10,
                  border: "none",
                  fontWeight: 600,
                  cursor: "pointer",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
                }}
              >
             <i class="fa-solid fa-share"></i>
              </button>

              <button
                className="btn"
                style={{
                  padding: "10px 20px",
                  background: "#ef4444",
                  color: "white",
                  borderRadius: 10,
                  border: "none",
                  fontWeight: 700,
                  cursor: "pointer",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
                }}
              >
                <i class="fa-solid fa-circle-xmark"></i>
              </button>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              background: "white",
              borderRadius: 16,
              boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
              padding: 10,
            }}
          >
            <ChatBox />
          </div>

          <div
            className="card"
            style={{
              background: "white",
              padding: 18,
              borderRadius: 16,
              boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
            }}
          >
            <h4
              style={{
                marginTop: 0,
                fontSize: "20px",
                fontWeight: "700",
                borderBottom: "2px solid #f3f4f6",
                paddingBottom: 8,
              }}
            >
               Participants
            </h4>

            <ul style={{ paddingLeft: 18, marginTop: 10, fontSize: "15px" }}>
              <li>Anjusha P. (Instructor)</li>
              <li>You</li>
              <li>Nada Fathima</li>
              <li>Namitha K</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
