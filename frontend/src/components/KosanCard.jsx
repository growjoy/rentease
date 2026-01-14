import React from 'react';
import { MapPin, Eye, ArrowRight, ChevronRight, ChevronLeft } from "lucide-react";
import { Home as HomeIcon } from "lucide-react";
import "../styles/home.css";

const formatCurrency = (value) => {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(value);
};

export default function KosanCard({ item, onClick }) {
    return (
        <div className="kosan-card" onClick={() => onClick(item)}>
            <div className="kosan-image-wrapper">
                {item.foto ? (
                    <img
                        src={`http://localhost:5000/uploads/${item.foto}`}
                        alt={item.nama}
                        className="kosan-image"
                    />
                ) : (
                    <div className="kosan-image-placeholder" style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#f3f4f6', color: '#9ca3af' }}>
                        <HomeIcon size={48} />
                    </div>
                )}

                <span className="card-tag">Tersedia</span>

                {/* Simulated Image Nav Arrows */}
                <button className="img-nav-arrow start" onClick={(e) => e.stopPropagation()} title="Gambar Sebelumnya">
                    <ChevronLeft size={16} />
                </button>
                <button className="img-nav-arrow end" onClick={(e) => e.stopPropagation()} title="Gambar Selanjutnya">
                    <ChevronRight size={16} />
                </button>
            </div>

            <div className="kosan-content">
                <div className="card-tags-row">
                    <div className="tag-group">
                        <span className="tag-gender">{item.jenis || "Campur"}</span>
                    </div>
                    <div className="tag-rating">
                        <span>★ 4.8</span>
                    </div>
                </div>

                <h3 className="kosan-name">{item.nama}</h3>
                <div className="kosan-location">
                    <MapPin size={14} />
                    {item.alamat}
                </div>

                <div className="kosan-price-section">
                    <div className="final-price">
                        {formatCurrency(item.harga)}
                        <span className="price-period">/bulan</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
