// src/components/Notes.js
import React, { useContext, useEffect } from "react";
import NoteContext from "../Context/notes/noteContext";
import NoteItem from "./NoteItem";

function Notes({ darkMode }) {
  const { notes, getNotes, deleteNote } = useContext(NoteContext);

  useEffect(() => {
    getNotes().catch(() => {});
    // eslint-disable-next-line
  }, []);

  const handleEdit = (note) => {
    // TODO: modal for editing (later)
    // console.log("edit", note);
  };

  return (
    <div>
      <h3 className="mb-3"><strong>📒 Your Notes</strong></h3>
      {notes.length === 0 && <p>No notes available</p>}
      {notes.map((note) => (
        <NoteItem
          key={note._id}
          note={note}
          darkMode={darkMode}
          onEdit={handleEdit}
          onDelete={() => deleteNote(note._id)}
        />
      ))}
    </div>
  );
}

export default Notes;
