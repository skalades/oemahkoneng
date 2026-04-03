import React from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import './HeroSection.css';

const HeroSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 40 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } }
  };

  return (
    <section id="hero" className="hero">
      {/* Decorative Floating Glass Elements */}
      <motion.div 
        className="floating-glass shape-1"
        animate={{ y: [0, -30, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      ></motion.div>
      <motion.div 
        className="floating-glass shape-2"
        animate={{ y: [0, 40, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      ></motion.div>

      <motion.div 
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="badge glass-badge" variants={itemVariants}>
          <Star size={16} fill="var(--accent-gold)" className="text-gold" />
          <span>Kosan Premium Antapani</span>
        </motion.div>
        
        <motion.h1 className="hero-title" variants={itemVariants}>
          Eksklusifitas <br />
          <span className="text-gold italic-accent">Kenyamanan</span> Hunian Anda.
        </motion.h1>
        
        <motion.p className="hero-description" variants={itemVariants}>
          Rest Oemah Koneng menghadirkan standar baru living space premium di Bandung. Fasilitas lengkap, lokasi strategis, dan desain bernapas modern untuk gaya hidup dinamis Anda.
        </motion.p>
        
        <motion.div className="hero-actions" variants={itemVariants}>
          <motion.a 
            href="#pricing" 
            className="btn btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Lihat Tipe Kamar
            <ArrowRight size={18} />
          </motion.a>
          <motion.a 
            href="#facilities" 
            className="btn btn-outline"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Fasilitas Kami
          </motion.a>
        </motion.div>

        <motion.div 
          className="hero-stats glass-card" 
          variants={itemVariants}
          whileHover={{ y: -5, scale: 1.02 }}
        >
          <div className="stat-item">
            <h3>Pusat Kota</h3>
            <p>Antapani, Bandung</p>
          </div>
          <div className="divider"></div>
          <div className="stat-item">
            <h3>2+ Tipe</h3>
            <p>Pilihan Kamar</p>
          </div>
          <div className="divider"></div>
          <div className="stat-item">
            <h3>Full AC</h3>
            <p>& Water Heater</p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
