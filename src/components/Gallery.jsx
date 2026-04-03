import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Gallery.css';

const images = [
  "WhatsApp Image 2026-04-02 at 13.01.26.jpeg",
  "WhatsApp Image 2026-04-02 at 13.01.27.jpeg",
  "WhatsApp Image 2026-04-02 at 13.01.27 (1).jpeg",
  "WhatsApp Image 2026-04-02 at 13.01.28.jpeg",
  "WhatsApp Image 2026-04-02 at 13.01.29.jpeg",
  "WhatsApp Image 2026-04-02 at 13.01.30.jpeg",
  "WhatsApp Image 2026-04-02 at 13.01.29 (1).jpeg",
  "WhatsApp Image 2026-04-02 at 13.01.29 (2).jpeg",
  "WhatsApp Image 2026-04-02 at 13.01.30 (1).jpeg"
];

const Gallery = () => {
  const [selectedImg, setSelectedImg] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } }
  };

  return (
    <section id="gallery" className="section">
      <motion.div 
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title">Galeri <span className="text-gold">Kami</span></h2>
        <p className="section-subtitle">Intip lebih dekat kenyamanan dan eksklusivitas di Rest Oemah Koneng.</p>
      </motion.div>

      <motion.div 
        className="gallery-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {images.map((img, idx) => (
          <motion.div 
            key={idx} 
            className="gallery-item"
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            onClick={() => setSelectedImg(`/gallery/${img}`)}
          >
            <div className="gallery-item-overlay">
              <span>Lihat Detail</span>
            </div>
            <img 
              src={`/gallery/${img}`} 
              alt={`Galeri Kosan ${idx + 1}`} 
              loading="lazy"
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Lightbox with Animation */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div 
            className="lightbox" 
            onClick={() => setSelectedImg(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button className="lightbox-close">&times;</button>
            <motion.img 
              src={selectedImg} 
              alt="Enlarged view" 
              onClick={(e) => e.stopPropagation()} 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", bounce: 0.2 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
