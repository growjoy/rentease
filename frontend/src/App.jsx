import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Kamar from "./pages/Kamar";
import AdminDashboard from "./pages/AdminDashboard";
import AdminKosan from "./pages/AdminKosan";
import AdminFasilitas from "./pages/AdminFasilitas";
import AdminSettings from "./pages/AdminSettings";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/kamar" element={<Kamar />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/kosan" element={<AdminKosan />} />
        <Route path="/admin/fasilitas" element={<AdminFasilitas />} />
        <Route path="/admin/settings" element={<AdminSettings />} />
      </Routes>
    </BrowserRouter>
  );
}
