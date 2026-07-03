'use client';

import { motion } from 'framer-motion';

const highlights = [
  {
    icon: '📍',
    title: 'Prime Location',
    description: 'Along Old Madras Road with direct access to Whitefield, KR Puram, Budigere Road, STRR & Kempegowda International Airport.',
  },
  {
    icon: '🏗️',
    title: 'Spacious Layouts',
    description: 'Premium 2, 3 & 4 BHK residences with efficient layouts, natural light, and Sobha\'s renowned construction quality.',
  },
  {
    icon: '🌿',
    title: 'Sustainable Living',
    description: 'Thoughtfully designed green landscapes, wellness zones, jogging tracks, and eco-friendly lifestyle amenities.',
  },
];

export default function ProjectHighlights() {
  return (
    <section id="highlights" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-gold text-sm font-medium uppercase tracking-widest mb-3">Discover</div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            Key <span className="text-gold-gradient">Highlights</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Experience the pinnacle of luxury living at one of East Bangalore&apos;s most ambitious residential developments.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map((highlight, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glassmorphism p-8 rounded-2xl text-center hover:shadow-gold transition-all group"
            >
              <div className="text-5xl mb-6 inline-flex items-center justify-center w-20 h-20 rounded-full bg-gold/10 group-hover:bg-gold/20 transition-all">
                {highlight.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{highlight.title}</h3>
              <p className="text-white/60">{highlight.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
