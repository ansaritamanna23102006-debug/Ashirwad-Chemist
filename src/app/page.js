'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  Pill, Phone, MapPin, Clock, Mail, ArrowRight, HeartPulse, 
  ShieldCheck, Award, UserCheck, Activity, Check, Search, 
  ChevronDown, ChevronUp, Send, Star, Smile, Sparkles, Plus, 
  PhoneCall, ArrowUpRight, MessageSquare, AlertCircle, ThumbsUp 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock Medicine Database
const MEDICINES_DATA = [
  { id: 1, name: "Accu-Chek Active Strips (50s)", category: "Diabetes Care", type: "Strip Test Pack", price: "₹975", status: "Popular", desc: "Blood glucose monitoring test strips for diabetes management.", dosage: "Pack of 50 Strips", manufacturer: "Roche Diabetes Care" },
  { id: 2, name: "Telmisartan 40mg (BP Control)", category: "Heart Care", type: "Tablet Prescription", price: "₹140", status: "Recommended", desc: "Prescription medicine for managing high blood pressure and cardiac safety.", dosage: "10 Tablets/Strip", manufacturer: "Cipla Ltd" },
  { id: 3, name: "Neurobion Forte B-Complex", category: "Vitamins", type: "Nutritional Capsule", price: "₹38", status: "Popular", desc: "Vitamin B complex with B12 for nerve strength and immunity.", dosage: "30 Tablets/Strip", manufacturer: "Procter & Gamble" },
  { id: 4, name: "Cetaphil Gentle Skin Cleanser", category: "Personal Care", type: "Daily Skin Wash", price: "₹345", status: "Featured", desc: "Dermatologically tested facial skin cleanser for sensitive skin.", dosage: "125ml Bottle", manufacturer: "Galderma Laboratories" },
  { id: 5, name: "Himalaya Baby Powder (200g)", category: "Baby Care", type: "Talcum Care", price: "₹160", status: "Available", desc: "Gentle baby powder formulated with natural herbal elements.", dosage: "200g Pack", manufacturer: "Himalaya Wellness" },
  { id: 6, name: "Dettol Antiseptic Liquid 250ml", category: "First Aid", type: "Liquid Sanitizer", price: "₹112", status: "Featured", desc: "First-aid liquid for cuts, bites, abrasions, and home sanitation.", dosage: "250ml Bottle", manufacturer: "Reckitt Benckiser" },
  { id: 7, name: "OneTouch Select Plus Strips (25s)", category: "Diabetes Care", type: "Strip Test Pack", price: "₹650", status: "Available", desc: "Easy blood sugar monitoring strips with ultra precision.", dosage: "Pack of 25 Strips", manufacturer: "LifeScan IP" },
  { id: 8, name: "Amlodipine 5mg (Hypertension)", category: "Heart Care", type: "Tablet Prescription", price: "₹75", status: "Recommended", desc: "Calcium channel blocker prescription pills for hypertension control.", dosage: "15 Tablets/Strip", manufacturer: "Sun Pharma" },
  { id: 9, name: "Zincovit Multivitamin & Minerals", category: "Vitamins", type: "Health Supplement", price: "₹110", status: "Popular", desc: "Daily dietary supplement with essential vitamins and trace minerals.", dosage: "15 Tablets/Strip", manufacturer: "Apex Laboratories" },
  { id: 10, name: "Sebamed Baby Wash Extra Soft", category: "Baby Care", type: "Daily Baby Bath", price: "₹420", status: "Popular", desc: "pH balanced soap-free formulation for delicate newborn skin.", dosage: "200ml Bottle", manufacturer: "Sebapharma GmbH" },
];

const CATEGORIES = ["All", "Diabetes Care", "Heart Care", "Vitamins", "Personal Care", "Baby Care", "First Aid"];

const SERVICES_DATA = [
  { title: "Prescription Medicines", desc: "Licensed pharmacists ensuring correct dispensing of critical medical drugs and Schedule H treatments.", icon: Pill },
  { title: "OTC Medicines", desc: "Immediate access to safe over-the-counter formulations for fast symptom relief and common ailments.", icon: Plus },
  { title: "Healthcare Products", desc: "Digital thermometers, nebulizers, braces, and personal diagnostics from top global brands.", icon: ShieldCheck },
  { title: "Diabetes Care", desc: "Full spectrum of blood glucose monitoring kits, test strips, lancing devices, and dietary items.", icon: Activity },
  { title: "BP Monitoring Products", desc: "Clinically validated upper-arm and wrist electronic blood pressure monitoring devices.", icon: HeartPulse },
  { title: "Medical Essentials", desc: "First aid kits, medical cotton, sterile surgical dressings, band-aids, and immediate sanitizers.", icon: Award },
  { title: "Wellness Products", desc: "Nutritional supplements, organic health juices, weight management kits, and multivitamin mixes.", icon: Sparkles },
  { title: "Daily Health Needs", desc: "Comprehensive baby skincare, premium oral hygiene, body washes, and basic family protection.", icon: Smile },
];

