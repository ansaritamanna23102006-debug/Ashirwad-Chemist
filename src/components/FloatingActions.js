'use client';

import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-auto">
      {/* WhatsApp Button */}
      <motion.a
        initial={{ opacity: 0, scale: 0.5, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 1.2 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        href="https://wa.me/917822867278?text=Hello%20Ashirvad%20Chemist%2C%20I%20would%20like%20to%20inquire%20about%20medicine%20availability."
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#22C55E] text-white shadow-lg shadow-emerald-500/20 hover:bg-[#16A34A] transition-colors relative"
        aria-label="Chat on WhatsApp"
      >
        <span className="absolute inset-0 rounded-full bg-emerald-400/20 animate-ping" />
        <MessageCircle className="h-7 w-7 fill-white text-[#22C55E]" />
      </motion.a>

      {/* Direct Call Button */}
      <motion.a
        initial={{ opacity: 0, scale: 0.5, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 1.4 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        href="tel:+917822867278"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/20 hover:bg-primary-hover transition-colors border border-white/10"
        aria-label="Call Ashirvad Chemist"
      >
        <Phone className="h-6 w-6 fill-white text-primary" />
      </motion.a>
    </div>
  );
}
