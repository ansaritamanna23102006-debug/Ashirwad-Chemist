'use client';

import React from 'react';
import { Pill, Phone, MapPin, Clock, Facebook, Instagram, Twitter, Mail, ArrowRight, HeartPulse } from 'lucide-react';
import { motion } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Medicines & Wellness', href: '#medicines' },
  { label: 'Contact Us', href: '#contact' },
];

const SERVICES = [
  'Prescription Medicines',
  'OTC Medicines',
  'Healthcare Products',
  'Diabetes Care Essentials',
  'BP Monitoring Products',
  'Medical Essentials & Wellness',
];

const HOURS = [
  { days: 'Monday – Sunday', slots: ['8:00 AM – 11:00 PM'] },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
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
    <footer className="bg-[#0B1120] text-slate-400 relative overflow-hidden">
      {/* Top gradient accent line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-secondary/40 to-transparent" />

      {/* Background blur shapes */}
      <div className="absolute -top-48 -right-48 w-[500px] h-[500px] rounded-full bg-secondary/5 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-accent/5 blur-3xl pointer-events-none" />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12"
        >
          {/* Column 1: Brand Identity */}
          <div className="flex flex-col justify-start">
            <a 
              href="#home" 
              onClick={(e) => handleLinkClick(e, '#home')}
              className="inline-flex items-center gap-2.5 group mb-5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-secondary to-secondary-hover text-white shadow-lg shadow-secondary/20 group-hover:scale-105 transition-transform duration-200">
                <Pill className="h-5 w-5 rotate-45" />
              </div>
              <div className="leading-tight">
                <span className="block text-lg font-extrabold text-white font-heading tracking-tight leading-none">
                  Ashirvad <span className="text-secondary">Medical</span>
                </span>
                <span className="text-[10px] text-slate-500 tracking-widest uppercase">Premium Pharmacy</span>
              </div>
            </a>

            <p className="text-sm text-slate-400 leading-relaxed mb-5">
              Providing genuine medicines, healthcare essentials, wellness products and trusted pharmacy services for your family.
            </p>

            {/* Licensing trust badge */}
            <div className="bg-secondary/5 border border-secondary/10 rounded-xl px-4 py-3 text-xs space-y-1 mb-6">
              <div className="flex items-center gap-2 text-secondary font-semibold">
                <HeartPulse className="h-3.5 w-3.5" />
                <span>Licensed Retail Pharmacy</span>
              </div>
              <p className="text-slate-500">100% Genuine Certified Healthcare Products</p>
            </div>

            {/* Social Icons */}
            <div className="flex gap-3">
              {[
                { icon: Facebook, label: 'Facebook', href: '#' },
                { icon: Instagram, label: 'Instagram', href: '#' },
                { icon: Twitter, label: 'Twitter / X', href: '#' },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="h-9 w-9 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 text-slate-500 hover:bg-secondary/25 hover:text-secondary hover:border-secondary/40 active:scale-95 transition-all duration-200"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-heading font-bold text-sm mb-5 uppercase tracking-widest text-[11px]">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a 
                    href={link.href} 
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="group flex items-center gap-2 text-sm text-slate-400 hover:text-secondary transition-colors duration-200"
                  >
                    <ArrowRight className="h-3.5 w-3.5 text-secondary/40 group-hover:text-secondary group-hover:translate-x-0.5 transition-all duration-200" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="text-white font-heading font-bold text-sm mb-5 uppercase tracking-widest text-[11px]">
              Our Offerings
            </h3>
            <ul className="space-y-3">
              {SERVICES.map((svc) => (
                <li key={svc}>
                  <a 
                    href="#services" 
                    onClick={(e) => handleLinkClick(e, '#services')}
                    className="group flex items-center gap-2 text-sm text-slate-400 hover:text-secondary transition-colors duration-200"
                  >
                    <ArrowRight className="h-3.5 w-3.5 text-secondary/40 group-hover:text-secondary group-hover:translate-x-0.5 transition-all duration-200" />
                    {svc}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="text-white font-heading font-bold text-sm mb-5 uppercase tracking-widest text-[11px]">
              Contact Store
            </h3>
            <ul className="space-y-5">
              <li className="flex gap-3">
                <div className="flex-shrink-0 h-8 w-8 rounded-lg bg-secondary/5 border border-secondary/10 flex items-center justify-center">
                  <MapPin className="h-3.5 w-3.5 text-secondary" />
                </div>
                <p className="text-sm leading-relaxed pt-0.5">
                  Ashirvad Medical Store,<br />
                  Near Noor Clinic, Ambernath, Maharashtra
                </p>
              </li>
              <li className="flex gap-3 items-center">
                <div className="flex-shrink-0 h-8 w-8 rounded-lg bg-secondary/5 border border-secondary/10 flex items-center justify-center">
                  <Phone className="h-3.5 w-3.5 text-secondary" />
                </div>
                <a href="tel:+917822867278" className="text-sm text-slate-400 hover:text-secondary transition-colors font-medium">
                  +91 78228 67278
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <div className="flex-shrink-0 h-8 w-8 rounded-lg bg-secondary/5 border border-secondary/10 flex items-center justify-center">
                  <Mail className="h-3.5 w-3.5 text-secondary" />
                </div>
                <a href="mailto:ashirvad@gmail.com" className="text-sm text-slate-400 hover:text-secondary transition-colors">
                  ashirvad@gmail.com
                </a>
              </li>
              <li className="flex gap-3">
                <div className="flex-shrink-0 h-8 w-8 rounded-lg bg-secondary/5 border border-secondary/10 flex items-center justify-center">
                  <Clock className="h-3.5 w-3.5 text-secondary" />
                </div>
                <div className="space-y-1.5">
                  {HOURS.map((h) => (
                    <div key={h.days}>
                      <p className="text-xs font-bold text-slate-200">{h.days}</p>
                      {h.slots.map((slot) => (
                        <p key={slot} className="text-xs text-slate-500 font-medium">{slot}</p>
                      ))}
                    </div>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>

      {/* Divider */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
          <p>&copy; {currentYear} <span className="text-slate-400 font-semibold">Ashirvad Medical</span>. All rights reserved.</p>
          <p className="flex items-center gap-1.5 font-medium">
            <HeartPulse className="h-3.5 w-3.5 text-accent" />
            <span>Your Trusted Partner in Health & Wellness</span>
          </p>
          <div className="flex gap-5">
            <a href="#about" onClick={(e) => handleLinkClick(e, '#about')} className="hover:text-secondary transition-colors">About</a>
            <a href="#services" onClick={(e) => handleLinkClick(e, '#services')} className="hover:text-secondary transition-colors">Services</a>
            <a href="#medicines" onClick={(e) => handleLinkClick(e, '#medicines')} className="hover:text-secondary transition-colors">Medicines</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
