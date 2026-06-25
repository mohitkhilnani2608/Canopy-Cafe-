import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Coffee, Leaf, BookOpen, Flame, Sparkles } from 'lucide-react';
import forestBg from '../assets/forest_bg.png';
import { useApp } from '../context/AppContext';

export const Hero = () => {
  const { setActivePage, setBookingsTab } = useApp();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const x = (clientX - window.innerWidth / 2) / 25;
      const y = (clientY - window.innerHeight / 2) / 25;
      setMousePosition({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);



  return (
    <section
      id="home"
      className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-forest-dark"
    >
      {/* Background Image with Parallax */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-300 ease-out scale-110 select-none pointer-events-none"
        style={{
          backgroundImage: `url(${forestBg})`,
          transform: `translate3d(${mousePosition.x * 0.4}px, ${mousePosition.y * 0.4}px, 0) scale(1.1)`
        }}
      />

      {/* Luxury Color Grading Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/85 to-transparent" />
      <div className="absolute inset-0 bg-black/45" />
      <div className="absolute inset-0 bg-radial-gradient-morning opacity-40 mix-blend-color-dodge" />


      {/* Hero Central Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center mt-12 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center space-x-2 border border-gold/25 px-4 py-1.5 rounded-full mb-6 glass-light text-gold text-[10px] font-semibold tracking-[0.2em] uppercase"
        >
          <Sparkles size={11} className="animate-spin-slow" />
          <span>A Sanctuary Crafted for the Senses</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl md:text-7xl font-light text-beige tracking-tight mb-6 font-playfair leading-[1.1]"
        >
          An Escape Above <br />
          <span className="font-serif italic text-gold font-normal">the Everyday</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1.2 }}
          className="max-w-xl text-sm md:text-base text-beige/80 tracking-wide font-light mb-10 leading-relaxed"
        >
          Discover handcrafted botanical infusions, artisanal dining, and unforgettable moments beneath our peaceful green canopy.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1.2 }}
          className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-5 w-full max-w-xs sm:max-w-none"
        >
          <button
            onClick={() => {
              setActivePage('menu');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="btn-premium w-full sm:w-auto px-8 py-4 bg-gold hover:bg-gold-light text-forest font-semibold text-xs tracking-[0.2em] uppercase transition-all duration-300 shadow-xl cursor-pointer"
          >
            Explore Menu
          </button>
          <button
            onClick={() => {
              setActivePage('bookings');
              setBookingsTab('reserve');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="btn-premium w-full sm:w-auto px-8 py-4 bg-transparent text-beige hover:text-gold border border-beige/25 hover:border-gold transition-all duration-300 text-xs tracking-[0.2em] uppercase glass cursor-pointer"
          >
            Reserve Table
          </button>
        </motion.div>
      </div>

      {/* Mouse Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 pointer-events-none"
      >
        <span className="text-[9px] tracking-[0.25em] uppercase text-sage">Scroll Down</span>
        <div className="w-[18px] h-[30px] border border-sage/40 rounded-full flex items-start justify-center p-1.5">
          <motion.div
            animate={{
              y: [0, 8, 0]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            className="w-1 h-1.5 bg-gold rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};
