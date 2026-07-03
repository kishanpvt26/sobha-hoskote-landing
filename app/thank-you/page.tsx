'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { useEffect, Suspense } from 'react';

function ThankYouContent() {
  const searchParams = useSearchParams();

  const name = searchParams.get('name') || '';
  const phone = searchParams.get('phone') || '';
  const email = searchParams.get('email') || '';
  const budget = searchParams.get('budget') || '';
  const configuration = searchParams.get('configuration') || '';
  const timeline = searchParams.get('timeline') || '';

  useEffect(() => {
    if (name && phone) {
      // Create WhatsApp message
      const whatsappMessage = encodeURIComponent(`
🎉 New Lead - Sobha OneWorld!

👤 Name: ${name}
📱 Phone: ${phone}
📧 Email: ${email || 'Not provided'}
💰 Budget: ${budget || 'Not provided'}
🏠 Configuration: ${configuration || 'Not provided'}
⏳ Timeline: ${timeline || 'Not provided'}
      `);

      // Open WhatsApp Web with pre-filled message to your number
      // Replace with your WhatsApp number (e.g., 919999999999)
      const whatsappUrl = `https://wa.me/918147476911?text=${whatsappMessage}`;

      // Create Gmail compose link
      const emailSubject = encodeURIComponent(`New Lead: ${name} - Sobha OneWorld`);
      const emailBody = encodeURIComponent(`
🎉 New Lead - Sobha OneWorld!

👤 Name: ${name}
📱 Phone: ${phone}
📧 Email: ${email || 'Not provided'}
💰 Budget: ${budget || 'Not provided'}
🏠 Configuration: ${configuration || 'Not provided'}
⏳ Timeline: ${timeline || 'Not provided'}
      `);
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=mrunalini.estates@gmail.com&su=${emailSubject}&body=${emailBody}`;

      // Open WhatsApp first
      setTimeout(() => {
        window.open(whatsappUrl, '_blank');
      }, 500);

      // Open Gmail after another second
      setTimeout(() => {
        window.open(gmailUrl, '_blank');
      }, 1500);
    }
  }, [name, phone, email, budget, configuration, timeline]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-card to-background py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="w-32 h-32 mx-auto mb-8 rounded-full gold-gradient flex items-center justify-center"
          >
            <CheckCircle size={64} className="text-black" />
          </motion.div>
          
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">
            Thank <span className="text-gold-gradient">You!</span>
          </h1>
          
          <p className="text-xl text-white/70 mb-8">
            Our sales team will contact you shortly. Get ready to experience luxury living at SOBHA ONEWORLD.
          </p>

          {name && phone && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glassmorphism rounded-2xl p-6 mb-8 text-left"
            >
              <h3 className="text-lg font-semibold mb-4 text-gold-gradient">Your Details:</h3>
              <div className="space-y-2 text-white/80">
                <p>👤 Name: <span className="text-white font-medium">{name}</span></p>
                <p>📱 Phone: <span className="text-white font-medium">{phone}</span></p>
                {email && <p>📧 Email: <span className="text-white font-medium">{email}</span></p>}
                {budget && <p>💰 Budget: <span className="text-white font-medium">{budget}</span></p>}
              </div>
            </motion.div>
          )}
          
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="tel:+919547951502"
              className="gold-gradient px-8 py-4 rounded-xl font-semibold text-black hover:shadow-gold transition-all inline-flex items-center gap-2"
            >
              📞 Call Sales Team
            </Link>
            <Link
              href={`https://wa.me/918147476911`}
              target="_blank"
              className="glassmorphism px-8 py-4 rounded-xl font-semibold hover:shadow-gold transition-all inline-flex items-center gap-2"
            >
              💬 WhatsApp
            </Link>
            <Link
              href="/"
              className="glassmorphism px-8 py-4 rounded-xl font-semibold hover:shadow-gold transition-all inline-flex items-center gap-2"
            >
              🏠 Back to Home
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function ThankYou() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-white">Loading...</div>}>
      <ThankYouContent />
    </Suspense>
  );
}
