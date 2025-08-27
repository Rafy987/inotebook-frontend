// src/App.js
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import Login from "./components/Login";
import Signup from "./components/Signup";
import ProtectedRoute from "./components/ProtectedRoute";
import Alert from "./components/Alert";
import NoteState from "./Context/notes/NoteState";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  // ✅ Apply/remove dark mode class on body


useEffect(() => {
  document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
}, [darkMode]);





  // ✅ Alert state
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({ msg: message, type: type });
    setTimeout(() => {
      setAlert(null);
    }, 3000);
  };

  return (
    <NoteState>
      <Router>
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <Alert alert={alert} />

        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login showAlert={showAlert} />} />
          <Route path="/signup" element={<Signup showAlert={showAlert} />} />

          {/* Protected Routes */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home showAlert={showAlert} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/about"
            element={
              <ProtectedRoute>
                <About />
              </ProtectedRoute>
            }
          />
          <Route
            path="/contact"
            element={
              <ProtectedRoute>
                <Contact />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </NoteState>
  );
}

export default App;
