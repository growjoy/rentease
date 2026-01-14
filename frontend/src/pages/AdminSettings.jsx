import React, { useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import { User, Lock, Bell, Menu, X, Save, Shield } from "lucide-react";
import "../styles/admin.css";

export default function AdminSettings() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [activeTab, setActiveTab] = useState("profile");

    return (
        <div className="admin-layout">
            {/* Mobile Header */}
            <div className="admin-mobile-header">
                <div className="brand">
                    <User className="text-primary" />
                    <span>Pengaturan</span>
                </div>
                <button onClick={() => setSidebarOpen(!sidebarOpen)}>
                    {sidebarOpen ? <X /> : <Menu />}
                </button>
            </div>

            <AdminSidebar isOpen={sidebarOpen} mobileToggle={setSidebarOpen} />

            <main className="admin-main">
                <header className="content-header">
                    <div>
                        <h2 className="page-title">Pengaturan Akun</h2>
                        <p className="page-subtitle">Kelola profil dan preferensi sistem</p>
                    </div>
                </header>

                <div className="settings-container" style={{ background: 'white', borderRadius: '16px', border: '1px solid #e5e7eb', overflow: 'hidden' }}>

                    {/* Tabs */}
                    <div className="settings-tabs" style={{ display: 'flex', borderBottom: '1px solid #e5e7eb', padding: '0 1rem' }}>
                        <button
                            onClick={() => setActiveTab("profile")}
                            style={{ padding: '1rem 1.5rem', background: 'none', border: 'none', borderBottom: activeTab === 'profile' ? '3px solid #1ba06e' : '3px solid transparent', fontWeight: activeTab === 'profile' ? '700' : '500', color: activeTab === 'profile' ? '#1ba06e' : '#6b7280', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                        >
                            <User size={18} /> Profil
                        </button>
                        <button
                            onClick={() => setActiveTab("security")}
                            style={{ padding: '1rem 1.5rem', background: 'none', border: 'none', borderBottom: activeTab === 'security' ? '3px solid #1ba06e' : '3px solid transparent', fontWeight: activeTab === 'security' ? '700' : '500', color: activeTab === 'security' ? '#1ba06e' : '#6b7280', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                        >
                            <Lock size={18} /> Keamanan
                        </button>
                        <button
                            onClick={() => setActiveTab("users")}
                            style={{ padding: '1rem 1.5rem', background: 'none', border: 'none', borderBottom: activeTab === 'users' ? '3px solid #1ba06e' : '3px solid transparent', fontWeight: activeTab === 'security' ? '700' : '500', color: activeTab === 'users' ? '#1ba06e' : '#6b7280', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                        >
                            <Shield size={18} /> Pengguna
                        </button>
                    </div>

                    <div className="settings-content" style={{ padding: '2rem' }}>

                        {activeTab === 'profile' && (
                            <div className="form-section">
                                <div className="form-group">
                                    <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>Nama Lengkap</label>
                                    <input type="text" className="form-input" defaultValue="Admin RentEase" />
                                </div>
                                <div className="form-group">
                                    <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>Email</label>
                                    <input type="email" className="form-input" defaultValue="admin@rentease.com" />
                                </div>
                                <button className="btn-primary" style={{ marginTop: '1rem' }}><Save size={18} style={{ marginRight: '0.5rem' }} /> Simpan Perubahan</button>
                            </div>
                        )}

                        {activeTab === 'security' && (
                            <div className="form-section">
                                <div className="form-group">
                                    <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>Password Lama</label>
                                    <input type="password" className="form-input" />
                                </div>
                                <div className="form-group">
                                    <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>Password Baru</label>
                                    <input type="password" className="form-input" />
                                </div>
                                <button className="btn-primary" style={{ marginTop: '1rem' }}>Update Password</button>
                            </div>
                        )}

                        {activeTab === 'users' && (
                            <div className="users-section">
                                <div style={{ padding: '1rem', background: '#f9fafb', borderRadius: '8px', border: '1px solid #e5e7eb', marginBottom: '1rem' }}>
                                    <h4 style={{ margin: '0 0 0.5rem 0' }}>Super Admin</h4>
                                    <p style={{ margin: 0, fontSize: '0.9rem', color: '#6b7280' }}>Dapat mengakses semua fitur.</p>
                                </div>
                                <button className="btn-secondary">Tambah Pengguna Baru</button>
                            </div>
                        )}

                    </div>
                </div>
            </main>
        </div>
    );
}
