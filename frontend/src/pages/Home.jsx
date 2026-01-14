import { useEffect, useState, useMemo } from "react";
import {
  MapPin,
  FileText,
  Calendar,
  X,
  Home as HomeIcon,
  Loader2,
  MessageCircle,
  ArrowUp
} from "lucide-react";
import api from "../services/api";
import "../styles/home.css";

// Components
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import KosanCard from "../components/KosanCard";
import AdSlider from "../components/AdSlider";
import Footer from "../components/Footer";
import HelpSection from "../components/HelpSection";

const formatCurrency = (value) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(value);
};

function ScrollTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisible = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', toggleVisible);
    return () => window.removeEventListener('scroll', toggleVisible);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!visible) return null;

  return (
    <button onClick={scrollToTop} className="float-btn scroll-top-btn" title="Kembali ke Atas">
      <ArrowUp size={24} />
    </button>
  );
}

export default function Home() {
  const [kosan, setKosan] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedKosan, setSelectedKosan] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchKosan = async () => {
      try {
        setLoading(true);
        const res = await api.get("/kosan");
        setKosan(res.data);
      } catch (error) {
        console.error("Failed to fetch kosan:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchKosan();
  }, []);

  // Just show first 9 items as recommendations
  const currentItems = useMemo(() => {
    return kosan.slice(0, 9);
  }, [kosan]);



  return (
    <div className="home-container">
      <Navbar />

      <Hero searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <AdSlider />

      {/* Main Content Area */}
      <main className="home-content" id="kosan-list">

        {/* Header Section: Title & Filter */}
        <div className="section-header-wrapper" id="recommendation-title">
          <h2 className="section-header-title">
            <span className="highlight-text">Rekomendasi</span> Pilihan
          </h2>
          {/* Filter removed from Home, only on Kamar page now */}
        </div>

        {loading ? (
          <div className="loading-state">
            <Loader2 className="animate-spin" size={48} />
            <p>Memuat rekomendasi kosan...</p>
          </div>
        ) : currentItems.length > 0 ? (
          <>
            <div className="kosan-grid">
              {currentItems.map((item) => (
                <KosanCard
                  key={item.id}
                  item={item}
                  onClick={setSelectedKosan}
                />
              ))}
            </div>

            {/* View More Button */}
            <div className="view-more-container" style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
              <a href="/kamar" className="nav-next" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                Lihat Selengkapnya &rarr;
              </a>
            </div>
          </>
        ) : (
          <div className="empty-state">
            <HomeIcon size={64} opacity={0.2} />
            <p>Belum ada data kosan.</p>
          </div>
        )}
      </main>

      <HelpSection />

      <Footer />

      {/* Floating Buttons */}
      <div className="floating-container">
        {/* Helper function to check scroll moved to separate component or inline here if simple */}
        <ScrollTopButton />

        <div className="wa-float-wrapper">
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="float-btn wa-btn"
            title="Chat WhatsApp"
          >
            <MessageCircle size={28} />
          </a>
        </div>
      </div>

      {/* Modal Detail (Can remain here for now) */}
      {selectedKosan && (
        <div className="modal-overlay" onClick={() => setSelectedKosan(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedKosan(null)}>
              <X />
            </button>

            <div className="modal-header-img">
              {selectedKosan.foto ? (
                <img
                  src={`http://localhost:5000/uploads/${selectedKosan.foto}`}
                  alt={selectedKosan.nama}
                  className="modal-image"
                />
              ) : (
                <div className="modal-image-placeholder">
                  <HomeIcon size={64} />
                </div>
              )}
            </div>

            <div className="modal-body">
              <div className="modal-title-section">
                <h2>{selectedKosan.nama}</h2>
                <span className="modal-price-tag">{formatCurrency(selectedKosan.harga)}/bln</span>
              </div>

              <div className="modal-details-grid">
                <div className="detail-item">
                  <MapPin size={20} />
                  <div>
                    <label>Lokasi</label>
                    <p>{selectedKosan.alamat}</p>
                  </div>
                </div>
                <div className="detail-item">
                  <HomeIcon size={20} />
                  <div>
                    <label>Tipe</label>
                    <p>{selectedKosan.jenis || "Campur"}</p>
                  </div>
                </div>
              </div>

              {selectedKosan.facilities && selectedKosan.facilities.length > 0 && (
                <div className="modal-facilities" style={{ marginTop: '1.5rem' }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '1rem' }}>Fasilitas</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '0.75rem' }}>
                    {selectedKosan.facilities.map((f, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#f9fafb', padding: '0.5rem', borderRadius: '8px', fontSize: '0.875rem' }}>
                        <span style={{ color: '#1ba06e' }}>✔</span>
                        <span>{f.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedKosan.deskripsi && (
                <div className="modal-description">
                  <div className="desc-header">
                    <FileText size={20} />
                    <h3>Deskripsi</h3>
                  </div>
                  <p>{selectedKosan.deskripsi}</p>
                </div>
              )}
            </div>

            <div className="modal-footer">
              <button className="close-btn" onClick={() => setSelectedKosan(null)}>Tutup</button>
              <button className="contact-btn">Hubungi Pemilik</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
