// src/components/NoteItem.js
import React, { useState } from "react";

function NoteItem({ note, darkMode, onEdit, onDelete }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="shadow-lg border-0 p-3 mb-3"
      style={{
        borderRadius: "15px",
        background: darkMode
          ? "linear-gradient(145deg, #1e272e, #2f3640)"
          : "linear-gradient(145deg, #ffffff, #f1f2f6)",
        color: darkMode ? "white" : "black",
        transition: "all 0.3s ease-in-out",
        transform: isHovered ? "translateY(-5px) scale(1.03)" : "translateY(0)",
        boxShadow: isHovered
          ? darkMode
            ? "0 8px 20px rgba(0, 255, 200, 0.6)"
            : "0 6px 15px rgba(0,0,0,0.2)"
          : "0 4px 10px rgba(0,0,0,0.1)",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <h5 style={{ fontWeight: "bold", marginBottom: 8 }}>{note.title}</h5>
      <p style={{ marginBottom: 4 }}>{note.description}</p>
      <small className="text-muted">#{note.tag || "General"}</small>

      <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
        <button
          onClick={() => onEdit(note)}
          style={{
            padding: "6px 12px",
            borderRadius: 8,
            border: "none",
            cursor: "pointer",
            transition: "all 0.3s ease",
            background: darkMode ? "#00a8ff" : "#0984e3",
            color: "white",
          }}
          onMouseEnter={(e) => (e.target.style.background = darkMode ? "#0097e6" : "#0769b6")}
          onMouseLeave={(e) => (e.target.style.background = darkMode ? "#00a8ff" : "#0984e3")}
        >
          ✏️ Edit
        </button>

        <button
          onClick={onDelete}
          style={{
            padding: "6px 12px",
            borderRadius: 8,
            border: "none",
            cursor: "pointer",
            transition: "all 0.3s ease",
            background: darkMode ? "#e84118" : "#d63031",
            color: "white",
          }}
          onMouseEnter={(e) => (e.target.style.background = darkMode ? "#c23616" : "#b02828")}
          onMouseLeave={(e) => (e.target.style.background = darkMode ? "#e84118" : "#d63031")}
        >
          🗑 Delete
        </button>
      </div>
    </div>
  );
}

export default NoteItem;
