import React from "react";
import { Navigate } from "react-router-dom";
import { isLoggedIn } from "../utils/auth";

const ProtectedRoute = ({ children }) => {
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />; // agar login nahi hai to login page bhej do
  }
  return children; // agar login hai to page dikhao
};

export default ProtectedRoute;
