// src/context/notes/NoteState.js
import React, { useState, useEffect, useCallback } from "react";
import NoteContext from "./noteContext";
import { getToken } from "../../utils/auth";

const host = "http://localhost:5000";

const NoteState = ({ children }) => {
  const [notes, setNotes] = useState([]);

  const authHeader = () => ({
    "Content-Type": "application/json",
    "auth-token": getToken() || "",
  });

  // FETCH ALL NOTES
  const getNotes = useCallback(async () => {
    if (!getToken()) {
      setNotes([]);
      return;
    }
    try {
      const res = await fetch(`${host}/api/notes/fetchallnotes`, {
        method: "GET",
        headers: authHeader(),
      });
      if (!res.ok) throw new Error("Fetch notes failed");
      const data = await res.json();
      setNotes(data);
    } catch (error) {
      console.error(error.message);
    }
  }, []);

  // ADD NOTE
  const addNote = async (title, description, tag) => {
    try {
      const res = await fetch(`${host}/api/notes/addnote`, {
        method: "POST",
        headers: authHeader(),
        body: JSON.stringify({ title, description, tag }),
      });
      if (!res.ok) throw new Error("Add note failed");
      const saved = await res.json();
      setNotes((prev) => [saved, ...prev]);
    } catch (error) {
      console.error(error.message);
    }
  };

  // DELETE NOTE
  const deleteNote = async (id) => {
    try {
      const res = await fetch(`${host}/api/notes/deletenote/${id}`, {
        method: "DELETE",
        headers: authHeader(),
      });
      if (!res.ok) throw new Error("Delete note failed");
      setNotes((prev) => prev.filter((n) => n._id !== id));
    } catch (error) {
      console.error(error.message);
    }
  };

  // EDIT NOTE
  const editNote = async (id, title, description, tag) => {
    try {
      const res = await fetch(`${host}/api/notes/updatenote/${id}`, {
        method: "PUT",
        headers: authHeader(),
        body: JSON.stringify({ title, description, tag }),
      });

      if (!res.ok) throw new Error("Update note failed");
      const updatedNote = await res.json();

      setNotes((prev) =>
        prev.map((n) => (n._id === id ? updatedNote : n))
      );
    } catch (error) {
      console.error(error.message);
    }
  };

  // auto load notes when logged in
  useEffect(() => {
    getNotes();
  }, [getNotes]);

  return (
    <NoteContext.Provider
      value={{ notes, getNotes, addNote, deleteNote, editNote }}
    >
      {children}
    </NoteContext.Provider>
  );
};

export default NoteState;
