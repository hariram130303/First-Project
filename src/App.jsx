import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "./pages/AdminLayout";
import AdminDashboard from "./components/Admin/AdminDashboard";
import Tables from "./components/Admin/Tables";
import Orders from "./components/Admin/Orders";
import Menu from "./components/Admin/Menu";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/admin" replace />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="tables" element={<Tables />} />
        <Route path="orders" element={<Orders />} />
        <Route path="menu" element={<Menu />} />
      </Route>
    </Routes>
  );
}
