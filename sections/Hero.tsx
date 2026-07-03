'use client';

import { motion } from 'framer-motion';
import Header from '@/components/Header';
import { usePopup } from '@/components/PopupContext';

export default function Hero() {
  const { openPopup } = usePopup();

  return (
    <section className="relative min-h-screen flex flex-col">
      <Header />
      
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black" />
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: 'url(/images/hero.png)' 
          }}
        />
      </div>

      <div className="container mx-auto px-6 pt-40 pb-24 relative z-10 flex-1 flex items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <div className="inline-block glassmorphism px-6 py-2 rounded-full mb-6 border border-gold/30">
            <span className="text-gold text-sm font-medium uppercase tracking-widest">
              East Bengaluru's Finest Residences
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-4 leading-tight">
            <span className="text-white">SOBHA</span>
            <br />
            <span className="text-gold-gradient">One World</span>
          </h1>

          <p className="text-xl text-white/80 mb-3 max-w-2xl mx-auto">
            48-Acre Integrated Township at Hoskote, Old Madras Road
          </p>

          <div className="inline-block glassmorphism px-8 py-3 rounded-full mb-8">
            <span className="text-gold text-2xl font-bold">Starting ₹1.6 Cr onwards*</span>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button 
              onClick={() => openPopup('Book Your Site Visit', 'book-site-visit')}
              className="gold-gradient px-10 py-4 rounded-full text-black font-bold text-lg hover:shadow-gold transition-all cursor-pointer"
            >
              Book Site Visit
            </button>
            <button 
              onClick={() => openPopup('Download E Brochure', 'download-brochure')}
              className="glassmorphism px-10 py-4 rounded-full text-gold font-bold text-lg border border-gold hover:bg-gold/10 transition-all cursor-pointer"
            >
              Download E Brochure
            </button>
          </div>

          <div className="flex justify-center gap-8">
            <div className="glassmorphism px-6 py-3 rounded-xl">
              <div className="text-gold text-2xl font-bold">48</div>
              <div className="text-white/60 text-sm">Acres</div>
            </div>
            <div className="glassmorphism px-6 py-3 rounded-xl">
              <div className="text-gold text-2xl font-bold">3,484</div>
              <div className="text-white/60 text-sm">Units</div>
            </div>
            <div className="glassmorphism px-6 py-3 rounded-xl">
              <div className="text-gold text-2xl font-bold">2-4</div>
              <div className="text-white/60 text-sm">BHK</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
