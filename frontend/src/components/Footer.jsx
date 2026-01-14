import React from 'react';
import '../styles/home.css';

export default function Footer() {
    return (
        <footer className="main-footer">
            <div className="footer-content">
                <div className="footer-column">
                    <h3>RentEase</h3>
                    <p>&copy; {new Date().getFullYear()} RentEase. All rights reserved.</p>
                </div>

                {/* Kategori Bantuan Links moved here */}
                <div className="footer-links-grid">
                    <div className="footer-link-group">
                        <h4>Promo Penyewa</h4>
                        <a href="#">Promo dan Voucher</a>
                        <a href="#">Promo Ngebut</a>
                    </div>

                    <div className="footer-link-group">
                        <h4>Akun Penyewa</h4>
                        <a href="#">Pendaftaran</a>
                        <a href="#">Pengaturan</a>
                        <a href="#">Verifikasi</a>
                        <a href="#">Keamanan Akun</a>
                        <a href="#">Penutupan Akun</a>
                    </div>

                    <div className="footer-link-group">
                        <h4>Produk Penyewa</h4>
                        <a href="#">Chat</a>
                        <a href="#">Pengajuan Sewa</a>
                        <a href="#">Bayar Kos</a>
                        <a href="#">RentEasePoin</a>
                        <a href="#">Singgahsini+</a>
                    </div>

                    
                </div>
            </div>
        </footer>
    );
}
