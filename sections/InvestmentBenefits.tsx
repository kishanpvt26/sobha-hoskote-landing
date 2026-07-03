'use client';

import { motion } from 'framer-motion';

const benefits = [
  {
    title: 'Appreciation Potential',
    desc: 'Prime location with high growth prospects',
    icon: '📈',
  },
  {
    title: 'Rental Income',
    desc: 'Strong demand from IT professionals',
    icon: '💰',
  },
  {
    title: 'Brand Value',
    desc: 'SOBHA - A trusted name in real estate',
    icon: '🏷️',
  },
  {
    title: 'Lifestyle Upgrade',
    desc: 'Premium amenities and quality living',
    icon: '✨',
  },
];

export default function InvestmentBenefits() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            Investment <span className="text-gold-gradient">Benefits</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            A wise investment for your future
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glassmorphism p-8 rounded-3xl text-center hover:shadow-gold transition-all"
            >
              <div className="text-6xl mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
              <p className="text-white/60">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
