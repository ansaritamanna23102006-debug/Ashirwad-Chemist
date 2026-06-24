'use client';

import React, { useState, useEffect } from 'react';
import { Pill, Menu, X, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Medicines', href: '#medicines' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      // Toggle sticky style
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Check which section is in view
      const sections = ['home', 'about', 'services', 'medicines', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          // If the section top is roughly in the top half of the screen
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'shadow-md shadow-secondary/5 bg-white/90 backdrop-blur-md border-b border-secondary/10 py-2.5'
            : 'bg-transparent border-b border-transparent py-4 lg:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, '#home')}
              className="flex items-center gap-2.5 group cursor-pointer"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary text-white transition-all duration-300 group-hover:scale-105 group-hover:bg-secondary-hover shadow-md shadow-secondary/20">
                <Pill className="h-5.5 w-5.5 rotate-45 transition-transform duration-500 group-hover:rotate-[135deg]" />
              </div>
              <div>
                <span className="text-xl font-bold font-heading text-primary tracking-tight flex items-center gap-1">
                  Ashirvad <span className="text-secondary">Chemist</span>
                </span>
                <span className="block text-[10px] text-muted font-bold tracking-wider uppercase -mt-1">
                  Premium Pharmacy
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-8 font-sans font-bold text-[11px] tracking-widest uppercase">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href.replace('#', '');
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className={`relative py-2 transition-colors duration-200 cursor-pointer ${
                      isActive ? 'text-secondary' : 'text-primary hover:text-secondary'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="activeIndicator"
                        className="absolute bottom-0 left-0 w-full h-[3px] bg-secondary rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Desktop CTA Button */}
            <div className="hidden md:flex items-center gap-4">
              <a
                href="tel:+917822867278"
                className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-widest transition-all duration-300 hover:shadow-xl shadow-primary/10 active:scale-95 border border-transparent"
              >
                <PhoneCall className="h-3.5 w-3.5 text-secondary" />
                <span>Call Now</span>
              </a>
            </div>

            {/* Mobile Menu Icon */}
            <button
              onClick={toggleMenu}
              className="md:hidden flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-50 text-primary border border-slate-100 hover:bg-slate-100 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer menu with overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleMenu}
              className="fixed inset-0 z-50 bg-primary/45 backdrop-blur-sm md:hidden"
            />

            {/* Sidebar */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', bounce: 0.05, duration: 0.4 }}
              className="fixed top-0 right-0 h-full w-[80%] max-w-sm bg-white shadow-2xl z-50 p-6 md:hidden flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                  <a href="#home" className="flex items-center gap-2" onClick={(e) => handleLinkClick(e, '#home')}>
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary text-white">
                      <Pill className="h-4.5 w-4.5 rotate-45" />
                    </div>
                    <span className="text-lg font-bold font-heading text-primary">
                      Ashirvad <span className="text-secondary">Chemist</span>
                    </span>
                  </a>
                  <button
                    onClick={toggleMenu}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-50 text-primary border border-slate-100"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <nav className="flex flex-col gap-4 py-8">
                  {NAV_ITEMS.map((item, idx) => {
                    const isActive = activeSection === item.href.replace('#', '');
                    return (
                      <motion.a
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        key={item.href}
                        href={item.href}
                        onClick={(e) => handleLinkClick(e, item.href)}
                        className={`block text-lg font-heading font-semibold py-2 px-3 rounded-xl transition-colors ${
                          isActive
                            ? 'bg-secondary/10 text-secondary'
                            : 'text-slate-700 hover:bg-slate-50 hover:text-secondary'
                        }`}
                      >
                        {item.label}
                      </motion.a>
                    );
                  })}
                </nav>
              </div>

              <div className="border-t border-slate-100 pt-6">
                <a
                  href="tel:+917822867278"
                  className="flex items-center justify-center gap-2 bg-secondary hover:bg-secondary-hover text-white py-3.5 rounded-2xl font-bold transition-all duration-300 shadow-lg shadow-secondary/20 active:scale-95"
                >
                  <PhoneCall className="h-5 w-5" />
                  <span>Call +91 78228 67278</span>
                </a>
                <p className="text-center text-xs text-slate-400 mt-4 font-medium">
                  © Ashirvad Chemist. All rights reserved.
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
