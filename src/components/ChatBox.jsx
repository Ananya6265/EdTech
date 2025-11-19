import React, { useState, useRef, useEffect } from "react";

export default function ChatBox({ title = "Class Chat" }) {
  const [messages, setMessages] = useState([
    { id: 1, name: "System", text: "Welcome to the classroom!" },
  ]);
  const [text, setText] = useState("");
  const bottomRef = useRef();

  useEffect(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), [
    messages,
  ]);

  function send() {
    if (!text.trim()) return;
    setMessages((m) => [...m, { id: Date.now(), name: "You", text }]);
    setText("");
  }

  function onKey(e) {
    if (e.key === "Enter") send();
  }

  return (
    <div className="card" style={{display: "flex", flexDirection: "column", height: "100%", borderRadius: 14, padding: 16, background: "#ffffff", boxShadow: "0 4px 14px rgba(0,0,0,0.08)", }}>
      <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 10, color: "#1a1f36", }}>
        {title}
      </div>

      <div style={{ flex: 1, overflowY: "auto", paddingRight: 6, background: "#f8fafc", borderRadius: 10, padding: "12px 10px", }}>
        {messages.map((m) => {
          const isYou = m.name === "You";
          return (
            <div
              key={m.id}
              style={{
                marginBottom: 12,
                display: "flex",
                flexDirection: "column",
                alignItems: isYou ? "flex-end" : "flex-start",
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  color: "#6b7280",
                  marginBottom: 2,
                }}
              >
                {m.name}
              </div>

              <div
                style={{
                  background: isYou ? "#4f46e5" : "#e5e7eb",
                  color: isYou ? "white" : "#111827",
                  padding: "8px 12px",
                  borderRadius: 12,
                  maxWidth: "80%",
                  fontSize: 14,
                  boxShadow: "0 2px 5px rgba(0,0,0,0.08)",
                }}
              >
                {m.text}
              </div>
            </div>
          );
        })}

        <div ref={bottomRef} />
      </div>

      <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={onKey}
          placeholder="Write a message..."
          style={{
            flex: 1,
            padding: "10px 14px",
            borderRadius: 10,
            border: "1px solid #d1d5db",
            outline: "none",
            fontSize: 14,
            background: "#ffffff",
          }}
        />

        <button
          className="btn"
          onClick={send}
          style={{
            background: "#4F46E5",
            padding: "8px 16px",
            borderRadius: 10,
            color: "white",
            fontWeight: 600,
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}
