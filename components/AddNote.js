// src/components/AddNote.js
import React, { useState, useContext } from "react";
import NoteContext from "../Context/notes/noteContext";

function AddNote({ darkMode }) {
  const { addNote } = useContext(NoteContext);
  const [note, setNote] = useState({ title: "", description: "", tag: "" });

  const handleChange = (e) => setNote({ ...note, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addNote(note.title, note.description, note.tag || "General");
    setNote({ title: "", description: "", tag: "" });
  };

  return (
    <div className="card shadow-lg border-0 mb-4" style={{
      borderRadius: "15px",
      background: darkMode ? "linear-gradient(135deg, #2c3e50, #34495e)" : "linear-gradient(135deg, #f9fafb, #eef2f7)",
      color: darkMode ? "white" : "black",
    }}>
      <div className="card-body p-4">
        <h3 className={`fw-bold mb-4 text-center ${darkMode ? "text-light" : "text-primary"}`}>➕ Add a Note</h3>
        <form onSubmit={handleSubmit}>
          <input className="form-control mb-3" name="title" placeholder="Title" value={note.title} onChange={handleChange} required />
          <textarea className="form-control mb-3" rows="4" name="description" placeholder="Description" value={note.description} onChange={handleChange} required />
          <input className="form-control mb-3" name="tag" placeholder="Tag (e.g. Work, Personal)" value={note.tag} onChange={handleChange} />
          <div className="text-center">
            <button type="submit" className="btn btn-primary px-4 py-2 fw-semibold" style={{ borderRadius: "10px" }}>Add Note</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddNote;
