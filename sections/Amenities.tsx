'use client';

import { motion } from 'framer-motion';

const amenities = [
  { icon: '🏊', name: 'Swimming Pool' },
  { icon: '💪', name: 'Gymnasium' },
  { icon: '🚬', name: 'Cigar Room' },
  { icon: '💇', name: 'Salon' },
  { icon: '🧘', name: 'Yoga Deck' },
  { icon: '💃', name: 'Dance Studio' },
  { icon: '🎬', name: 'Rooftop Cinema' },
  { icon: '👶', name: 'Kids Zone' },
  { icon: '☕', name: 'Café' },
  { icon: '🧖', name: 'Sauna & Steam' },
  { icon: '💆', name: 'Massage Room' },
  { icon: '🛁', name: 'Jacuzzi' },
  { icon: '📚', name: 'Library' },
  { icon: '🏋️', name: 'Calisthenics' },
  { icon: '🎾', name: 'Tennis Courts' },
];

export default function Amenities() {
  return (
    <section id="amenities" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-gold text-sm font-medium uppercase tracking-widest mb-3">Lifestyle</div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            World-Class <span className="text-gold-gradient">Amenities</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Experience holistic living with amenities designed for recreation, wellness, and community.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-3 md:grid-cols-5 gap-6">
          {amenities.map((amenity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="glassmorphism p-6 rounded-2xl text-center hover:shadow-gold transition-all cursor-pointer"
            >
              <div className="text-4xl mb-3">{amenity.icon}</div>
              <h3 className="font-medium text-sm">{amenity.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
