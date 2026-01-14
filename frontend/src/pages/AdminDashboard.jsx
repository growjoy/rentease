import React, { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Home,
  Users,
  Plus,
  Search,
  Trash2,
  Edit,
  Menu,
  X
} from "lucide-react";
import api from "../services/api";
import "../styles/admin.css";
import AdminSidebar from "../components/AdminSidebar";

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [stats, setStats] = useState([
    { title: "Total Kosan", value: "0", icon: <Home size={24} />, color: "bg-blue-100 text-blue-600" },
    { title: "Penyewa", value: "0", icon: <Users size={24} />, color: "bg-green-100 text-green-600" },
    { title: "Pemilik Kos", value: "0", icon: <Users size={24} />, color: "bg-yellow-100 text-yellow-600" },
    { title: "Pendapatan", value: "Rp 0", icon: <LayoutDashboard size={24} />, color: "bg-purple-100 text-purple-600" },
  ]);
  const [financialData, setFinancialData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [statsRes, financialRes, kosanRes] = await Promise.all([
          api.get("/admin/dashboard/stats"),
          api.get("/admin/reports/financial"),
          api.get("/kosan")
        ]);

        const formatCurrency = (val) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);

        setStats([
          { title: "Total Kosan", value: kosanRes.data.length, icon: <Home size={24} />, color: "bg-blue-100 text-blue-600" },
          { title: "Penyewa", value: statsRes.data.totalPenyewa, icon: <Users size={24} />, color: "bg-green-100 text-green-600" },
          { title: "Pemilik Kos", value: statsRes.data.totalPemilikKos, icon: <Users size={24} />, color: "bg-yellow-100 text-yellow-600" },
          { title: "Pendapatan", value: formatCurrency(statsRes.data.totalPenjualan), icon: <LayoutDashboard size={24} />, color: "bg-purple-100 text-purple-600" },
        ]);

        if (financialRes.data && financialRes.data.monthlyRevenue) {
          setFinancialData(financialRes.data.monthlyRevenue);
        }
      } catch (err) {
        console.error("Fetch dashboard data error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);


  return (
    <div className="admin-layout">
      {/* Mobile Header */}
      <div className="admin-mobile-header">
        <div className="brand">
          <Home className="text-primary" />
          <span>RentEase Admin</span>
        </div>
        <button onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* New Sidebar Component */}
      <AdminSidebar isOpen={sidebarOpen} mobileToggle={setSidebarOpen} />

      {/* Main Content */}
      <main className="admin-main">
        <header className="content-header">
          <div>
            <h2 className="page-title">Dashboard Overview</h2>
            <p className="page-subtitle">Welcome back, Admin!</p>
          </div>
          {/* Removed Add Button from Dashboard, moved to AdminKosan */}
        </header>

        {/* Stats Grid */}
        <div className="stats-grid">
          {stats.map((stat, idx) => (
            <div className="stat-card" key={idx}>
              <div className={`stat-icon ${stat.color}`}>{stat.icon}</div>
              <div className="stat-info">
                <h3>{stat.title}</h3>
                <p>{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Revenue Analytics Chart (Mock) */}
        <section className="chart-section" style={{ marginTop: '2rem', background: 'white', padding: '2rem', borderRadius: '16px', border: '1px solid #e5e7eb' }}>
          <div className="section-head" style={{ marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#111827' }}>Statistik Pendapatan</h3>
            <select style={{ padding: '0.5rem', borderRadius: '8px', border: '1px solid #ddd' }}>
              <option>Tahun Ini</option>
              <option>Bulan Ini</option>
            </select>
          </div>

          <div className="chart-container" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '300px', gap: '1rem' }}>
            {financialData.length > 0 ? (
              financialData.map((d, i) => (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                  <div className="bar" style={{
                    width: '100%',
                    height: `${(d.revenue / (Math.max(...financialData.map(x => x.revenue)) || 1)) * 250}px`,
                    background: i === new Date().getMonth() ? '#1ba06e' : '#e5e7eb',
                    borderRadius: '4px 4px 0 0',
                    transition: 'all 0.3s'
                  }} title={`Bulan ${d.month}: Rp ${d.revenue.toLocaleString()}`}></div>
                  <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                    {['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'][d.month - 1]}
                  </span>
                </div>
              ))
            ) : (
              [65, 40, 75, 50, 85, 95, 80, 70, 60, 90, 100, 85].map((h, i) => (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                  <div className="bar" style={{
                    width: '100%',
                    height: `${h * 2.5}px`,
                    background: '#e5e7eb',
                    borderRadius: '4px 4px 0 0'
                  }}></div>
                  <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                    {['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'][i]}
                  </span>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
