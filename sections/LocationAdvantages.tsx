'use client';

import { motion } from 'framer-motion';

const nearbyLocations = [
  { category: '🎓 Education', items: ['Eurokids PreSchool - 5 min', 'VIBGYOR High School - 5 min', 'Chrysalis High School - 10 min', 'The Polaris Intl. School - 15 min', 'National Public School - 20 min', 'Global Residential School - 25 min', 'The Brigade School - 30 min'] },
  { category: '⚕️ Healthcare', items: ['Motherhood Clinic - 10 min', 'MVJ Hospital - 10 min', 'East Point Hospital - 15 min', 'Manipal Hospital - 30 min', 'Aster Whitefield Hospital - 30 min', 'Vydehi Hospital - 30 min'] },
  { category: '💼 Offices', items: ['Bearys Research Triangle - 5 min', 'Brigade Signature Towers - 10 min', 'ITPL / GR Tech Park - 25 min', 'EPIP Zone - 30 min', 'Bagmane Tech Centre - 30 min', 'KIADB Aerospace Park - 30 min'] },
  { category: '🛍️ Leisure', items: ['Orion Uptown Mall - 5 min', 'Decathlon / SBR Horizon - 10 min', 'Park Square Mall - 25 min', 'VR Bengaluru - 25 min', 'Phoenix Marketcity - 25 min', 'Inorbit Mall - 30 min', 'Nexus Shantiniketan - 30 min'] },
];

export default function LocationAdvantages() {
  return (
    <section id="location" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-gold text-sm font-medium uppercase tracking-widest mb-3">Proximity</div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            The <span className="text-gold-gradient">Neighbourhood</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Everything you need, just a short drive away from your sanctuary.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {nearbyLocations.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glassmorphism p-8 rounded-2xl"
            >
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="text-2xl">{section.category.split(' ')[0]}</span>
                <span>{section.category.split(' ').slice(1).join(' ')}</span>
              </h3>
              <div className="space-y-3">
                {section.items.map((item, i) => (
                  <div key={i} className="text-white/70 text-sm">{item}</div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <div className="text-center mb-8">
            <div className="text-gold text-sm font-medium uppercase tracking-widest mb-3">Connectivity</div>
            <h3 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              Live <span className="text-gold-gradient">Location</span>
            </h3>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              Strategically positioned with excellent connectivity to East Bangalore's major hubs.
            </p>
          </div>
          
          <div className="glassmorphism rounded-2xl overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.7443367688886!2d77.77080297589814!3d13.057357803069875!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae13318b7e56d3%3A0x2b98d5786a056b5!2sSobha!5e0!3m2!1sen!2sin!4v1719739480000!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full"
            ></iframe>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
