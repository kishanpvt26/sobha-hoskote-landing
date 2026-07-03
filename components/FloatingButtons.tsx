'use client';

import Link from 'next/link';

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      <Link
      href="tel:+919547951502"
      className="w-16 h-16 rounded-full glassmorphism flex items-center justify-center hover:scale-110 transition-transform"
    >
      <span className="text-3xl">📞</span>
    </Link>
      <Link
      href="https://wa.me/918147476911"
      target="_blank"
      rel="noopener noreferrer"
      className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center hover:scale-110 transition-transform"
    >
      <span className="text-3xl">💬</span>
    </Link>
  </div>
  );
}
