'use client';

import { motion } from 'framer-motion';

export default function AboutSobha() {
  return (
    <section className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden">
              <img 
                src="/images/Screenshot 2026-05-13 101819.png" 
                alt="About Sobha" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              About <span className="text-gold-gradient">SOBHA</span>
            </h2>
            <p className="text-white/70 text-lg mb-6">
              SOBHA Limited is one of the most trusted and reputed real estate developers in India. Founded in 1995, we have consistently delivered world-class residential and commercial projects across the country.
            </p>
            <p className="text-white/70 text-lg mb-8">
              Our commitment to quality, innovation, and customer satisfaction has made us a preferred choice for discerning home buyers. With over 100 projects delivered and 50+ awards, we continue to set new standards in luxury real estate.
            </p>
            
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-gold">28+</div>
                <div className="text-white/60 text-sm">Years</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gold">100+</div>
                <div className="text-white/60 text-sm">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gold">50K+</div>
                <div className="text-white/60 text-sm">Happy Families</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
