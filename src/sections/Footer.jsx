import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Compass, Volume2, Sparkles, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';

const Instagram = ({ size = 16, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export const Footer = () => {
  const { setActivePage, setBookingsTab } = useApp();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#D4B483', '#A3B18A']
    });
  };

  return (
    <footer id="contact" className="relative w-full bg-forest-dark border-t border-white/5 pt-20 pb-12 overflow-hidden text-beige font-light">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Col 1: Brand & Tagline (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <button
              onClick={() => {
                setActivePage('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex flex-col items-start group text-left bg-transparent border-none p-0 cursor-pointer"
            >
              <span className="text-2xl font-light tracking-[0.25em] text-beige uppercase group-hover:text-gold transition-colors font-playfair">
                CANOPY
              </span>
              <span className="text-[9px] tracking-[0.2em] text-sage uppercase font-light mt-0.5">
                A Sanctuary Crafted for the Senses.
              </span>
            </button>
            
            <p className="text-xs text-sage-light leading-relaxed max-w-xs font-light font-sans">
              Inspired by the forest canopy, we weave organic architectural design with sustainable ingredients to provide a calm culinary sanctuary.
            </p>
            
            {/* Social links */}
            <div className="flex space-x-4 pt-2">
              <a href="#" className="p-2 border border-white/10 hover:border-gold hover:text-gold transition-all text-beige">
                <Instagram size={14} />
              </a>
              <a href="#" className="p-2 border border-white/10 hover:border-gold hover:text-gold transition-all text-beige">
                <Mail size={14} />
              </a>
              <a href="#" className="p-2 border border-white/10 hover:border-gold hover:text-gold transition-all text-beige">
                <Compass size={14} />
              </a>
            </div>
          </div>

          {/* Col 2: Opening Hours (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs tracking-widest uppercase text-gold font-semibold font-inter">Opening Hours</h4>
            <div className="space-y-2 text-xs text-sage-light font-sans">
              <div className="flex justify-between border-b border-white/5 pb-1">
                <span>Monday - Friday</span>
                <span className="text-beige font-medium">07:00 AM - 10:00 PM</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-1">
                <span>Saturday</span>
                <span className="text-beige font-medium">08:00 AM - 11:00 PM</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-1">
                <span>Sunday Brunch</span>
                <span className="text-beige font-medium">08:00 AM - Midnight</span>
              </div>
            </div>
            <p className="text-[10px] text-sage font-light italic">Live acoustics every Sunday night.</p>
          </div>

          {/* Col 3: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs tracking-widest uppercase text-gold font-semibold font-inter">Quick Links</h4>
            <div className="flex flex-col space-y-2 text-xs items-start">
              <button
                onClick={() => {
                  setActivePage('home');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-sage-light hover:text-gold transition-colors font-sans text-left bg-transparent border-none p-0 cursor-pointer"
              >
                Home
              </button>
              <button
                onClick={() => {
                  setActivePage('story');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-sage-light hover:text-gold transition-colors font-sans text-left bg-transparent border-none p-0 cursor-pointer"
              >
                Our Story
              </button>
              <button
                onClick={() => {
                  setActivePage('menu');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-sage-light hover:text-gold transition-colors font-sans text-left bg-transparent border-none p-0 cursor-pointer"
              >
                Botanical Menu
              </button>
              <button
                onClick={() => {
                  setActivePage('bookings');
                  setBookingsTab('reserve');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-sage-light hover:text-gold transition-colors font-sans text-left bg-transparent border-none p-0 cursor-pointer"
              >
                Reservations
              </button>
              <button
                onClick={() => {
                  setActivePage('bookings');
                  setBookingsTab('member');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-sage-light hover:text-gold transition-colors font-sans text-left bg-transparent border-none p-0 cursor-pointer"
              >
                Society Tiers
              </button>
            </div>
          </div>

          {/* Col 4: Newsletter Signup (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs tracking-widest uppercase text-gold font-semibold font-inter">Newsletter</h4>
            <p className="text-xs text-sage-light font-sans font-light leading-relaxed">
              Join the Society letter for seasonal recipe announcements and invitation codes.
            </p>

            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-3.5 bg-gold/15 border border-gold/45 text-gold text-xs flex items-center space-x-2"
              >
                <CheckCircle2 size={14} className="text-gold" />
                <span>Joined Canopy Letter!</span>
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col space-y-2">
                <input
                  type="email"
                  required
                  placeholder="name@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 p-3 text-xs text-beige focus:outline-none focus:border-gold transition-colors font-sans font-light"
                />
                <button
                  type="submit"
                  className="btn-premium py-3 bg-gold hover:bg-gold-light text-forest text-[10px] font-semibold tracking-wider uppercase transition-all shadow-md"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>

        </div>

        <hr className="border-white/5 my-8" />

        {/* Bottom copyright details */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-[10px] text-sage/75 uppercase tracking-widest font-sans">
          <span>© {new Date().getFullYear()} CANOPY Café. All rights reserved.</span>
          <span className="mt-2 sm:mt-0">Designed by Antigravity Studio.</span>
        </div>

      </div>
    </footer>
  );
};
