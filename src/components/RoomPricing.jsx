import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './RoomPricing.css';

const RoomPricing = () => {
  const [activeTab, setActiveTab] = useState('lantai2');

  const pricingData = {
    lantai2: [
      {
        name: 'Kamar Besar',
        size: '4 x 4 Meter',
        price: 'Rp 1.800.000',
        promo: {
          '3 Bulan (Diskon 10%)': 'Rp 4.860.000',
          '6 Bulan (Diskon 15%)': 'Rp 9.180.000',
          '12 Bulan (Diskon 20%)': 'Rp 17.280.000',
        },
        features: ['Smart Lock', 'WiFi + AC', 'Bed 1x2m', 'Lemari 3 Pintu', 'Meja & Kursi', 'Kamar Mandi Dalam']
      },
      {
        name: 'Kamar Sedang',
        size: '4 x 3 Meter',
        price: 'Rp 1.500.000',
        promo: {
          '3 Bulan (Diskon 10%)': 'Rp 4.050.000',
          '6 Bulan (Diskon 15%)': 'Rp 6.375.000',
          '12 Bulan (Diskon 20%)': 'Rp 14.400.000',
        },
        features: ['Smart Lock', 'WiFi + AC', 'Bed 1x2m', 'Lemari 2 Pintu', 'Meja & Kursi', 'Kamar Mandi Dalam'],
        recommended: true
      },
      {
        name: 'Kamar Kecil',
        size: '3 x 3 Meter',
        price: 'Rp 1.300.000',
        promo: {
          '3 Bulan (Diskon 10%)': 'Rp 3.510.000',
          '6 Bulan (Diskon 15%)': 'Rp 5.525.000',
          '12 Bulan (Diskon 20%)': 'Rp 12.480.000',
        },
        features: ['Smart Lock', 'WiFi + AC', 'Bed 1x2m', 'Lemari 1 Pintu', 'Meja & Kursi', 'Kamar Mandi Dalam']
      }
    ],
    lantai3: [
      {
        name: 'Kamar Besar',
        size: '4 x 4 Meter',
        price: 'Rp 1.700.000',
        promo: {
          '3 Bulan (Diskon 10%)': 'Rp 4.590.000',
          '6 Bulan (Diskon 15%)': 'Rp 8.670.000',
          '12 Bulan (Diskon 20%)': 'Rp 16.320.000',
        },
        features: ['Smart Lock', 'WiFi + AC', 'Bed 1x2m', 'Lemari 3 Pintu', 'Meja & Kursi', 'Kamar Mandi Dalam']
      },
      {
        name: 'Kamar Sedang',
        size: '4 x 3 Meter',
        price: 'Rp 1.400.000',
        promo: {
          '3 Bulan (Diskon 10%)': 'Rp 3.780.000',
          '6 Bulan (Diskon 15%)': 'Rp 7.140.000',
          '12 Bulan (Diskon 20%)': 'Rp 13.440.000',
        },
        features: ['Smart Lock', 'WiFi + AC', 'Bed 1x2m', 'Lemari 2 Pintu', 'Meja & Kursi', 'Kamar Mandi Dalam'],
        recommended: true
      },
      {
        name: 'Kamar Kecil',
        size: '3 x 3 Meter',
        price: 'Rp 1.200.000',
        promo: {
          '3 Bulan (Diskon 10%)': 'Rp 3.240.000',
          '6 Bulan (Diskon 15%)': 'Rp 6.120.000',
          '12 Bulan (Diskon 20%)': 'Rp 11.520.000',
        },
        features: ['Smart Lock', 'WiFi + AC', 'Bed 1x2m', 'Lemari 1 Pintu', 'Meja & Kursi', 'Kamar Mandi Dalam']
      }
    ]
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5 } },
    exit: { opacity: 0, scale: 0.95, y: -20, transition: { duration: 0.3 } }
  };

  return (
    <section id="pricing" className="section pricing-section">
      <div className="pricing-header">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Pilihan <span className="text-gold">Kamar</span>
        </motion.h2>
        
        <motion.div 
          className="tab-container"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <button 
            className={`tab-btn ${activeTab === 'lantai2' ? 'active' : ''}`}
            onClick={() => setActiveTab('lantai2')}
          >
            Lantai 2
          </button>
          <button 
            className={`tab-btn ${activeTab === 'lantai3' ? 'active' : ''}`}
            onClick={() => setActiveTab('lantai3')}
          >
            Lantai 3
          </button>
        </motion.div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div 
          key={activeTab}
          className="pricing-grid"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {pricingData[activeTab].map((room, index) => (
            <motion.div 
              key={index} 
              className={`pricing-card glass-card ${room.recommended ? 'recommended' : ''}`}
              variants={cardVariants}
              whileHover={{ y: -10, scale: room.recommended ? 1.04 : 1.02 }}
            >
              {room.recommended && <div className="recommended-badge">Paling Diminati</div>}
              
              <div className="pricing-card-header">
                <h3>{room.name}</h3>
                <p className="room-size">{room.size}</p>
                <div className="price-tag">
                  <span className="currency">Rp</span>
                  <span className="amount">{room.price.replace('Rp ', '')}</span>
                  <span className="period">/bulan</span>
                </div>
              </div>

              <div className="pricing-promo">
                <h4>Harga Promo:</h4>
                <ul>
                  {Object.entries(room.promo).map(([period, price]) => (
                    <li key={period}>
                      <span className="promo-period">{period}</span>
                      <span className="promo-price">{price}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="divider"></div>

              <ul className="feature-list">
                {room.features.map((feature, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Check size={18} className="text-gold" />
                    <span>{feature}</span>
                  </motion.li>
                ))}
              </ul>

              <motion.a 
                href={`https://wa.me/6285720512123?text=Halo%20Ibu%20Ratu,%20saya%20tertarik%20dengan%20Kosan%20Rest%20Oemah%20Koneng%20tipe%20kamar%20${room.name}%20di%20${activeTab}`} 
                target="_blank" 
                rel="noreferrer" 
                className={`btn ${room.recommended ? 'btn-primary' : 'btn-outline'} w-100 mt-top`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Pesan Sekarang
              </motion.a>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
};

export default RoomPricing;
