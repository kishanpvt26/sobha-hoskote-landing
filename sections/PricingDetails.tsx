'use client';

import { motion } from 'framer-motion';
import { usePopup } from '@/components/PopupContext';

const pricingPlans = [
  {
    type: '2 BHK',
    price: '₹1.6 Cr* onwards',
    area: '1,063 – 1,204 Sq.ft.',
    popular: true,
  },
  {
    type: '3 BHK',
    price: '₹2.3 Cr* onwards',
    area: '1,510 – 1,838 Sq.ft.',
    popular: false,
  },
  {
    type: '4 BHK',
    price: '₹3.2 Cr* onwards',
    area: '2,096 – 2,415 Sq.ft.',
    popular: false,
  },
];

export default function PricingDetails() {
  const { openPopup } = usePopup();
  
  return (
    <section id="pricing" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-gold text-sm font-medium uppercase tracking-widest mb-3">Investment</div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            Pricing <span className="text-gold-gradient">Details</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Premium residences designed for those who appreciate the finer things in life.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`glassmorphism p-8 rounded-2xl text-center hover:shadow-gold transition-all relative ${
                plan.popular ? 'border border-gold' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 gold-gradient px-4 py-1 rounded-full text-black text-xs font-bold uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-2xl font-bold mb-4">{plan.type}</h3>
              <div className="text-3xl font-bold text-gold mb-2">{plan.price}</div>
              <div className="text-white/60 mb-8">Area: {plan.area}</div>
              
              <button 
                onClick={() => openPopup('Enquire Now', 'lead')}
                className={`w-full py-3 rounded-full font-bold transition-all cursor-pointer ${
                  plan.popular 
                    ? 'gold-gradient text-black' 
                    : 'border border-gold text-gold hover:bg-gold/10'
                }`}>
                Enquire Now
              </button>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12 text-white/50 text-sm">
          * All prices are indicative. GST & Registration extra. RERA: PRM/KA/RERA/1250/304/PR/080526/008634
        </div>
      </div>
    </section>
  );
}
