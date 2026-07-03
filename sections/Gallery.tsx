'use client';

import { motion } from 'framer-motion';

const galleryImages = [
  { 
    src: '/images/Screenshot 2026-05-13 101807.png', 
    alt: 'Sobha One World Exterior' 
  },
  { 
    src: '/images/Screenshot 2026-05-13 101819.png', 
    alt: 'Luxury Amenities' 
  },
  { 
    src: '/images/Screenshot 2026-05-13 101900.png', 
    alt: 'Premium Interiors' 
  },
  { 
    src: '/images/Screenshot 2026-05-13 101919.png', 
    alt: 'Swimming Pool' 
  },
  { 
    src: '/images/Screenshot 2026-05-13 101930.png', 
    alt: 'Clubhouse' 
  },
  { 
    src: '/images/ground.jpg', 
    alt: 'Landscaped Gardens' 
  },
  { 
    src: '/images/hero.png', 
    alt: 'Sobha One World Hero View' 
  },
  { 
    src: '/images/masterplan.png', 
    alt: 'Sobha One World Master Plan' 
  },
];

export default function Gallery() {
  return (
    <section className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-gold text-sm font-medium uppercase tracking-widest mb-3">Visual Tour</div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            Image <span className="text-gold-gradient">Gallery</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Take a visual tour of Sobha One World's premium residences and world-class amenities.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              className="rounded-2xl overflow-hidden cursor-pointer group"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full aspect-[4/3] object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