const WHY_CHOOSE_US_DATA = [
  { title: "Genuine Medicines", desc: "100% genuine medical stocks procured directly from authorized pharmaceutical distributors.", icon: Check },
  { title: "Licensed Pharmacy", desc: "Fully certified pharmacy matching strict regulatory guidelines and storage standards.", icon: UserCheck },
  { title: "Trusted Service", desc: "Dedicated local healthcare partner offering premium care and precise prescription handling.", icon: ThumbsUp },
  { title: "Healthcare Guidance", desc: "Expert pharmacists always available to explain dosage, storage, and potential drug interactions.", icon: Award },
  { title: "Fast Availability", desc: "Broad inventory of chronic and acute care drugs, minimizing waiting times and delays.", icon: Sparkles },
  { title: "Customer Support", desc: "Open 7 days a week, from 8:00 AM to 11:00 PM, to assist you with emergency medications.", icon: MessageSquare },
];

const TESTIMONIALS_DATA = [
  { name: "Rajesh K. Sharma", text: "Finding genuine medications for my father's heart condition is always stress-free at Ashirvad Medical. Their staff is extremely professional, and they verify prescription dosages carefully.", role: "Chronic Care Patient Son", rating: 5 },
  { name: "Dr. Anjali Patil", text: "As a practicing physician, I highly recommend Ashirvad Medical to my patients. Their inventory of diabetes care monitors and vital medicines is consistently authentic and properly stored.", role: "General Practitioner", rating: 5 },
  { name: "Amit S. Viswakarma", text: "Their fast response on WhatsApp has saved me multiple times. I just send a photo of the prescription, and they keep the medicines packed for quick pick-up. Exceptional service!", role: "Regular Customer", rating: 5 },
  { name: "Meera R. Joshi", text: "I regularly buy baby care products and multivitamin supplements from here. The store layout is premium, clean, and the staff guides me through top-rated brands with patience.", role: "Family Wellness Client", rating: 5 }
];

const FAQS_DATA = [
  { q: "Do you deliver medicines directly to homes?", a: "Yes! We offer fast delivery of healthcare products and genuine medicines to surrounding areas. Just contact us via WhatsApp (+91 78228 67278) or call directly to check delivery schedules for your location." },
  { q: "Are all products at Ashirvad Medical genuine?", a: "Absolutely. We procure our entire inventory directly from authorized distributor partners and certified manufacturers. Every medicine undergoes strict batch checking and expires-verifications." },
  { q: "Do I need a prescription to buy medicines?", a: "For Schedule H, Schedule X, and other critical prescription drugs, a valid medical prescription from a registered medical practitioner is legally mandatory. OTC medicines, general wellness, and everyday healthcare accessories can be purchased without a prescription." },
  { q: "What are your store operating hours?", a: "We are open 7 days a week, including Sundays and public holidays, from 8:00 AM to 11:00 PM, ensuring you always have access to essential health coverage." },
  { q: "Do you stock specialized diabetes and cardiac care items?", a: "Yes, we maintain a dedicated supply of diabetes care supplies (glucometers, test strips, insulin syringe pens) and cardiovascular diagnostic kits from global trusted brands like Accu-Chek, OneTouch, and Omron." }
];

