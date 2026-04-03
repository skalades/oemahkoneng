import React, { useState, useEffect } from 'react';
import { Home, Grid, Bed, Image } from 'lucide-react';
import './BottomNavigation.css';

const BottomNavigation = () => {
  const [activeTab, setActiveTab] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'facilities', 'pricing', 'gallery'];
      let current = '';

      // Find the current section
      for (let section of sections) {
        const element = document.getElementById(section);
        if (element && window.scrollY >= (element.offsetTop - 150)) {
          current = section;
        }
      }
      
      if (current) {
        setActiveTab(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bottom-nav">
      <a href="#hero" className={`bottom-nav-item ${activeTab === 'hero' ? 'active' : ''}`} onClick={() => setActiveTab('hero')}>
        <Home size={24} />
        <span>Beranda</span>
      </a>
      <a href="#facilities" className={`bottom-nav-item ${activeTab === 'facilities' ? 'active' : ''}`} onClick={() => setActiveTab('facilities')}>
        <Grid size={24} />
        <span>Fasilitas</span>
      </a>
      <a href="#pricing" className={`bottom-nav-item ${activeTab === 'pricing' ? 'active' : ''}`} onClick={() => setActiveTab('pricing')}>
        <Bed size={24} />
        <span>Kamar</span>
      </a>
      <a href="#gallery" className={`bottom-nav-item ${activeTab === 'gallery' ? 'active' : ''}`} onClick={() => setActiveTab('gallery')}>
        <Image size={24} />
        <span>Galeri</span>
      </a>
    </div>
  );
};

export default BottomNavigation;
