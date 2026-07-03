'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What is the exact location of Sobha One World?',
    answer: 'Sobha One World is strategically located near Hoskote Toll Gate on Old Madras Road, East Bangalore, offering excellent connectivity to Whitefield, KR Puram, Budigere Road, and Kempegowda International Airport.',
  },
  {
    question: 'What are the apartment configurations available?',
    answer: 'The project offers premium 2, 3, and 4 BHK luxury residences catering to diverse lifestyle needs, spanning across 14 high-rise towers.',
  },
  {
    question: 'What is the total land area of the township?',
    answer: 'Sobha One World is a massive integrated township spread across 48 sprawling acres, ensuring ample green spaces and world-class infrastructure.',
  },
  {
    question: 'What is the starting price of apartments here?',
    answer: 'The starting price for a premium residence at Sobha One World is approximately ₹1.6 Cr onwards. Please refer to our pricing section or contact our experts for detailed pricing.',
  },
  {
    question: 'What lifestyle amenities does the project offer?',
    answer: 'The project features world-class amenities including multiple swimming pools, tennis and pickleball courts, a rooftop cinema, a massive clubhouse, yoga decks, wellness zones, and dedicated kids play areas.',
  },
  {
    question: 'Is the project RERA approved?',
    answer: 'Yes, Sobha One World is a fully approved project. The RERA Registration number is PRM/KA/RERA/1250/304/PR/080526/008634.',
  },
  {
    question: 'What educational and healthcare facilities are nearby?',
    answer: 'The location offers proximity to top educational institutions like VIBGYOR High School and Clarus International School, as well as renowned healthcare centers including Manipal Hospital ITPL and Aster Whitefield Hospital.',
  },
  {
    question: 'Is there adequate parking space available?',
    answer: 'Yes, the project provides ample, secure, and dedicated covered parking spaces for residents, along with provisions for visitor parking.',
  },
  {
    question: 'What is the overall design theme of the project?',
    answer: 'The township follows a contemporary, sustainable, and architectural luxury theme, emphasizing efficient layouts, natural light, cross ventilation, and lush green landscapes.',
  },
  {
    question: 'How can I book an apartment or schedule a site visit?',
    answer: 'You can easily schedule a site visit or book an apartment by filling out the enquiry form on our website, clicking the "Enquire Now" button, or getting in touch with our experts via the Contact section.',
  },
];

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-gold text-sm font-medium uppercase tracking-widest mb-3">Common Queries</div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            Frequently Asked <span className="text-gold-gradient">Questions</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Find answers to the most common questions about Sobha One World.
          </p>
        </motion.div>
        
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="glassmorphism rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 text-left flex justify-between items-center"
              >
                <span className="font-semibold text-lg">{faq.question}</span>
                <ChevronDown
                  className={`transition-transform ${openIndex === index ? 'rotate-180' : ''} text-gold`}
                  size={24}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6 text-white/70">
                  {faq.answer}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
