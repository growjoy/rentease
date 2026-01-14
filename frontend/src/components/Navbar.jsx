import React, { useState, useEffect } from 'react';
import { Home as HomeIcon } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/home.css';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isActive = (path) => location.pathname === path ? 'active' : '';

    return (
        <nav className={`main-nav ${scrolled ? 'scrolled' : ''}`}>
            <Link to="/" className="nav-brand">
                <HomeIcon className="brand-icon" size={28} />
                <span className="brand-name">RentEase</span>
            </Link>
            <div className="nav-links">
                <Link to="/" className={`nav-item ${isActive('/')}`}>Home</Link>
                <Link to="/kamar" className={`nav-item ${isActive('/kamar')}`}>Kamar</Link>
                <a href="/#about" className="nav-item">About</a>
            </div>
        </nav>
    );
}
