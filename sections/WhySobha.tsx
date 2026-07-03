'use client';

import { motion } from 'framer-motion';

const whyItems = [
  {
    number: '01',
    title: 'Township Living, Reimagined',
    description: 'Not a standalone tower — it\'s a 48-acre integrated township with retail, green corridors, and community spaces built into the master plan. You\'re joining a world.',
  },
  {
    number: '02',
    title: 'East Bangalore\'s Growth Engine',
    description: 'Hoskote sits at the intersection of Old Madras Road and key growth corridors. Industrial clusters, BMIC corridor, and Whitefield proximity make this a high-upside location.',
  },
  {
    number: '03',
    title: 'The Sobha Quality Premium',
    description: 'Sobha is one of the few builders in India with in-house construction. That means tighter quality control, fewer delays, and homes that hold their value over time.',
  },
  {
    number: '04',
    title: 'Infrastructure is Moving',
    description: 'NH-75 widening, upcoming BMTC connectivity, Peripheral Ring Road progress, and KIADB zone expansion — the infrastructure tailwinds are not speculation, they\'re in progress.',
  },
  {
    number: '05',
    title: 'Real Investment Upside',
    description: 'Compared to Whitefield or Sarjapur pricing, One World offers Sobha quality at a meaningful discount per sqft — with faster appreciation potential as the corridor matures.',
  },
  {
    number: '06',
    title: 'NRI-Ready Infrastructure',
    description: 'With Kempegowda International Airport just 30 km away, NRIs looking at Bangalore\'s growth story are taking One World seriously. Sobha\'s reputation is well-established globally.',
  },
];

export default function WhySobha() {
  return (
    <section id="why-buy" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-gold text-sm font-medium uppercase tracking-widest mb-3">Why Invest</div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            Why <span className="text-gold-gradient">Sobha One World?</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            More than just a home — it&apos;s a landmark of rare scale along one of Bangalore&apos;s most promising growth corridors.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glassmorphism p-8 rounded-2xl relative overflow-hidden hover:shadow-gold transition-all"
            >
              <div className="absolute -top-4 -right-4 text-8xl font-bold text-gold/10">
                {item.number}
              </div>
              
              <h3 className="text-xl font-bold mb-3 relative z-10">{item.title}</h3>
              <p className="text-white/60 relative z-10">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
