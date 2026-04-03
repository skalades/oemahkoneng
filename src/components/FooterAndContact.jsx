import React from 'react';
import { MapPin, Phone } from 'lucide-react';
import './FooterAndContact.css';

const FooterAndContact = () => {
  return (
    <footer id="contact" className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <a href="#" className="logo">
            <span className="logo-text">Rest Oemah</span>
            <span className="logo-accent">Koneng</span>
          </a>
          <p className="footer-desc">
            Premium boarding house di Antapani, Bandung. Memberikan kenyamanan maksimal dengan fasilitas modern eksklusif dan desain elegan.
          </p>
        </div>

        <div className="footer-links">
          <h3>Tautan Cepat</h3>
          <ul>
            <li><a href="#hero">Beranda</a></li>
            <li><a href="#facilities">Fasilitas</a></li>
            <li><a href="#pricing">Tipe Kamar</a></li>
            <li><a href="#gallery">Galeri</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Hubungi Kami</h3>
          <ul className="contact-info">
            <li>
              <MapPin size={20} className="text-gold" />
              <span>Jl. Cibodas Baru No 23 Antapani, Kota Bandung</span>
            </li>
            <li>
              <Phone size={20} className="text-gold" />
              <span>085720512123 (Ibu Ratu)</span>
            </li>
          </ul>
          
          <a 
            href="https://wa.me/6285720512123" 
            className="btn btn-primary whatsapp-btn"
            target="_blank" 
            rel="noreferrer"
          >
            Chat via WhatsApp
          </a>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Rest Oemah Koneng. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default FooterAndContact;
