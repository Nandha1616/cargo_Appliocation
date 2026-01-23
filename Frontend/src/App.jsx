import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import BookCargo from "./pages/BookCargo.jsx";
import TrackCargo from "./pages/TrackCargo.jsx";
import AdminDashboard from "./admin/AdminDashboard.jsx";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Auth */}
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* User */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/book" element={<BookCargo />} />

        {/* ✅ FIX: dynamic booking id */}
        <Route path="/track/:id" element={<TrackCargo />} />

        {/* Admin */}
        <Route path="/admin" element={<AdminDashboard />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
