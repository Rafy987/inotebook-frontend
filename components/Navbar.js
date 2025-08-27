// src/components/Navbar.js
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { isLoggedIn, removeToken } from "../utils/auth";

const Navbar = ({ darkMode, setDarkMode }) => {
  const navigate = useNavigate();

  const logout = () => {
    removeToken();
    navigate("/login");
  };

  return (
    <nav className={`navbar navbar-expand-lg ${darkMode ? "navbar-dark bg-dark" : "navbar-light bg-light"}`}>
      <div className="container">
        <Link className="navbar-brand" to="/">iNotebook</Link>

        {/* Navbar Links */}
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">About</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Switch + Auth Buttons */}
        <div className="d-flex align-items-center gap-3">
          {/* Dark/Light Mode Switch */}
          <div className="form-check form-switch">
            <input
              className="form-check-input"
              type="checkbox"
              id="darkModeSwitch"
              checked={darkMode}
              onChange={() => setDarkMode((d) => !d)}
            />
            <label className="form-check-label" htmlFor="darkModeSwitch">
              {darkMode ? "Dark" : "Light"}
            </label>
          </div>

          {isLoggedIn() ? (
            <button className="btn btn-outline-danger" onClick={logout}>Logout</button>
          ) : (
            <>
              <Link className="btn btn-outline-primary" to="/login">Login</Link>
              <Link className="btn btn-primary" to="/signup">Signup</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
