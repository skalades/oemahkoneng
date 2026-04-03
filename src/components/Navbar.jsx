import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <a href="#" className="logo">
          <span className="logo-text">Rest Oemah</span>
          <span className="logo-accent">Koneng</span>
        </a>

        <nav className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
          <a href="#hero" onClick={() => setMobileMenuOpen(false)}>Beranda</a>
          <a href="#facilities" onClick={() => setMobileMenuOpen(false)}>Fasilitas</a>
          <a href="#pricing" onClick={() => setMobileMenuOpen(false)}>Tipe Kamar</a>
          <a href="#gallery" onClick={() => setMobileMenuOpen(false)}>Galeri</a>
          
          <a 
            href="#contact" 
            className="btn btn-primary nav-cta"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Phone size={18} />
            <span>Hubungi Kami</span>
          </a>
        </nav>

        <button 
          className="mobile-toggle" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
