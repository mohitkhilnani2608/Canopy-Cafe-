import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Volume2, VolumeX, Menu, X, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar = ({ activePage, setActivePage }) => {
  const {
    activeMood,
    setActiveMood,
    soundsEnabled,
    setSoundsEnabled,
    weatherTheme,
    user,
    logout
  } = useApp();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showMoodDropdown, setShowMoodDropdown] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  useEffect(() => {
    setShowMoodDropdown(false);
    setShowProfileDropdown(false);
  }, [activePage]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', name: 'Home' },
    { id: 'story', name: 'Our Story' },
    { id: 'menu', name: 'Menu' },
    { id: 'garden', name: 'The Garden' },
    { id: 'community', name: 'Lounge Life' },
    { id: 'bookings', name: 'Bookings' },
  ];

  const moods = [
    { id: 'morning', label: 'Morning', icon: '🌅' },
    { id: 'afternoon', label: 'Afternoon', icon: '☀️' },
    { id: 'evening', label: 'Evening', icon: '🌇' },
    { id: 'night', label: 'Night', icon: '🌙' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
        scrolled || activePage !== 'home' ? 'py-3.5 glass-dark shadow-xl border-b border-white/5' : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo & Tagline */}
        <button
          onClick={() => setActivePage('home')}
          className="flex flex-col items-start group text-left cursor-pointer"
        >
          <span className="text-xl font-light tracking-[0.25em] text-beige uppercase group-hover:text-gold transition-colors font-playfair">
            CANOPY
          </span>
          <span className="text-[8px] tracking-[0.15em] text-sage-light uppercase font-light">
            Sanctuary of Senses
          </span>
        </button>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-7">
          {navLinks.map((link) => {
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                onClick={() => {
                  setActivePage(link.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`text-[11px] font-medium tracking-[0.2em] uppercase transition-all duration-300 relative py-1 cursor-pointer ${
                  isActive ? 'text-gold' : 'text-beige/80 hover:text-gold'
                } after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-gold ${
                  isActive ? 'after:w-full' : 'hover:after:w-full'
                } after:transition-all after:duration-300`}
              >
                {link.name}
              </button>
            );
          })}
        </div>

        {/* Ambient Settings Controls */}
        <div className="hidden md:flex items-center space-x-4">
          <span className="text-[10px] tracking-wider text-sage border border-sage/20 px-2 py-0.5 rounded-full capitalize">
            Weather: {weatherTheme}
          </span>

          {/* Active Mood selector */}
          <div className="relative">
            <button
              onClick={() => setShowMoodDropdown(!showMoodDropdown)}
              className="flex items-center space-x-1.5 text-xs text-beige/90 hover:text-gold bg-white/5 hover:bg-white/10 border border-beige/10 px-3 py-1.5 rounded-full transition-all cursor-pointer"
            >
              <Clock size={12} className="text-gold" />
              <span className="capitalize">{activeMood} Mood</span>
            </button>

            <AnimatePresence>
              {showMoodDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute right-0 mt-2 w-44 rounded-none glass shadow-2xl border border-gold/20 py-1"
                >
                  {moods.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => {
                        setActiveMood(m.id);
                        setShowMoodDropdown(false);
                      }}
                      className={`w-full flex items-center justify-between px-4 py-2.5 text-left text-xs tracking-wider uppercase transition-colors cursor-pointer ${
                        activeMood === m.id
                          ? 'bg-gold/15 text-gold font-semibold'
                          : 'text-beige hover:bg-white/5'
                      }`}
                    >
                      <span>{m.label}</span>
                      <span>{m.icon}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sound Toggle button */}
          <button
            onClick={() => setSoundsEnabled(!soundsEnabled)}
            className="p-2 rounded-full border border-beige/15 hover:border-gold/30 hover:bg-white/5 transition-all text-beige hover:text-gold cursor-pointer"
            title={soundsEnabled ? 'Mute sounds' : 'Unmute sounds'}
          >
            {soundsEnabled ? (
              <Volume2 size={15} className="animate-pulse text-gold" />
            ) : (
              <VolumeX size={15} />
            )}
          </button>

          {/* Member Profile Menu / Login Button */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                className="flex items-center space-x-2 border border-gold/25 hover:border-gold/60 p-1 pr-3 rounded-full bg-white/5 hover:bg-white/10 transition-all cursor-pointer"
              >
                <img
                  src={user.picture || 'https://www.gravatar.com/avatar?d=mp'}
                  alt={user.name}
                  className="w-6 h-6 rounded-full border border-gold/35 object-cover"
                  referrerPolicy="no-referrer"
                />
                <span className="text-[10px] font-medium tracking-wider text-beige truncate max-w-[80px]">
                  {user.name.split(' ')[0]}
                </span>
              </button>

              <AnimatePresence>
                {showProfileDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute right-0 mt-2 w-44 rounded-none glass shadow-2xl border border-gold/20 py-1"
                  >
                    <button
                      onClick={() => {
                        setActivePage('login');
                        setShowProfileDropdown(false);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="w-full text-left px-4 py-2.5 text-[10px] tracking-wider uppercase text-beige hover:bg-white/5 cursor-pointer"
                    >
                      Dashboard
                    </button>
                    <button
                      onClick={() => {
                        setActivePage('bookings');
                        setShowProfileDropdown(false);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="w-full text-left px-4 py-2.5 text-[10px] tracking-wider uppercase text-beige hover:bg-white/5 cursor-pointer"
                    >
                      Reserve Table
                    </button>
                    <hr className="border-white/5 my-1" />
                    <button
                      onClick={() => {
                        logout();
                        setShowProfileDropdown(false);
                        setActivePage('home');
                      }}
                      className="w-full text-left px-4 py-2.5 text-[10px] tracking-wider uppercase text-gold hover:bg-white/5 cursor-pointer font-semibold"
                    >
                      Log Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <button
              onClick={() => {
                setActivePage('login');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center space-x-1 px-3 py-1.5 border border-gold/30 hover:border-gold hover:bg-gold/10 text-beige hover:text-gold transition-all rounded-full cursor-pointer text-[10px] tracking-widest uppercase font-semibold"
            >
              <span>Login</span>
            </button>
          )}
        </div>

        {/* Hamburger Icon for Mobile */}
        <div className="lg:hidden flex items-center space-x-3">
          <button
            onClick={() => setSoundsEnabled(!soundsEnabled)}
            className="p-1.5 rounded-full border border-beige/10 text-beige cursor-pointer"
          >
            {soundsEnabled ? <Volume2 size={14} className="text-gold" /> : <VolumeX size={14} />}
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-1.5 rounded-full border border-beige/10 text-beige hover:text-gold transition-colors cursor-pointer"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden w-full glass-dark border-b border-white/5 mt-3 px-6 pb-6 overflow-hidden"
          >
            {/* Nav Links */}
            <div className="flex flex-col space-y-3.5 pt-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    setActivePage(link.id);
                    setMobileOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`text-xs tracking-[0.2em] uppercase text-left w-full cursor-pointer ${
                    activePage === link.id ? 'text-gold font-semibold' : 'text-beige/85 hover:text-gold'
                  }`}
                >
                  {link.name}
                </button>
              ))}
              
              {/* Member Portal button in Mobile Menu */}
              <button
                onClick={() => {
                  setActivePage('login');
                  setMobileOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`text-xs tracking-[0.2em] uppercase text-left w-full cursor-pointer border-t border-white/5 pt-3 font-semibold ${
                  activePage === 'login' ? 'text-gold' : 'text-beige/85 hover:text-gold'
                }`}
              >
                {user ? `Dashboard (${user.name.split(' ')[0]})` : 'Member Portal'}
              </button>
              
              {user && (
                <button
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                    setActivePage('home');
                  }}
                  className="text-xs tracking-[0.2em] uppercase text-left w-full cursor-pointer text-gold/80 hover:text-gold"
                >
                  Log Out
                </button>
              )}
            </div>

            <hr className="border-white/5 my-5" />

            {/* Mood selector in Mobile */}
            <div className="flex flex-col space-y-2.5">
              <span className="text-[10px] tracking-widest uppercase text-sage">Select Atmosphere Mood:</span>
              <div className="grid grid-cols-2 gap-2">
                {moods.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => {
                      setActiveMood(m.id);
                      setMobileOpen(false);
                    }}
                    className={`flex items-center justify-between px-3 py-2 text-[10px] tracking-wider uppercase border border-white/5 rounded-none transition-colors cursor-pointer ${
                      activeMood === m.id
                        ? 'bg-gold text-forest font-semibold border-gold'
                        : 'bg-white/5 text-beige hover:bg-white/10'
                    }`}
                  >
                    <span>{m.label}</span>
                    <span>{m.icon}</span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
