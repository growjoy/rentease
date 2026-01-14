import { useEffect, useState } from "react";
import api from "../services/api";
import AdminSidebar from "../components/AdminSidebar";
import { Plus, Search, Edit, Trash2, X, MapPin, DollarSign, Image as ImageIcon, Check } from "lucide-react";
import "../styles/admin.css";

export default function AdminKosan() {
  const [kosan, setKosan] = useState([]);
  const [fasilitasOptions, setFasilitasOptions] = useState([]); // Master data
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    nama: "",
    alamat: "",
    harga: "",
    deskripsi: "",
    jenis: "Campur",
    facilities: [], // Stored as [1, 2, 3] ID array
    whatsapp: "",
    foto: null,
  });
  const [editId, setEditId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Filter based on search
  const filteredKosan = kosan.filter(item =>
    item.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.alamat.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Load data
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [resKosan, resFasilitas] = await Promise.all([
        api.get("/kosan"),
        api.get("/admin/facilities")
      ]);
      setKosan(resKosan.data);
      setFasilitasOptions(resFasilitas.data);
    } catch (error) {
      console.error("Failed to load data:", error);
    }
  };

  const toggleFasilitas = (id) => {
    let current = [...form.facilities];
    if (current.includes(id)) {
      current = current.filter(item => item !== id);
    } else {
      current.push(id);
    }
    setForm({ ...form, facilities: current });
  };

  const openModal = (item = null) => {
    if (item) {
      setEditId(item.id);
      setForm({
        nama: item.nama,
        alamat: item.alamat,
        harga: item.harga,
        deskripsi: item.deskripsi,
        jenis: item.jenis || "Campur",
        facilities: item.facilities ? item.facilities.map(f => f.id) : [],
        whatsapp: item.whatsapp || "",
        foto: null
      });
      setPreviewImage(item.foto ? `http://localhost:5000/uploads/${item.foto}` : null);
    } else {
      setEditId(null);
      setForm({ nama: "", alamat: "", harga: "", deskripsi: "", jenis: "Campur", facilities: [], whatsapp: "", foto: null });
      setPreviewImage(null);
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditId(null);
    setForm({ nama: "", alamat: "", harga: "", deskripsi: "", jenis: "Campur", fasilitas: "", whatsapp: "", foto: null });
    setPreviewImage(null);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm({ ...form, foto: file });
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.nama || !form.alamat || !form.harga) {
      alert("Wajib diisi!");
      return;
    }

    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append("nama", form.nama);
      formData.append("alamat", form.alamat);
      formData.append("harga", form.harga);
      formData.append("deskripsi", form.deskripsi);
      formData.append("jenis", form.jenis);
      // Append each facility ID individually for multi-value support in backend
      form.facilities.forEach(id => formData.append("facilities[]", id));
      formData.append("whatsapp", form.whatsapp);
      if (form.foto) formData.append("foto", form.foto);

      if (editId) {
        await api.put(`/kosan/${editId}`, formData, { headers: { "Content-Type": "multipart/form-data" } });
      } else {
        await api.post("/kosan", formData, { headers: { "Content-Type": "multipart/form-data" } });
      }

      closeModal();
      fetchData();
      alert(`Berhasil ${editId ? "diupdate" : "ditambahkan"}!`);
    } catch (error) {
      console.error(error);
      alert("Gagal menyimpan.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Hapus data ini?")) return;
    try {
      await api.delete(`/kosan/${id}`);
      fetchData();
    } catch (error) {
      alert("Gagal menghapus");
    }
  };

  return (
    <div className="admin-layout">
      {/* Sidebar logic handled inside component, but we need state for mobile toggle if strictly following layout */}
      {/* Ideally AdminSidebar should be smart or context-aware, but for now assuming it handles itself or layout prop */}
      {/* Fixing strict layout adherence: The user's AdminDashboard passed props. I'll define a local state for sidebar */}
      <AdminWrapper content={
        <>
          <div className="content-header-row">
            <div className="header-title-group">
              <h2 className="page-title">Kelola Kosan</h2>
              <p className="page-subtitle">Atur daftar kamar kosan anda di sini</p>
            </div>

            <div className="header-actions-group">
              <div className="admin-search-box">
                <Search size={18} className="search-icon" />
                <input
                  type="text"
                  placeholder="Cari nama atau lokasi..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button className="add-btn-primary" onClick={() => openModal()}>
                <Plus size={20} /> Tambah Kosan
              </button>
            </div>
          </div>

          <div className="admin-grid-container">
            {filteredKosan.length === 0 ? (
              <div className="empty-state-admin">
                <p>Tidak ada data kosan yang ditemukan.</p>
              </div>
            ) : (
              filteredKosan.map((item) => (
                <div key={item.id} className="admin-kosan-card">
                  <div className="card-img-top">
                    {item.foto ? (
                      <img src={`http://localhost:5000/uploads/${item.foto}`} alt={item.nama} />
                    ) : (
                      <div className="placeholder-img"><ImageIcon size={40} /></div>
                    )}
                    <div className="card-badge">Tersedia</div>
                  </div>
                  <div className="card-body">
                    <h3 className="card-title">{item.nama}</h3>
                    <div className="card-info-row">
                      <MapPin size={14} />
                      <span>{item.alamat}</span>
                    </div>
                    <div className="card-price">
                      Rp {Number(item.harga).toLocaleString()}<span>/bulan</span>
                    </div>
                  </div>
                  <div className="card-actions">
                    <button onClick={() => openModal(item)} className="btn-action edit">
                      <Edit size={16} /> Edit
                    </button>
                    <button onClick={() => handleDelete(item.id)} className="btn-action delete">
                      <Trash2 size={16} /> Hapus
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </>
      } />

      {/* MODAL POPUP */}
      {showModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h3>{editId ? "Edit Kosan" : "Tambah Kosan Baru"}</h3>
              <button onClick={closeModal}><X size={20} /></button>
            </div>
            <form onSubmit={submit} className="admin-modal-body">
              <div className="form-group">
                <label>Nama Kosan</label>
                <input className="form-input" value={form.nama} onChange={e => setForm({ ...form, nama: e.target.value })} placeholder="Contoh: Kost Melati" required />
              </div>

              <div className="form-row">
                <div className="form-group half">
                  <label>Harga (Rp)</label>
                  <div className="input-icon-wrapper">
                    <DollarSign size={16} />
                    <input type="number" className="form-input" value={form.harga} onChange={e => setForm({ ...form, harga: e.target.value })} placeholder="0" required />
                  </div>
                </div>
                <div className="form-group half">
                  <label>Foto Kosan</label>
                  <div className="custom-file-upload">
                    <input
                      type="file"
                      id="file-upload"
                      className="hidden-file-input"
                      onChange={handleFileChange}
                      accept="image/*"
                    />
                    <label htmlFor="file-upload" className="upload-label">
                      <ImageIcon size={24} className="upload-icon" />
                      <span>{previewImage ? "Ganti Foto" : "Upload Foto"}</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group half">
                  <label>Jenis Kosan</label>
                  <select className="form-input" value={form.jenis} onChange={e => setForm({ ...form, jenis: e.target.value })}>
                    <option value="Campur">Campur</option>
                    <option value="Putra">Putra</option>
                    <option value="Putri">Putri</option>
                  </select>
                </div>
                <div className="form-group half">
                  <label>WhatsApp Owner</label>
                  <div className="input-icon-wrapper">
                    <input
                      type="text"
                      className="form-input"
                      value={form.whatsapp}
                      onChange={e => setForm({ ...form, whatsapp: e.target.value })}
                      placeholder="628123456789"
                      style={{ paddingLeft: '1rem' }}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label>Fasilitas Utama</label>
                <div className="fasilitas-selector-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '0.75rem', marginTop: '0.5rem' }}>
                  {fasilitasOptions.map(opt => (
                    <div
                      key={opt.id}
                      onClick={() => toggleFasilitas(opt.id)}
                      className={`fasilitas-option-card ${form.facilities.includes(opt.id) ? 'selected' : ''}`}
                      style={{
                        padding: '0.75rem',
                        border: '1px solid #e5e7eb',
                        borderRadius: '10px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        background: form.facilities.includes(opt.id) ? '#f0fdf4' : 'white',
                        borderColor: form.facilities.includes(opt.id) ? '#1ba06e' : '#e5e7eb',
                        color: form.facilities.includes(opt.id) ? '#15803d' : '#6b7280',
                        transition: 'all 0.2s'
                      }}
                    >
                      <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>{opt.name}</span>
                      {form.facilities.includes(opt.id) && <Check size={16} style={{ marginLeft: 'auto' }} />}
                    </div>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label>Alamat Lengkap</label>
                <textarea className="form-textarea" rows="2" value={form.alamat} onChange={e => setForm({ ...form, alamat: e.target.value })} required />
              </div>

              <div className="form-group">
                <label>Deskripsi Tambahan</label>
                <textarea className="form-textarea" rows="3" value={form.deskripsi} onChange={e => setForm({ ...form, deskripsi: e.target.value })} />
              </div>

              {previewImage && (
                <div className="image-preview-box">
                  <img src={previewImage} alt="Preview" />
                </div>
              )}

              <div className="form-actions-modal">
                <button type="button" onClick={closeModal} className="btn-secondary">Batal</button>
                <button type="submit" disabled={isLoading} className="btn-primary">
                  {isLoading ? "Menyimpan..." : "Simpan Data"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// Helper wrapper to handle sidebar toggling state locally if needed, 
// or simply reuse the structure from Dashboard.
// To keep it simple and consistent with AdminDashboard structure:
function AdminWrapper({ content }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <>
      <div className="admin-mobile-header">
        <div className="brand">
          <span>RentEase Admin</span>
        </div>
        <button onClick={() => setSidebarOpen(!sidebarOpen)}>
          <X />
          {/* Simplified toggle for this snippet, real one uses Menu/X logic */}
        </button>
      </div>
      <AdminSidebar isOpen={sidebarOpen} mobileToggle={setSidebarOpen} />
      <div className="admin-main">
        {content}
      </div>
    </>
  )
}