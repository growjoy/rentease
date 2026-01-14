import React, { useState, useEffect } from "react";
import {
    Plus, Trash2, X, List, Wifi, Car, Utensils, Tv,
    Wind, Droplet, Coffee, MoreHorizontal, Check
} from "lucide-react";
import api from "../services/api";
import "../styles/admin.css";
import AdminSidebar from "../components/AdminSidebar";

// Predefined icons available for selection
const AVAILABLE_ICONS = [
    { name: "Wifi", component: <Wifi size={24} /> },
    { name: "Car", component: <Car size={24} /> },
    { name: "Utensils", component: <Utensils size={24} /> },
    { name: "Tv", component: <Tv size={24} /> },
    { name: "Wind", component: <Wind size={24} /> }, // AC
    { name: "Droplet", component: <Droplet size={24} /> }, // Water
    { name: "Coffee", component: <Coffee size={24} /> },
    { name: "List", component: <List size={24} /> },
    // Add more as needed
];

export default function AdminFasilitas() {
    const [fasilitas, setFasilitas] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState({ nama_fasilitas: "", icon: "Wifi" });
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const res = await api.get("/fasilitas");
            setFasilitas(res.data);
        } catch (error) {
            console.error(error);
        }
    };

    const submit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            await api.post("/fasilitas", form);
            setShowModal(false);
            setForm({ nama_fasilitas: "", icon: "Wifi" });
            fetchData();
            alert("Fasilitas berhasil ditambahkan");
        } catch (error) {
            alert("Gagal menambahkan");
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm("Hapus fasilitas ini?")) return;
        try {
            await api.delete(`/fasilitas/${id}`);
            fetchData();
        } catch (error) {
            alert("Gagal menghapus");
        }
    };

    const getIconComponent = (iconName) => {
        const iconObj = AVAILABLE_ICONS.find(i => i.name === iconName);
        return iconObj ? iconObj.component : <List size={24} />;
    };

    return (
        <div className="admin-layout">
            <AdminWrapper content={
                <>
                    <div className="content-header-row">
                        <div className="header-title-group">
                            <h2 className="page-title">Master Fasilitas</h2>
                            <p className="page-subtitle">Kelola daftar fasilitas dan icon</p>
                        </div>
                        <button className="add-btn-primary" onClick={() => setShowModal(true)}>
                            <Plus size={20} /> Tambah Fasilitas
                        </button>
                    </div>

                    <div className="admin-grid-container" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))' }}>
                        {fasilitas.map(item => (
                            <div key={item.id} className="admin-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', textAlign: 'center' }}>
                                <div style={{ padding: '1rem', background: '#e8f5e9', borderRadius: '50%', color: '#1b5e20' }}>
                                    {getIconComponent(item.icon)}
                                </div>
                                <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{item.nama_fasilitas}</h3>
                                <button onClick={() => handleDelete(item.id)} className="btn-action delete" style={{ width: '100%', marginTop: 'auto' }}>
                                    <Trash2 size={16} /> Hapus
                                </button>
                            </div>
                        ))}
                    </div>
                </>
            } />

            {showModal && (
                <div className="admin-modal-overlay">
                    <div className="admin-modal" style={{ maxWidth: '500px' }}>
                        <div className="admin-modal-header">
                            <h3>Tambah Fasilitas</h3>
                            <button onClick={() => setShowModal(false)}><X size={20} /></button>
                        </div>
                        <form onSubmit={submit} className="admin-modal-body">
                            <div className="form-group">
                                <label>Nama Fasilitas</label>
                                <input
                                    className="form-input"
                                    value={form.nama_fasilitas}
                                    onChange={e => setForm({ ...form, nama_fasilitas: e.target.value })}
                                    required
                                    placeholder="Contoh: Free WiFi"
                                />
                            </div>

                            <div className="form-group">
                                <label>Pilih Icon</label>
                                <div className="icon-grid-picker">
                                    {AVAILABLE_ICONS.map(icon => (
                                        <div
                                            key={icon.name}
                                            className={`icon-option ${form.icon === icon.name ? 'selected' : ''}`}
                                            onClick={() => setForm({ ...form, icon: icon.name })}
                                        >
                                            {icon.component}
                                            <span>{icon.name}</span>
                                            {form.icon === icon.name && <div className="selected-check"><Check size={12} /></div>}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="form-actions-modal">
                                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Batal</button>
                                <button type="submit" disabled={isLoading} className="btn-primary">Simpan</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

function AdminWrapper({ content }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    return (
        <>
            <div className="admin-mobile-header">
                <div className="brand"><span>RentEase Admin</span></div>
                <button onClick={() => setSidebarOpen(!sidebarOpen)}><List /></button>
            </div>
            <AdminSidebar isOpen={sidebarOpen} mobileToggle={setSidebarOpen} />
            <div className="admin-main">{content}</div>
        </>
    )
}
