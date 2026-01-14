import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { User, Mail, Phone, MapPin, Camera, Save, LogOut, ArrowLeft } from 'lucide-react';
import '../styles/home.css';

export default function Profile() {
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: "John Doe",
        email: "johndoe@example.com",
        phone: "081234567890",
        address: "Jl. Margonda Raya No. 123, Depok"
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsEditing(false);
        // Simulate API Call
        alert("Profil berhasil diperbarui!");
    };

    return (
        <div className="home-container">
            <Navbar />

            <main className="home-content" style={{ paddingTop: '3rem' }}>
                <div className="profile-container" style={{ maxWidth: '800px', margin: '0 auto' }}>

                    <div className="section-header-wrapper">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <a href="/" style={{ color: 'var(--text-main)' }}><ArrowLeft /></a>
                            <h2 className="section-header-title">Profil <span className="highlight-text">Saya</span></h2>
                        </div>
                    </div>

                    <div className="profile-card kosan-card" style={{ padding: '2rem', cursor: 'default', transform: 'none' }}>
                        <div className="profile-header" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '2rem' }}>
                            <div className="profile-avatar-wrapper" style={{ position: 'relative', marginBottom: '1rem' }}>
                                <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: '#e8f5e9', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1ba06e', border: '4px solid white', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.08)' }}>
                                    <User size={60} />
                                </div>
                                <button style={{ position: 'absolute', bottom: '0', right: '0', background: '#1ba06e', border: 'none', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', cursor: 'pointer', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                                    <Camera size={18} />
                                </button>
                            </div>
                            <h3 style={{ margin: '0', fontSize: '1.5rem', fontWeight: '700' }}>{formData.name}</h3>
                            <p style={{ color: '#6b7280', margin: '0.25rem 0' }}>Penyewa</p>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>

                                <div className="form-group">
                                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', color: '#6b7280', marginBottom: '0.5rem' }}>Nama Lengkap</label>
                                    <div className="input-with-icon" style={{ position: 'relative' }}>
                                        <User size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            disabled={!isEditing}
                                            style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 3rem', borderRadius: '10px', border: '1px solid #e5e7eb', outline: 'none', background: isEditing ? 'white' : '#f9fafb', color: '#111827', fontWeight: '500' }}
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', color: '#6b7280', marginBottom: '0.5rem' }}>Email</label>
                                    <div className="input-with-icon" style={{ position: 'relative' }}>
                                        <Mail size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            disabled={!isEditing}
                                            style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 3rem', borderRadius: '10px', border: '1px solid #e5e7eb', outline: 'none', background: isEditing ? 'white' : '#f9fafb', color: '#111827', fontWeight: '500' }}
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', color: '#6b7280', marginBottom: '0.5rem' }}>Nomor Telepon</label>
                                    <div className="input-with-icon" style={{ position: 'relative' }}>
                                        <Phone size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            disabled={!isEditing}
                                            style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 3rem', borderRadius: '10px', border: '1px solid #e5e7eb', outline: 'none', background: isEditing ? 'white' : '#f9fafb', color: '#111827', fontWeight: '500' }}
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', color: '#6b7280', marginBottom: '0.5rem' }}>Alamat</label>
                                    <div className="input-with-icon" style={{ position: 'relative' }}>
                                        <MapPin size={20} style={{ position: 'absolute', left: '1rem', top: '1rem', color: '#9ca3af' }} />
                                        <textarea
                                            name="address"
                                            value={formData.address}
                                            onChange={handleChange}
                                            disabled={!isEditing}
                                            rows="3"
                                            style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 3rem', borderRadius: '10px', border: '1px solid #e5e7eb', outline: 'none', background: isEditing ? 'white' : '#f9fafb', color: '#111827', fontWeight: '500', fontFamily: 'inherit', resize: 'vertical' }}
                                        />
                                    </div>
                                </div>

                                <div className="form-actions" style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                                    {isEditing ? (
                                        <>
                                            <button type="button" onClick={() => setIsEditing(false)} style={{ flex: 1, padding: '0.8rem', borderRadius: '10px', border: '1px solid #e5e7eb', background: 'white', fontWeight: '600', cursor: 'pointer' }}>Batal</button>
                                            <button type="submit" style={{ flex: 1, padding: '0.8rem', borderRadius: '10px', border: 'none', background: '#1ba06e', color: 'white', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                                <Save size={18} /> Simpan
                                            </button>
                                        </>
                                    ) : (
                                        <button type="button" onClick={() => setIsEditing(true)} style={{ flex: 1, padding: '0.8rem', borderRadius: '10px', border: '1px solid #1ba06e', background: '#e8f5e9', color: '#1ba06e', fontWeight: '700', cursor: 'pointer' }}>
                                            Edit Profil
                                        </button>
                                    )}
                                </div>

                            </div>
                        </form>

                        {!isEditing && (
                            <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid #e5e7eb' }}>
                                <button style={{ width: '100%', padding: '0.8rem', borderRadius: '10px', border: '1px solid #fee2e2', background: '#fef2f2', color: '#ef4444', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                    <LogOut size={18} /> Keluar dari Akun
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
