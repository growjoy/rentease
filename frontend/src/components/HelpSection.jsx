import React, { useState } from 'react';
import { HelpCircle, User, CreditCard, MessageCircle, Shield, Briefcase, Info } from 'lucide-react';
import '../styles/home.css';

export default function HelpSection() {
    const [activeTab, setActiveTab] = useState('info'); // Default to info for About section

    return (
        <section className="help-section" id="about">
            <div className="help-container">
                <h2 className="about-title">Tentang RentEase</h2>

                {/* Tabs */}
                <div className="help-tabs">
                    <button
                        className={`help-tab ${activeTab === 'penyewa' ? 'active' : ''}`}
                        onClick={() => setActiveTab('penyewa')}
                    >
                        Penyewa Kos
                    </button>
                    <button
                        className={`help-tab ${activeTab === 'pemilik' ? 'active' : ''}`}
                        onClick={() => setActiveTab('pemilik')}
                    >
                        Pemilik Kos
                    </button>
                    <button
                        className={`help-tab ${activeTab === 'info' ? 'active' : ''}`}
                        onClick={() => setActiveTab('info')}
                    >
                        Info Umum
                    </button>
                </div>

                {/* --- PENYEWA CONTENT --- */}
                {activeTab === 'penyewa' && (
                    <div className="help-content">
                        <h3 className="section-title">Paling Sering Dicari (Penyewa)</h3>
                        <div className="faq-grid">
                            <div className="faq-item">
                                <HelpCircle className="faq-icon" size={24} />
                                <div className="faq-text">
                                    <h4>Sewa Kos</h4>
                                    <p>Bagaimana cara ajukan sewa di RentEase?</p>
                                    <a href="#">Selengkapnya</a>
                                </div>
                            </div>
                            <div className="faq-item">
                                <CreditCard className="faq-icon" size={24} />
                                <div className="faq-text">
                                    <h4>Pembayaran</h4>
                                    <p>Bagaimana cara mengajukan refund?</p>
                                    <a href="#">Selengkapnya</a>
                                </div>
                            </div>
                            <div className="faq-item">
                                <MessageCircle className="faq-icon" size={24} />
                                <div className="faq-text">
                                    <h4>Chat</h4>
                                    <p>Mengapa chat dengan pemilik hilang?</p>
                                    <a href="#">Selengkapnya</a>
                                </div>
                            </div>
                            <div className="faq-item">
                                <User className="faq-icon" size={24} />
                                <div className="faq-text">
                                    <h4>Akun</h4>
                                    <p>Lupa password akun penyewa?</p>
                                    <a href="#">Selengkapnya</a>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* --- PEMILIK CONTENT (NEW) --- */}
                {activeTab === 'pemilik' && (
                    <div className="help-content">
                        <h3 className="section-title">Paling Sering Dicari (Pemilik)</h3>
                        <div className="faq-grid">
                            <div className="faq-item">
                                <Briefcase className="faq-icon" size={24} />
                                <div className="faq-text">
                                    <h4>Kelola Kos</h4>
                                    <p>Bagaimana cara mendaftarkan kos baru?</p>
                                    <a href="#">Selengkapnya</a>
                                </div>
                            </div>
                            <div className="faq-item">
                                <CreditCard className="faq-icon" size={24} />
                                <div className="faq-text">
                                    <h4>Pencairan Dana</h4>
                                    <p>Kapan dana sewa masuk ke rekening saya?</p>
                                    <a href="#">Selengkapnya</a>
                                </div>
                            </div>
                            <div className="faq-item">
                                <Shield className="faq-icon" size={24} />
                                <div className="faq-text">
                                    <h4>Verifikasi</h4>
                                    <p>Syarat dokumen untuk verifikasi pemilik?</p>
                                    <a href="#">Selengkapnya</a>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* --- INFO UMUM CONTENT (NEW) --- */}
                {activeTab === 'info' && (
                    <div className="help-content">
                        <h3 className="section-title">Informasi Umum</h3>
                        <div className="faq-grid">
                            <div className="faq-item">
                                <Info className="faq-icon" size={24} />
                                <div className="faq-text">
                                    <h4>Tentang RentEase</h4>
                                    <p>Platform pencarian kos #1 di Indonesia.</p>
                                    <a href="#">Selengkapnya</a>
                                </div>
                            </div>
                            <div className="faq-item">
                                <Shield className="faq-icon" size={24} />
                                <div className="faq-text">
                                    <h4>Kebijakan Privasi</h4>
                                    <p>Bagaimana kami melindungi data Anda.</p>
                                    <a href="#">Selengkapnya</a>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}

function MapPinIcon({ size, className }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <path d="M20 10c0 6-9 13-9 13s-9-7-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
        </svg>
    );
}
