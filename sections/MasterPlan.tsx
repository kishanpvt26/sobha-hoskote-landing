'use client';

import { motion } from 'framer-motion';

export default function MasterPlan() {
  return (
    <section id="master-plan" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-gold text-sm font-medium uppercase tracking-widest mb-3">Layout</div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            Master <span className="text-gold-gradient">Plan</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Thoughtfully designed for optimal community living.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glassmorphism rounded-2xl p-8 md:p-12"
        >
          <div className="aspect-video bg-cover bg-center rounded-2xl relative overflow-hidden" style={{ backgroundImage: 'url(/images/masterplan.png)' }}>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
