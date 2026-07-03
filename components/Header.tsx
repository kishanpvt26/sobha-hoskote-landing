'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePopup } from './PopupContext';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { openPopup } = usePopup();

  const navItems = [
    { label: 'Highlights', href: '#highlights' },
    { label: 'Why Buy', href: '#why-buy' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Master Plan', href: '#master-plan' },
    { label: 'Floor Plan', href: '#floor-plan' },
    { label: 'Amenities', href: '#amenities' },
    { label: 'Location', href: '#location' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glassmorphism py-4 border-b border-gold/20">
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          {/* Sobha One World Logo */}
          <div className="flex flex-col items-center">
            <div className="text-gold text-2xl md:text-3xl font-serif font-bold tracking-wider">SOBHA</div>
            <div className="text-white/80 text-xs md:text-sm uppercase tracking-[0.4em]">ONEWORLD</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-white/80 hover:text-gold transition-colors font-medium uppercase tracking-wide text-sm"
            >
              {item.label}
            </Link>
          ))}
          <button 
            onClick={() => openPopup()}
            className="gold-gradient px-6 py-2 rounded-full text-black font-bold hover:shadow-gold transition-all cursor-pointer"
          >
            Enquire Now
          </button>
        </nav>

        <button
          className="md:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {isMenuOpen && (
        <div className="md:hidden glassmorphism mt-2 p-6">
          <nav className="flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-white/80 hover:text-gold transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <button 
              onClick={() => {
                setIsMenuOpen(false);
                openPopup();
              }}
              className="gold-gradient px-6 py-2 rounded-full text-black font-bold mt-4 cursor-pointer"
            >
              Enquire Now
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
