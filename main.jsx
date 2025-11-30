import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";
import "./index.css";
import useAuth from "./store/auth";

function Protected({ children, role }) {
  const { user } = useAuth();
  if(!user) return <Navigate to="/login" />;
  if(role && user.role !== role) return <Navigate to="/" />;
  return children;
}

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/employee" element={<Protected role="employee"><EmployeeDashboard/></Protected>} />
      <Route path="/manager" element={<Protected role="manager"><ManagerDashboard/></Protected>} />
    </Routes>
  </BrowserRouter>
);
