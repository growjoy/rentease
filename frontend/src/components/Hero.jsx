import React from 'react';
import { Search, Home as HomeIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import '../styles/home.css';

export default function Hero({ searchTerm, setSearchTerm }) {
    const navigate = useNavigate();

    const handleSearch = () => {
        if (searchTerm.trim()) {
            navigate(`/kamar?q=${encodeURIComponent(searchTerm)}`);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    return (
        <header className="hero-section">
            <div className="hero-content">
                <h1 className="hero-title">Mau cari kos?</h1>
                <p className="hero-subtitle">Dapatkan infonya dan langsung sewa di RentEase.</p>

                <div className="hero-search-wrapper">
                    <div className="search-input-group">
                        <Search className="search-icon-input" size={20} />
                        <input
                            type="text"
                            placeholder="Masukan nama lokasi/area/alamat"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            onKeyPress={handleKeyPress}
                        />
                    </div>
                    <button className="search-button" onClick={handleSearch}>Cari</button>
                </div>
            </div>

            <div className="hero-illustration">
                <div className="hero-icon-wrapper">
                    <HomeIcon size={120} strokeWidth={1} />
                </div>
            </div>
        </header>
    );
}
