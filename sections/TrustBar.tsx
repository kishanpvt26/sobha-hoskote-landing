'use client';

import { motion } from 'framer-motion';

const trustItems = [
  { label: 'SOBHA LIMITED', icon: '🏗️' },
  { label: '28+ Years of Excellence', icon: '⭐' },
  { label: '100+ Projects', icon: '🏢' },
  { label: '50+ Awards', icon: '🏆' },
  { label: 'RERA Registered', icon: '✓' },
];

export default function TrustBar() {
  return (
    <section className="py-8 border-y border-white/10 bg-card">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          {trustItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-3"
            >
              <span className="text-3xl">{item.icon}</span>
              <div>
                <div className="text-white font-semibold">{item.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
