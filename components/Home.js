// src/components/Home.js
import React from "react";
import AddNote from "./AddNote";
import Notes from "./Notes";

function Home({ darkMode }) {
  return (
    <div className="container">
      <AddNote darkMode={darkMode} />
      <h3 className={`fw-bold mb-3 ${darkMode ? "text-light" : "text-dark"}`}></h3>
      <Notes darkMode={darkMode} />
    </div>
  );
}

export default Home;
