import React, { useState, useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Loader2, Home as HomeIcon, Search, SlidersHorizontal } from "lucide-react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import KosanCard from "../components/KosanCard";
import "../styles/home.css";

function useQuery() {
    const { search } = useLocation();
    return useMemo(() => new URLSearchParams(search), [search]);
}

export default function Kamar() {
    const [kosan, setKosan] = useState([]);
    const [loading, setLoading] = useState(true);

    const query = useQuery();
    const initialSearch = query.get("q") || "";
    const [searchTerm, setSearchTerm] = useState(initialSearch);

    // Filter States
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 9;

    const navigate = useNavigate();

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

    // Sync Search Input with URL if URL changes (optional, but good for back button)
    useEffect(() => {
        setSearchTerm(query.get("q") || "");
    }, [query]);

    // Update URL when search term changes (Debounced ideally, but simple for now)
    // or just filter locally. Let's filter locally but allow initial URL param.

    const filteredKosan = useMemo(() => {
        return kosan.filter((item) => {
            const matchSearch = item.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.alamat.toLowerCase().includes(searchTerm.toLowerCase());

            const price = item.harga;
            const min = minPrice ? parseInt(minPrice) : 0;
            const max = maxPrice ? parseInt(maxPrice) : Infinity;
            const matchPrice = price >= min && price <= max;

            return matchSearch && matchPrice;
        });
    }, [kosan, searchTerm, minPrice, maxPrice]);

    const totalPages = Math.ceil(filteredKosan.length / itemsPerPage);
    const currentItems = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage;
        return filteredKosan.slice(start, start + itemsPerPage);
    }, [filteredKosan, currentPage]);

    const handleKosanClick = (item) => {
        // For now, maybe open modal or go to detail. 
        // Since User didn't specify 'Detail Page', we'll keep the Modal logic or just logs.
        // Re-using the logic from Home might require copying the Modal or making it a component.
        // For this step, I'll pass a placeholder or copy the modal state if needed.
        // We will assume a simple navigate or re-implement modal if requested.
        // UPDATE: User asked to "pisahkan halaman kamar", implying standard navigation.
        // But for the modal, let's keep it simple or bring the modal code here too.
        console.log("Clicked", item);
    };

    return (
        <div className="home-container">
            <Navbar />

            <main className="home-content" style={{ marginTop: '2rem' }}>
                <div className="search-header-container" style={{ marginBottom: '3rem' }}>
                    <h1 className="hero-title" style={{ fontSize: '2.5rem', textAlign: 'center' }}>
                        Temukan <span className="highlight-text">Kosan Impianmu</span>
                    </h1>

                    {/* Custom Search Bar for Kamar Page */}
                    <div className="hero-search-wrapper" style={{ margin: '0 auto' }}>
                        <div className="search-input-group">
                            <Search className="search-icon-input" size={20} />
                            <input
                                type="text"
                                placeholder="Cari lokasi atau nama kosan..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="header-filter-group" style={{ justifyContent: 'center', marginTop: '1.5rem' }}>
                        <div className="filter-inputs">
                            <span className="filter-label" style={{ marginRight: '0.5rem' }}>Harga:</span>
                            <input
                                type="number"
                                placeholder="Min"
                                className="filter-input-small"
                                value={minPrice}
                                onChange={(e) => setMinPrice(e.target.value)}
                            />
                            <span className="separator">-</span>
                            <input
                                type="number"
                                placeholder="Max"
                                className="filter-input-small"
                                value={maxPrice}
                                onChange={(e) => setMaxPrice(e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="loading-state">
                        <Loader2 className="animate-spin" size={48} />
                        <p>Memuat data kosan...</p>
                    </div>
                ) : currentItems.length > 0 ? (
                    <>
                        <div className="kosan-grid">
                            {currentItems.map((item) => (
                                <KosanCard
                                    key={item.id}
                                    item={item}
                                    onClick={handleKosanClick} // We might need to lift Modal to a global component or Context to share it
                                />
                            ))}
                        </div>

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div className="pagination">
                                <button
                                    className="page-btn nav-prev"
                                    disabled={currentPage === 1}
                                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                >
                                    &larr;
                                </button>
                                <span className="page-info">{currentPage} / {totalPages}</span>
                                <button
                                    className="page-btn nav-next"
                                    disabled={currentPage === totalPages}
                                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                >
                                    Lihat Selanjutnya &rarr;
                                </button>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="empty-state">
                        <HomeIcon size={64} opacity={0.2} />
                        <p>Tidak ada kosan ditemukan untuk pencarian ini.</p>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
}
