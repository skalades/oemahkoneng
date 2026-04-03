import React from 'react';
import { Wifi, Thermometer, Droplets, Map, Key, Utensils, Users, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import './Facilities.css';

const Facilities = () => {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="facilities" className="section">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        Fasilitas <span className="text-gold">Premium</span>
      </motion.h2>
      
      <div className="bento-grid">
        {/* Private Room Card */}
        <motion.div 
          className="bento-item glass-card span-2"
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          whileHover={{ y: -10, scale: 1.02 }}
        >
          <div className="bento-icon">
            <Key size={32} />
          </div>
          <h3>Kamar Private</h3>
          <p>Setup kamar layaknya hotel. Pintu Smart Lock, AC, WiFi, Springbed nyaman (1x2m), Lemari 1-3 pintu, dan Meja Kerja.</p>
          <div className="tag-list mt-top">
            <span className="tag">Smart Lock</span>
            <span className="tag">Full AC</span>
            <span className="tag">High-Speed WiFi</span>
          </div>
        </motion.div>

        {/* Bathroom Card */}
        <motion.div 
          className="bento-item glass-card"
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          whileHover={{ y: -10, scale: 1.05 }}
        >
          <div className="bento-icon">
            <Droplets size={32} />
          </div>
          <h3>Kamar Mandi Dalam</h3>
          <p>Shower, Water Heater, Toilet Duduk, & Exhaust Fan di setiap kamar.</p>
        </motion.div>

        {/* Lounge Card */}
        <motion.div 
          className="bento-item glass-card"
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          whileHover={{ y: -10, scale: 1.05 }}
        >
          <div className="bento-icon">
            <Users size={32} />
          </div>
          <h3>Lounge & Hangout</h3>
          <p>Ruang tamu, ruang makan & area santai bersama.</p>
        </motion.div>

        {/* Utilities Card */}
        <motion.div 
          className="bento-item glass-card span-desktop-2"
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          whileHover={{ y: -10, scale: 1.02 }}
        >
          <div className="bento-icon">
            <Sparkles size={32} />
          </div>
          <h3>Layanan Ekstra</h3>
          <p>Cleaning Service 1x Seminggu, Maintenance fasilitas, Kantin, & Laundry (berbayar).</p>
          <div className="tag-list mt-top">
            <span className="tag">Cleaning Service</span>
            <span className="tag">Maintenance</span>
          </div>
        </motion.div>

        {/* Shared Spaces Addons */}
        <motion.div 
          className="bento-item glass-card"
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          whileHover={{ y: -10, scale: 1.05 }}
        >
          <div className="bento-icon">
            <Utensils size={32} />
          </div>
          <h3>Dapur Bersama</h3>
          <p>Fasilitas memasak lengkap dengan kulkas & dispenser.</p>
        </motion.div>
        
        <motion.div 
          className="bento-item glass-card"
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          whileHover={{ y: -10, scale: 1.05 }}
        >
          <div className="bento-icon">
            <Map size={32} />
          </div>
          <h3>Area Rooftop</h3>
          <p>Nikmati senja Bandung dari area rooftop yang luas.</p>
        </motion.div>
      </div>
    </section>
  );
};

export default Facilities;
