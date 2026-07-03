'use client';

import { motion } from 'framer-motion';
import LeadForm from '@/components/LeadForm';

export default function FinalCTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-black/90 to-black" />
        <div className="absolute inset-0 bg-[url('/images/hero.png')] bg-cover bg-center opacity-30" />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6">
            Ready to Experience Your <span className="text-gold-gradient">Dream Home?</span>
          </h2>
          <p className="text-white/70 text-xl max-w-2xl mx-auto">
            Book your exclusive site visit today and discover the SOBHA difference
          </p>
        </motion.div>
        
        <div className="max-w-xl mx-auto">
          <LeadForm title="Book Your Site Visit" buttonText="Book Now" type="book-visit" />
        </div>
      </div>
    </section>
  );
}
