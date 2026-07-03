import Link from 'next/link';

export default function Footer() {
  return (
    <footer id="contact" className="py-16 bg-black border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-3xl font-serif font-bold text-gold-gradient mb-4">SOBHA ONEWORLD</h3>
            <p className="text-white/60 mb-6">
              Experience luxury living redefined in Greater Whitefield, Hoskote, Bangalore. Premium 2, 3 & 4 BHK residences with world-class amenities.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full glassmorphism flex items-center justify-center hover:bg-gold/20 transition-all">
                <span className="text-lg">f</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full glassmorphism flex items-center justify-center hover:bg-gold/20 transition-all">
                <span className="text-lg">in</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full glassmorphism flex items-center justify-center hover:bg-gold/20 transition-all">
                <span className="text-lg">x</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full glassmorphism flex items-center justify-center hover:bg-gold/20 transition-all">
                <span className="text-lg">ig</span>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-white/60">
              <li><Link href="#highlights" className="hover:text-gold transition-colors">Key Highlights</Link></li>
              <li><Link href="#why-buy" className="hover:text-gold transition-colors">Why Sobha One World</Link></li>
              <li><Link href="#pricing" className="hover:text-gold transition-colors">Pricing</Link></li>
              <li><Link href="#amenities" className="hover:text-gold transition-colors">Amenities</Link></li>
              <li><Link href="#faq" className="hover:text-gold transition-colors">FAQs</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-4">Get in Touch</h4>
            <ul className="space-y-3 text-white/60">
              <li className="flex items-start gap-2">
                <span>📍</span>
                <span>Near Hoskote Toll Gate, Old Madras Road, East Bangalore</span>
              </li>
              <li className="flex items-center gap-2">
                <span>📞</span>
                <a href="tel:+919547951502" className="hover:text-gold transition-colors">+91 95479 51502</a>
              </li>
              <li className="flex items-center gap-2">
                <span>💬</span>
                <a href="https://wa.me/918147476911" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">+91 81474 76911 (WhatsApp)</a>
              </li>
              <li className="flex items-center gap-2">
                <span>✉️</span>
                <a href="mailto:mrunalini.estates@gmail.com" className="hover:text-gold transition-colors">mrunalini.estates@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm">
            © 2024 SOBHA ONEWORLD. All rights reserved. RERA: PRM/KA/RERA/1250/304/PR/080526/008634
          </p>
          <div className="flex gap-6 text-white/50 text-sm">
            <Link href="#" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-gold transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-gold transition-colors">Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
