import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Home,
  Users,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Wallet,
  FileText,
  MessageSquare,
  List
} from "lucide-react";
import { setAuthToken } from "../services/api";
import "../styles/admin.css";

export default function AdminSidebar({ isOpen, mobileToggle }) {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setAuthToken(null);
    navigate("/login");
  };

  const menuItems = [
    { name: "Dashboard", icon: <LayoutDashboard size={20} />, path: "/admin" },
    { name: "Kelola Kosan", icon: <Home size={20} />, path: "/admin/kosan" },
    { name: "Fasilitas", icon: <List size={20} />, path: "/admin/fasilitas" },
    { name: "Penyewa", icon: <Users size={20} />, path: "/admin/users" }, // Placeholder path
    { name: "Keuangan", icon: <Wallet size={20} />, path: "/admin/finance" },
    { name: "Laporan", icon: <FileText size={20} />, path: "/admin/reports" },
    { name: "Pesan", icon: <MessageSquare size={20} />, path: "/admin/messages" },
    { name: "Pengaturan", icon: <Settings size={20} />, path: "/admin/settings" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <aside className={`admin-sidebar ${isOpen ? "mobile-open" : ""} ${collapsed ? "collapsed" : ""}`}>

      {/* Header / Logo */}
      <div className="sidebar-header">
        <div className="brand-logo">
          <div className="logo-icon-wrapper">
            <Home size={24} color="white" />
          </div>
          {!collapsed && <h1 className="logo-text">RentEase</h1>}
        </div>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`nav-link ${isActive(item.path) ? "active" : ""}`}
            title={collapsed ? item.name : ""}
          >
            <div className="nav-icon">{item.icon}</div>
            {!collapsed && <span className="nav-text">{item.name}</span>}
          </Link>
        ))}
      </nav>

      {/* Footer / Toggle & Logout */}
      <div className="sidebar-footer">

        {/* Collapse Toggle (Desktop only) */}
        <button
          className="sidebar-toggle-btn"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>

        <button className="logout-btn" onClick={handleLogout}>
          <div className="nav-icon"><LogOut size={20} /></div>
          {!collapsed && <span className="nav-text">Logout</span>}
        </button>
      </div>
    </aside>
  );
}