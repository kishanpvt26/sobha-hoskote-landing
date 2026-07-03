'use client';

import { motion } from 'framer-motion';

const testimonials = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    title: 'SOBHA Dream Gardens, Bangalore',
    content: 'Our experience with SOBHA has been exceptional. The quality of construction and attention to detail is unmatched.',
    avatar: '👨‍💼',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    title: 'SOBHA City, Gurgaon',
    content: 'From booking to handover, everything was smooth and transparent. We are proud owners of a SOBHA home!',
    avatar: '👩‍💼',
  },
  {
    id: 3,
    name: 'Vikram Patel',
    title: 'SOBHA Marvella, Chennai',
    content: 'The amenities and lifestyle at SOBHA are truly world-class. Highly recommended for anyone looking for luxury living.',
    avatar: '👨‍🔬',
  },
];

export default function Testimonials() {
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
            What Our <span className="text-gold-gradient">Customers Say</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Join thousands of happy SOBHA families
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glassmorphism p-8 rounded-3xl"
            >
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className="text-gold text-xl">★</span>
                ))}
              </div>
              <p className="text-white/80 mb-6 italic">&ldquo;{testimonial.content}&rdquo;</p>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full gold-gradient flex items-center justify-center text-3xl">
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="font-bold">{testimonial.name}</h4>
                  <p className="text-white/60 text-sm">{testimonial.title}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
