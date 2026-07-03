'use client';

import { motion } from 'framer-motion';
import { usePopup } from '@/components/PopupContext';
import { Lock } from 'lucide-react';

const floorPlans = [
  {
    id: 1,
    type: '2 BHK',
    area: '1,063 - 1,204 Sq.ft.',
    bedrooms: 2,
    image: '/images/Screenshot 2026-05-13 101807.png',
  },
  {
    id: 2,
    type: '3 BHK',
    area: '1,510 - 1,838 Sq.ft.',
    bedrooms: 3,
    image: '/images/Screenshot 2026-05-13 101819.png',
  },
  {
    id: 3,
    type: '4 BHK',
    area: '2,096 - 2,415 Sq.ft.',
    bedrooms: 4,
    image: '/images/Screenshot 2026-05-13 101900.png',
  },
];

export default function FloorPlans() {
  const { openPopup } = usePopup();
  
  return (
    <section id="floor-plan" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-gold text-sm font-medium uppercase tracking-widest mb-3">Configurations</div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            Floor <span className="text-gold-gradient">Plans</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Exquisitely crafted spaces for modern living.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {floorPlans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glassmorphism rounded-2xl overflow-hidden hover:shadow-gold transition-all"
            >
              <div className="aspect-[4/3] relative bg-cover bg-center" style={{ backgroundImage: `url(${plan.image})` }}>
                {/* Blurred overlay */}
                <div className="absolute inset-0 backdrop-blur-md bg-black/40" />
                {/* Lock icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="glassmorphism p-4 rounded-full">
                    <Lock className="w-12 h-12 text-gold" />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">{plan.type}</h3>
                <div className="flex justify-between text-white/60 mb-4">
                  <span>{plan.bedrooms} Bedrooms</span>
                  <span>{plan.area}</span>
                </div>
                <button 
                  onClick={() => openPopup('Download Floor Plan', 'download-floorplan')}
                  className="w-full py-3 border border-gold text-gold rounded-full hover:bg-gold hover:text-black transition-all font-semibold cursor-pointer"
                >
                  Download Floor Plan
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
