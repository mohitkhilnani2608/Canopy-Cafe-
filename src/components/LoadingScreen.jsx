import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Music, Volume2, TreePine } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const LoadingScreen = () => {
  const { isLoaded, setIsLoaded, soundsEnabled, setSoundsEnabled } = useApp();
  const [progress, setProgress] = useState(0);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setShowButton(true);
          return 100;
        }
        return prev + 1;
      });
    }, 25);
    return () => clearInterval(interval);
  }, []);

  const handleEnter = () => {
    // If sounds enabled, trigger a soft chime or nature audio
    if (soundsEnabled) {
      const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2568/2568-84.wav'); // soft chime
      audio.volume = 0.25;
      audio.play().catch(() => {});
    }
    setIsLoaded(true);
  };

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-forest-dark text-beige overflow-hidden"
        >
          {/* Ambient Lighting Overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-forest-dark via-[#172E25] to-[#254A3B] opacity-90" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/10 rounded-full blur-[120px] pointer-events-none" />

          {/* Glowing/Falling Leaves in background of loader */}
          <div className="absolute inset-0 pointer-events-none opacity-40">
            {Array.from({ length: 15 }).map((_, i) => (
              <div
                key={i}
                className="absolute bg-sage/30 rounded-full blur-[1px]"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  width: `${Math.random() * 8 + 4}px`,
                  height: `${Math.random() * 8 + 4}px`,
                  animation: `float-slow ${Math.random() * 8 + 8}s infinite ease-in-out`
                }}
              />
            ))}
          </div>

          {/* Loader Core Content */}
          <div className="relative z-10 flex flex-col items-center max-w-md px-6 text-center">
            {/* Animated Growing Premium Emblem Logo */}
            <div className="w-40 h-40 mb-8 flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-full h-full text-gold fill-none stroke-current">
                {/* Thin elegant outer gold ring */}
                <motion.circle
                  cx="50" cy="50" r="42"
                  stroke="#D4B483"
                  strokeWidth="1"
                  initial={{ pathLength: 0, rotate: -90 }}
                  animate={{ pathLength: progress / 100, rotate: 0 }}
                  transition={{ duration: 2, ease: 'easeInOut' }}
                  className="opacity-60"
                />
                <motion.circle
                  cx="50" cy="50" r="39"
                  stroke="#D4B483"
                  strokeWidth="0.5"
                  strokeDasharray="2, 4"
                  initial={{ pathLength: 0, rotate: 90 }}
                  animate={{ pathLength: progress / 100, rotate: 360 }}
                  transition={{ duration: 2.5, ease: 'easeInOut' }}
                  className="opacity-40"
                />

                {/* Central organic plant shoot */}
                <motion.path
                  d="M50 80 C50 60 50 35 50 20"
                  stroke="#D4B483"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: progress / 100 }}
                  transition={{ duration: 1.8, ease: 'easeOut' }}
                />

                {/* Stylized organic leaf vectors */}
                <motion.path
                  d="M50 20 C43 12 50 6 50 6 C50 6 57 12 50 20"
                  fill="rgba(212, 180, 131, 0.15)"
                  stroke="#D4B483"
                  strokeWidth="1"
                  initial={{ scale: 0, originY: 1 }}
                  animate={{ scale: progress > 80 ? 1 : 0 }}
                  transition={{ type: 'spring', stiffness: 120 }}
                />
                
                <motion.path
                  d="M50 50 Q30 35 25 45 C20 55 35 62 50 50"
                  fill="rgba(163, 177, 138, 0.15)"
                  stroke="#A3B18A"
                  strokeWidth="1.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: progress > 40 ? (progress - 40) / 60 : 0 }}
                  transition={{ duration: 1.2 }}
                />

                <motion.path
                  d="M50 40 Q70 25 75 35 C80 45 65 52 50 40"
                  fill="rgba(163, 177, 138, 0.15)"
                  stroke="#A3B18A"
                  strokeWidth="1.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: progress > 55 ? (progress - 55) / 45 : 0 }}
                  transition={{ duration: 1.0 }}
                />
              </svg>
            </div>

            {/* Logo Reveal */}
            <motion.h1
              initial={{ letterSpacing: '0.2em', opacity: 0 }}
              animate={{ letterSpacing: '0.45em', opacity: 1 }}
              transition={{ delay: 0.5, duration: 1.5 }}
              className="text-4xl font-light text-beige tracking-[0.45em] uppercase mb-2.5 font-playfair"
            >
              CANOPY
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.85 }}
              transition={{ delay: 1, duration: 1 }}
              className="text-[9px] tracking-[0.25em] uppercase text-gold font-semibold mb-9 font-inter"
            >
              A Sanctuary Crafted for the Senses
            </motion.p>

            {/* Progress Percentage */}
            {!showButton && (
              <div className="w-48 h-[1.5px] bg-beige/10 rounded-full overflow-hidden mb-4">
                <div
                  className="h-full bg-gold transition-all duration-100 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            )}

            {/* Sound Prompt + Enter Button */}
            <AnimatePresence>
              {showButton && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex flex-col items-center space-y-5"
                >
                  {/* Sound Activation Option */}
                  <button
                    onClick={() => setSoundsEnabled(!soundsEnabled)}
                    className="flex items-center space-x-2 text-[9px] tracking-widest uppercase text-sage hover:text-gold transition-all border border-sage/20 px-3.5 py-1.5 rounded-full glass-light cursor-pointer"
                  >
                    {soundsEnabled ? (
                      <>
                        <Volume2 size={13} className="text-gold animate-pulse" />
                        <span>Ambient Sound: Enabled</span>
                      </>
                    ) : (
                      <>
                        <Music size={13} />
                        <span>Enable Nature Sounds</span>
                      </>
                    )}
                  </button>

                  {/* Enter Button */}
                  <button
                    onClick={handleEnter}
                    className="btn-premium px-10 py-4 text-xs tracking-[0.25em] uppercase font-semibold text-forest bg-gold hover:bg-gold-light transition-all rounded-none cursor-pointer"
                  >
                    Step Inside
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