export default function HomePage() {
  // Medicines Search & Category States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Testimonials Carousel State
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // FAQ Accordion State
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  // Form States
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '' });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // Newsletter State
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  // Auto-slide testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Filter medicines
  const filteredMedicines = MEDICINES_DATA.filter((med) => {
    const matchesCategory = selectedCategory === 'All' || med.category === selectedCategory;
    const matchesSearch = med.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          med.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          med.manufacturer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Handle Inquiry Form Submission
  const validateForm = () => {
    let errors = {};
    if (!formData.name.trim()) errors.name = "Name is required";
    if (!formData.phone.trim()) {
      errors.phone = "Phone number is required";
    } else if (!/^\+?[0-9\s-]{10,14}$/.test(formData.phone)) {
      errors.phone = "Please enter a valid 10-digit phone number";
    }
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Please enter a valid email address";
    }
    if (!formData.message.trim()) errors.message = "Message cannot be empty";
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    // Mock API request delay
    setTimeout(() => {
      setIsSubmitting(false);
      setShowToast(true);
      setFormData({ name: '', phone: '', email: '', message: '' });
      setTimeout(() => setShowToast(false), 5000);
    }, 1800000 / 1000000 + 1500); // ~1.5 seconds mock delay
  };

  // Handle Newsletter Submission
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail)) return;
    setNewsletterSubmitted(true);
    setNewsletterEmail('');
    setTimeout(() => setNewsletterSubmitted(false), 4000);
  };

  const handleLinkClick = (e, targetId) => {
    e.preventDefault();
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
    <div className="relative">
      
      {/* Dynamic Success Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.9 }}
            className="fixed top-24 left-1/2 transform -translate-x-1/2 z-50 bg-white border-2 border-accent text-primary px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3.5 max-w-md w-[90%]"
          >
            <div className="h-10 w-10 rounded-full bg-accent/15 flex items-center justify-center shrink-0">
              <Check className="h-5.5 w-5.5 text-accent" />
            </div>
            <div>
              <h4 className="text-sm font-bold">Inquiry Sent Successfully</h4>
              <p className="text-xs text-muted">Our pharmacist will contact you shortly.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. HERO SECTION */}
      <section
        id="home"
        className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-b from-secondary/5 via-white to-light-surface overflow-hidden py-16 md:py-24 border-b border-secondary/5"
      >
        <div className="absolute top-1/4 left-10 h-80 w-80 rounded-full bg-secondary/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 h-[450px] w-[450px] rounded-full bg-accent/5 blur-3xl pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#14b8a605_1px,transparent_1px),linear-gradient(to_bottom,#14b8a605_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Side: Typography */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7 space-y-6 md:space-y-8 text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-secondary/15 shadow-sm text-xs font-bold text-secondary uppercase tracking-widest">
                <ShieldCheck className="h-4.5 w-4.5 text-secondary shrink-0" />
                <span>Certified Genuine Medicines</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-primary leading-[1.15] font-heading">
                Your Trusted Partner <br />
                in <span className="text-gradient-teal-green">Health & Wellness</span>
              </h1>

              <p className="text-sm sm:text-base text-muted max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans font-medium">
                Providing genuine prescription medicines, daily health essentials, wellness formulations, and professional pharmacy support for your entire family.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a href="tel:+917822867278" className="w-full sm:w-auto">
                  <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest shadow-xl shadow-primary/10 transition-all duration-300 hover:shadow-2xl active:scale-95">
                    <PhoneCall className="h-4 w-4 text-secondary" />
                    <span>Call Now</span>
                  </button>
                </a>
                <a 
                  href="#contact" 
                  onClick={(e) => handleLinkClick(e, 'contact')}
                  className="w-full sm:w-auto"
                >
                  <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-primary border-2 border-slate-200 hover:border-slate-300 px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest transition-all duration-300 active:scale-95">
                    <span>Contact Us</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </a>
              </div>

              {/* Highlights */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-100 max-w-xl mx-auto lg:mx-0">
                {[
                  "Genuine Medicines",
                  "Trusted Pharmacy",
                  "Fast Availability",
                  "Healthcare Support"
                ].map((highlight) => (
                  <div key={highlight} className="flex items-center gap-2">
                    <div className="h-5 w-5 rounded-full bg-accent/15 flex items-center justify-center shrink-0">
                      <Check className="h-3 w-3 text-accent font-extrabold" />
                    </div>
                    <span className="text-xs font-bold text-slate-600">{highlight}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Side: Graphic Illustration */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, x: 30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="lg:col-span-5 flex justify-center items-center relative py-6"
            >
              <div className="relative w-72 h-72 sm:w-85 sm:h-85 lg:w-96 lg:h-96 rounded-3xl bg-white p-6 shadow-2xl border border-secondary/15 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-[-15px] rounded-full border border-secondary/10 animate-ping opacity-35 pointer-events-none" />

                {/* Styled Pharmacy Visual SVG */}
                <svg
                  width="100%"
                  height="100%"
                  viewBox="0 0 200 200"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full relative z-10"
                >
                  <circle cx="100" cy="100" r="70" stroke="#14b8a6" strokeWidth="0.75" strokeDasharray="3 3" opacity="0.25" />
                  <circle cx="100" cy="100" r="90" stroke="#14b8a6" strokeWidth="0.5" strokeDasharray="8 4" opacity="0.15" />
                  
                  {/* Floating Pulsing Wave (Heart rate monitor motif) */}
                  <path
                    className="animate-pulse"
                    d="M25 100 H70 L80 60 L90 140 L100 75 L108 120 L116 100 H175"
                    stroke="#14B8A6"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.9"
                  />

                  {/* Stethoscope Graphic */}
                  <g transform="translate(100, 36)">
                    <rect x="-18" y="-18" width="36" height="36" rx="11" fill="#0F172A" filter="drop-shadow(0px 8px 16px rgba(15, 23, 42, 0.35))" />
                    <path d="M-6 0 H6 M0 -6 V6" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" />
                  </g>

                  {/* Pills icons */}
                  <g transform="translate(155, 75)">
                    <circle cx="0" cy="0" r="7" fill="#14B8A6" opacity="0.85" />
                    <path d="M-2.5 0 H2.5 M0 -2.5 V2.5" stroke="white" strokeWidth="1.5" />
                  </g>
                  <g transform="translate(45, 140)">
                    <rect x="-8" y="-12" width="16" height="24" rx="8" fill="#22C55E" opacity="0.15" stroke="#22C55E" strokeWidth="1.5" />
                    <circle cx="0" cy="0" r="3" fill="#22C55E" />
                  </g>
                </svg>

                {/* Floating Badge 1 */}
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-2xl shadow-md border border-slate-100 flex items-center gap-2 animate-bounce" style={{ animationDuration: '4s' }}>
                  <span className="flex h-2 w-2 relative shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22C55E]"></span>
                  </span>
                  <span className="text-[10px] font-bold text-primary uppercase tracking-wider">
                    Store is Open
                  </span>
                </div>

                {/* Floating Badge 2 */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#ECFEFF]/95 border border-secondary/20 p-3.5 rounded-2xl flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-lg bg-secondary text-white flex items-center justify-center font-bold text-sm shrink-0">
                      ✓
                    </div>
                    <div>
                      <p className="text-[9px] text-muted font-bold uppercase tracking-wider">Product Quality</p>
                      <p className="text-xs font-extrabold text-secondary">100% Genuine</p>
                    </div>
                  </div>
                  <div className="h-6 w-[1px] bg-secondary/25" />
                  <div className="text-right">
                    <p className="text-[9px] text-muted font-bold uppercase tracking-wider">Support</p>
                    <p className="text-xs font-extrabold text-primary">Open 7 Days</p>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. HEALTHCARE STATS SECTION */}
      <section className="bg-white py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { count: "5000+", label: "Medicines Available", sub: "Wide therapeutic range" },
              { count: "10,000+", label: "Happy Customers", sub: "Locally trusted for years" },
              { count: "100%", label: "Genuine Products", sub: "Verified batch quality" },
              { count: "7 Days", label: "Support Available", sub: "From 8 AM to 11 PM" }
            ].map((stat, idx) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                key={stat.label}
                className="bg-light-surface border border-slate-100 p-6 rounded-2xl text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="text-3xl sm:text-4xl font-extrabold text-secondary">{stat.count}</h3>
                <p className="text-xs font-bold text-primary mt-2 uppercase tracking-wider">{stat.label}</p>
                <p className="text-[10px] text-slate-500 mt-1 font-medium">{stat.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT SECTION */}
      <section id="about" className="py-20 md:py-28 bg-light-surface relative border-y border-slate-100 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Image Area representation */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-3xl overflow-hidden border border-secondary/15 bg-white p-8 shadow-xl flex flex-col justify-between aspect-square">
                {/* Visual content representing pharmacy store */}
                <div className="absolute top-0 right-0 p-4">
                  <Pill className="h-16 w-16 text-secondary/15 rotate-45" />
                </div>
                
                <div className="space-y-4">
                  <div className="inline-flex items-center justify-center h-12 w-12 rounded-2xl bg-secondary/10 text-secondary">
                    <HeartPulse className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-primary leading-tight font-heading">
                    Sister Brand to Noor Clinic
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed font-medium">
                    Working hand-in-hand to maintain the highest standards of diagnostic accuracy, genuine medication dispensing, and clinical integrity in Maharashtra.
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-100 flex items-center gap-4">
                  <div className="flex -space-x-2.5">
                    <div className="h-9 w-9 rounded-full bg-primary border-2 border-white flex items-center justify-center text-[10px] font-bold text-white">AM</div>
                    <div className="h-9 w-9 rounded-full bg-secondary border-2 border-white flex items-center justify-center text-[10px] font-bold text-white">NC</div>
                  </div>
                  <span className="text-xs font-bold text-primary uppercase tracking-wider">Unified Healthcare Network</span>
                </div>
              </div>
            </motion.div>

            {/* Right Side: Mission & Vision */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7 space-y-6 md:space-y-8"
            >
              <div className="space-y-3">
                <span className="text-xs font-bold text-secondary tracking-widest uppercase block">About Ashirvad Medical</span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-primary font-heading tracking-tight leading-tight">
                  Your Neighbourhood Pharmacy, <br />
                  Elevated to Modern Standards
                </h2>
              </div>

              <p className="text-sm text-slate-500 leading-relaxed font-medium">
                Ashirvad Medical has been built as a modern pharmacy startup model, focused strictly on medication authenticity, proper storage conditions (cold chain stability), and seamless patient-pharmacist interactions.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="h-9 w-9 bg-secondary/10 rounded-xl flex items-center justify-center mb-3">
                    <ShieldCheck className="h-5 w-5 text-secondary" />
                  </div>
                  <h4 className="text-sm font-bold text-primary font-heading">Our Mission</h4>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    To guarantee access to 100% genuine healthcare items, chronic medical regimens, and acute solutions with absolute storage safety.
                  </p>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="h-9 w-9 bg-[#ECFEFF] rounded-xl flex items-center justify-center mb-3">
                    <Sparkles className="h-5 w-5 text-secondary" />
                  </div>
                  <h4 className="text-sm font-bold text-primary font-heading">Our Vision</h4>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    To bridge the local accessibility gap, using digital WhatsApp verification and swift availability of complex diagnostic markers.
                  </p>
                </div>
              </div>

              <blockquote className="border-l-4 border-accent pl-4 py-1.5 italic text-sm text-primary font-semibold bg-white rounded-r-xl pr-3 shadow-sm border-r border-y border-slate-100">
                &ldquo;We are committed to preserving absolute pharmaceutical trust. Every batch is audited, and cold chain items like insulin are always stored at regulated temperatures.&rdquo;
              </blockquote>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 4. SERVICES SECTION */}
      <section id="services" className="py-20 md:py-28 bg-white scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-secondary tracking-widest uppercase block">Our Services & Expertise</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary font-heading tracking-tight">
              Comprehensive Pharmacy Care & Essentials
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed font-medium">
              We provide an extensive range of specialized pharmaceutical care, medical devices, and everyday health utilities.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES_DATA.map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: idx * 0.05 }}
                  key={service.title}
                  className="bg-white border border-slate-150 p-6 rounded-2xl shadow-sm premium-shadow-hover hover:border-secondary flex flex-col justify-between group"
                >
                  <div>
                    <div className="h-12 w-12 rounded-2xl bg-secondary/5 text-secondary flex items-center justify-center mb-4 transition-all group-hover:bg-secondary group-hover:text-white shadow-inner">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-base font-bold text-primary font-heading transition-colors group-hover:text-secondary">
                      {service.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-2.5 leading-relaxed font-medium">
                      {service.desc}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center gap-1 text-[10px] font-bold text-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span>Learn More</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FEATURED MEDICINES SECTION */}
      <section id="medicines" className="py-20 md:py-28 bg-light-surface border-y border-slate-100 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-bold text-secondary tracking-widest uppercase block">Portfolio Showcase</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary font-heading tracking-tight">
              Featured Medicines & Wellness Range
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed font-medium">
              Browse our selection of popular and highly sought-after wellness products. Use categories or search to filter stock availability.
            </p>
          </div>

          {/* Search and Filters Container */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6 mb-10 max-w-4xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search by medicine name, brand, use, or manufacturer..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 bg-light-surface rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary text-sm font-medium transition-all"
              />
            </div>

            {/* Categories pills scrollable row */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap tracking-wider uppercase transition-all ${
                    selectedCategory === cat
                      ? 'bg-secondary text-white shadow-md shadow-secondary/15'
                      : 'bg-light-surface text-slate-600 hover:bg-slate-100 border border-slate-200/50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Medicines Cards Display Grid */}
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
          >
            <AnimatePresence mode="popLayout">
              {filteredMedicines.map((med) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  key={med.id}
                  className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm premium-shadow-hover flex flex-col justify-between relative overflow-hidden"
                >
                  {/* Status Tag */}
                  <span className={`absolute top-4 right-4 text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full ${
                    med.status === 'Popular' ? 'bg-amber-100 text-amber-700' :
                    med.status === 'Recommended' ? 'bg-emerald-100 text-emerald-700' :
                    med.status === 'Featured' ? 'bg-indigo-100 text-indigo-700' :
                    'bg-slate-100 text-slate-700'
                  }`}>
                    {med.status}
                  </span>

                  <div>
                    {/* Simulated medicine image illustration */}
                    <div className="h-28 w-full bg-light-surface rounded-xl flex items-center justify-center mb-4 border border-slate-100 shadow-inner group">
                      <div className="h-14 w-14 rounded-full bg-secondary/10 flex items-center justify-center text-secondary relative">
                        <Pill className="h-7 w-7 rotate-45" />
                        <span className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-accent border-2 border-white flex items-center justify-center" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-secondary uppercase tracking-widest">{med.category}</p>
                      <h3 className="text-base font-bold text-primary font-heading tracking-tight leading-snug">{med.name}</h3>
                      <p className="text-[10px] text-slate-500 font-bold">{med.dosage} · {med.manufacturer}</p>
                      <p className="text-xs text-slate-500 mt-2.5 leading-relaxed font-medium line-clamp-2">{med.desc}</p>
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-50 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] font-bold text-slate-400 uppercase block tracking-wider">Retail Price</span>
                      <span className="text-lg font-extrabold text-primary">{med.price}</span>
                    </div>
                    
                    <a 
                      href="#contact"
                      onClick={(e) => handleLinkClick(e, 'contact')}
                      className="flex items-center gap-1.5 bg-primary hover:bg-primary-hover text-white text-[10px] font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl transition-colors active:scale-95"
                    >
                      <span>Inquire Stock</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {filteredMedicines.length === 0 && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full bg-white border border-slate-150 p-12 rounded-2xl text-center max-w-lg mx-auto"
              >
                <AlertCircle className="h-10 w-10 text-secondary mx-auto mb-3" />
                <h4 className="text-base font-bold text-primary font-heading">No Medicines Found</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  We might still have this in stock. Please contact our pharmacist directly on WhatsApp (+91 78228 67278) or fill the inquiry form to confirm.
                </p>
              </motion.div>
            )}
          </motion.div>

        </div>
      </section>

      {/* 6. WHY CHOOSE US SECTION */}
      <section className="py-20 md:py-28 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-secondary tracking-widest uppercase block">Our Standard of Trust</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary font-heading tracking-tight">
              Why Choose Ashirvad Medical?
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed font-medium">
              We stand apart from local retail stores. We manage a regulated, premium pharmaceutical distribution ecosystem designed to inspire trust.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {WHY_CHOOSE_US_DATA.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  key={item.title}
                  className="bg-light-surface border border-slate-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all border-l-4 border-l-secondary"
                >
                  <div className="h-10 w-10 rounded-xl bg-secondary/5 text-secondary flex items-center justify-center mb-4 shadow-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm font-bold text-primary font-heading tracking-tight">{item.title}</h3>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed font-medium">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. HEALTHCARE BANNER */}
      <section className="relative overflow-hidden py-16 md:py-20 bg-gradient-to-r from-primary via-primary-hover to-[#1E293B] text-white">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />
        <div className="absolute top-0 left-1/4 h-[300px] w-[300px] rounded-full bg-secondary/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading tracking-tight">
              Your Family&apos;s Health Comes First
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
              We stock authentic critical medicines, BP monitors, glucose test strips and infant dietary formulas. Contact our pharmacist for fast order setup.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <a 
              href="#contact" 
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary-hover text-white px-8 py-3.5 rounded-full font-bold text-xs uppercase tracking-widest transition-all duration-300 hover:shadow-xl shadow-secondary/15 active:scale-95 border border-transparent"
            >
              <span>Contact Us Today</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* 8. TESTIMONIALS SECTION */}
      <section className="py-20 md:py-28 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-secondary tracking-widest uppercase block">Patient Reviews</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary font-heading tracking-tight">
              What Our Community Says
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed font-medium">
              We take pride in providing compassionate health guidance and authentic supplies. Here is real feedback from our regular clients.
            </p>
          </div>

          <div className="max-w-4xl mx-auto relative bg-light-surface rounded-3xl p-8 md:p-12 border border-slate-100 shadow-sm overflow-hidden">
            
            {/* Background Quotes decoration */}
            <span className="absolute top-2 left-6 text-7xl font-serif text-secondary/10 select-none pointer-events-none">&ldquo;</span>
            
            {/* Carousel Content */}
            <div className="relative min-h-[160px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTestimonial}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-5"
                >
                  {/* Stars */}
                  <div className="flex gap-1">
                    {[...Array(TESTIMONIALS_DATA[activeTestimonial].rating)].map((_, i) => (
                      <Star key={i} className="h-4.5 w-4.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <p className="text-sm sm:text-base text-primary font-medium leading-relaxed italic">
                    &ldquo;{TESTIMONIALS_DATA[activeTestimonial].text}&rdquo;
                  </p>

                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 bg-secondary text-white rounded-full flex items-center justify-center font-bold text-xs">
                      {TESTIMONIALS_DATA[activeTestimonial].name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-primary font-heading">{TESTIMONIALS_DATA[activeTestimonial].name}</h4>
                      <p className="text-[10px] text-slate-400 font-bold tracking-wide uppercase">{TESTIMONIALS_DATA[activeTestimonial].role}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Dots */}
            <div className="flex justify-center gap-2.5 mt-8">
              {TESTIMONIALS_DATA.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`h-2 rounded-full transition-all ${
                    activeTestimonial === idx ? 'w-6 bg-secondary' : 'w-2 bg-slate-300'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQ SECTION */}
      <section id="faq" className="py-20 md:py-28 bg-light-surface border-y border-slate-100 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-secondary tracking-widest uppercase block">Common Questions</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary font-heading tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed font-medium">
              Everything you need to know about medicine requirements, timings, WhatsApp ordering, and certified product stock.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {FAQS_DATA.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm transition-all"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-5 text-left font-bold text-primary font-heading text-sm sm:text-base hover:text-secondary transition-colors"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5 text-secondary shrink-0" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-slate-400 shrink-0" />
                    )}
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="p-5 pt-0 text-xs sm:text-sm text-slate-500 leading-relaxed border-t border-slate-50 font-medium">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. CONTACT SECTION */}
      <section id="contact" className="py-20 md:py-28 bg-white scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Store Details */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 space-y-6 md:space-y-8"
            >
              <div className="space-y-3">
                <span className="text-xs font-bold text-secondary tracking-widest uppercase block">Get In Touch</span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-primary font-heading tracking-tight leading-tight">
                  Reach Out for Medicine Stock & Support
                </h2>
                <p className="text-sm text-slate-500 leading-relaxed font-medium">
                  We are conveniently located next to Noor Clinic in Ambernath. Contact us by phone, email, or fill out the direct inquiry form.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  { icon: Phone, title: "Phone Line", detail: "+91 78228 67278", sub: "Press 1 for immediate pharmacist query" },
                  { icon: Mail, title: "Email Support", detail: "ashirvad@gmail.com", sub: "General feedback & bulk supplies queries" },
                  { icon: Clock, title: "Working Hours", detail: "Mon – Sun: 8:00 AM – 11:00 PM", sub: "Open on Sundays and Holidays" },
                  { icon: MapPin, title: "Store Location", detail: "Near Noor Clinic, Ambernath, Maharashtra", sub: "PIN 421501" }
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex gap-4 p-4 rounded-2xl bg-light-surface border border-slate-100 shadow-sm">
                      <div className="h-10 w-10 bg-secondary/5 border border-secondary/15 text-secondary rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-primary tracking-wide uppercase">{item.title}</h4>
                        <p className="text-sm font-extrabold text-secondary mt-1">{item.detail}</p>
                        <p className="text-[10px] text-slate-500 font-bold">{item.sub}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Right Column: Inquiry Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7 bg-light-surface border border-slate-150 rounded-3xl p-6 md:p-8 shadow-md"
            >
              <h3 className="text-lg font-bold text-primary font-heading mb-6 tracking-tight">Send Stock or Medicine Inquiry</h3>
              
              <form onSubmit={handleFormSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Full Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Rajesh Patil"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      disabled={isSubmitting}
                      className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary text-sm font-medium transition-all ${
                        formErrors.name ? 'border-red-500 ring-2 ring-red-500/10' : 'border-slate-200'
                      }`}
                    />
                    {formErrors.name && (
                      <span className="text-[10px] text-red-500 font-bold flex items-center gap-1">
                        <AlertCircle className="h-3.5 w-3.5" />
                        <span>{formErrors.name}</span>
                      </span>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Phone Number *</label>
                    <input
                      type="tel"
                      placeholder="e.g. 7822867278"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      disabled={isSubmitting}
                      className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary text-sm font-medium transition-all ${
                        formErrors.phone ? 'border-red-500 ring-2 ring-red-500/10' : 'border-slate-200'
                      }`}
                    />
                    {formErrors.phone && (
                      <span className="text-[10px] text-red-500 font-bold flex items-center gap-1">
                        <AlertCircle className="h-3.5 w-3.5" />
                        <span>{formErrors.phone}</span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Email Address (Optional)</label>
                  <input
                    type="email"
                    placeholder="e.g. rajesh@gmail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    disabled={isSubmitting}
                    className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary text-sm font-medium transition-all ${
                      formErrors.email ? 'border-red-500 ring-2 ring-red-500/10' : 'border-slate-200'
                    }`}
                  />
                  {formErrors.email && (
                    <span className="text-[10px] text-red-500 font-bold flex items-center gap-1">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{formErrors.email}</span>
                    </span>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Medicine Stock or Inquiry Message *</label>
                  <textarea
                    rows={4}
                    placeholder="List the medicines and pack quantities you need. (e.g. Accu-Chek Active Strips 1 Pack, Telmisartan 40mg 2 Strips)"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    disabled={isSubmitting}
                    className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary text-sm font-medium transition-all resize-none ${
                      formErrors.message ? 'border-red-500 ring-2 ring-red-500/10' : 'border-slate-200'
                    }`}
                  />
                  {formErrors.message && (
                    <span className="text-[10px] text-red-500 font-bold flex items-center gap-1">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{formErrors.message}</span>
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 bg-secondary hover:bg-secondary-hover disabled:bg-slate-400 text-white font-bold text-xs uppercase tracking-widest py-4 rounded-xl transition-all duration-300 shadow-md shadow-secondary/15 active:scale-95 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      <span>Validating Prescription...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Submit Inquiry</span>
                    </>
                  )}
                </button>
              </form>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 11. GOOGLE MAP SECTION */}
      <section className="bg-light-surface py-8 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-secondary/15 shadow-lg overflow-hidden bg-white p-3 aspect-[16/7] min-h-[300px] flex">
            {/* Leaflet/Google iframe representation mapping Ambernath West Complex */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!11m18!1m12!1m3!1d3768.966453535923!2d73.19098737525381!3d19.196641887002016!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be795a94747ebc7%3A0xe54c15383569c70b!2sAmbernath%20West%20Station%20Complex!5e0!3m2!1sen!2sin!4v1718529000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, borderRadius: '1.25rem' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ashirvad Medical location map"
            />
          </div>
        </div>
      </section>

      {/* 12. NEWSLETTER SECTION */}
      <section className="py-16 md:py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-secondary/5 to-accent/5 border border-secondary/10 max-w-4xl mx-auto rounded-3xl p-8 md:p-12 shadow-sm text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <Mail className="h-28 w-28 text-secondary" />
            </div>

            <div className="max-w-xl mx-auto space-y-6 relative z-10">
              <div className="space-y-3">
                <span className="text-xs font-bold text-secondary tracking-widest uppercase block">Stay Informed</span>
                <h3 className="text-2xl font-extrabold text-primary font-heading tracking-tight">
                  Subscribe to Our Health Newsletter
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">
                  Receive monthly safety updates, new medical device stock listings, health recommendations and seasonal healthcare advice.
                </p>
              </div>

              {newsletterSubmitted ? (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-accent/10 border border-accent/25 text-accent font-bold py-3.5 px-6 rounded-xl text-xs sm:text-sm tracking-wide"
                >
                  ✓ Thank you! You have successfully subscribed to health alerts.
                </motion.div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address..."
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="flex-grow px-4 py-3.5 rounded-xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary text-sm font-medium text-primary shadow-inner"
                  />
                  <button
                    type="submit"
                    className="bg-primary hover:bg-primary-hover text-white font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded-xl transition-all duration-300 active:scale-95 shrink-0 shadow-md shadow-primary/10 cursor-pointer"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
