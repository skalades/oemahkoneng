import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Facilities from './components/Facilities';
import RoomPricing from './components/RoomPricing';
import Gallery from './components/Gallery';
import FooterAndContact from './components/FooterAndContact';
import BottomNavigation from './components/BottomNavigation';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <HeroSection />
        <Facilities />
        <RoomPricing />
        <Gallery />
      </main>
      <FooterAndContact />
      <BottomNavigation />
    </div>
  );
}

export default App;
