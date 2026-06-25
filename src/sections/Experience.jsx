import React from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Coffee, Briefcase, MessageCircle, Music, Sun, Cloud, Moon, Sunrise } from 'lucide-react';

const experienceMoods = {
  morning: {
    title: 'Morning Sanctuary',
    tagline: 'Breakfast & Quiet Focus',
    description: 'Breathe in the scent of fresh espresso amidst peaceful morning bird calls. Our spaces offer high-speed connectivity, quiet study nooks, and organic breakfast pastries to start your day in harmony.',
    time: '07:00 AM - 11:30 AM',
    idealFor: 'Creative work, quiet journaling, early breakfast meetings.',
    beverage: 'Golden Hour Latte',
    pairing: 'Pistachio Cardamom Bun',
    icon: <Sunrise className="w-8 h-8 text-gold" />,
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=600&auto=format&fit=crop'
  },
  afternoon: {
    title: 'Afternoon Solace',
    tagline: 'Meetings & Organic Brunch',
    description: 'Bright ambient sunbeams illuminate our glass canopy roof. Connect with friends and partners over fresh avocado bowls, slow-steamed matchas, and artisanal sandwiches in a lively botanical environment.',
    time: '12:00 PM - 04:30 PM',
    idealFor: 'Client meetings, social brunches, networking.',
    beverage: 'Morning Dew Matcha',
    pairing: 'Canopy Green Harvest Bowl',
    icon: <Sun className="w-8 h-8 text-gold" />,
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=600&auto=format&fit=crop'
  },
  evening: {
    title: 'Evening Conversations',
    tagline: 'Coffee, Teas & Cozier Whispers',
    description: 'As daylight softens, hanging lights glow warm amber. Cozy up on our custom leather and wood lounges for late-afternoon tea, deep stories, and handcrafted negronis beneath calming forest plants.',
    time: '05:00 PM - 08:30 PM',
    idealFor: 'Romantic dates, quiet readings, unwinding after work.',
    beverage: 'Autumn Wood-Smoke Negroni',
    pairing: 'Forest Truffle Focaccia',
    icon: <MessageCircle className="w-8 h-8 text-gold" />,
    image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=600&auto=format&fit=crop'
  },
  night: {
    title: 'Night Under Canopy',
    tagline: 'Live Acoustics & Fine Dining',
    description: 'Under simulated fireflies and ambient candles, Canopy becomes an elegant hideaway. Enjoy curated tasting menus, wood-oven pizzas, and acoustic live musicians filling the glass lounge.',
    time: '09:00 PM - Midnight',
    idealFor: 'Fine dining, live music appreciation, late night gatherings.',
    beverage: 'Forest Moss Macchiato',
    pairing: 'Autumn Harvest Pizza',
    icon: <Music className="w-8 h-8 text-gold" />,
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=600&auto=format&fit=crop'
  }
};

export const Experience = () => {
  const { activeMood, setActiveMood } = useApp();
  const current = experienceMoods[activeMood] || experienceMoods.morning;

  return (
    <section id="experience" className="relative w-full py-24 bg-forest-dark overflow-hidden border-t border-white/5">
      {/* Dynamic ambient color layers based on active mood */}
      <div className="absolute inset-0 transition-all duration-1000 opacity-30">
        {activeMood === 'morning' && <div className="absolute inset-0 bg-gradient-to-tr from-gold/10 to-sage/5" />}
        {activeMood === 'afternoon' && <div className="absolute inset-0 bg-gradient-to-tr from-[#5E483A]/20 to-beige/5" />}
        {activeMood === 'evening' && <div className="absolute inset-0 bg-gradient-to-tr from-gold/10 to-orange-950/20" />}
        {activeMood === 'night' && <div className="absolute inset-0 bg-gradient-to-tr from-forest-dark to-[#1A120E]" />}
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] tracking-[0.25em] uppercase text-gold font-semibold font-inter">Atmospheres</span>
          <h2 className="text-3xl md:text-5xl font-light text-beige mt-2 font-playfair tracking-wide">
            Sensory Experiences
          </h2>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-4" />
          <p className="text-xs text-sage-light font-light max-w-md mx-auto mt-3">
            Canopy shifts its light, soundscape, and flavors throughout the day to support your natural bio-rhythms.
          </p>
        </div>

        {/* Mood selection selectors */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-16">
          {Object.keys(experienceMoods).map((key) => {
            const item = experienceMoods[key];
            const isSelected = activeMood === key;
            return (
              <button
                key={key}
                onClick={() => setActiveMood(key)}
                className={`p-6 border text-center transition-all duration-500 relative flex flex-col items-center justify-center ${
                  isSelected
                    ? 'border-gold bg-gold/10 shadow-lg'
                    : 'border-white/5 bg-white/5 hover:bg-white/10'
                }`}
              >
                <div className="mb-3">{item.icon}</div>
                <h3 className="text-xs tracking-wider uppercase text-beige font-semibold">{key}</h3>
                <span className="text-[9px] text-sage font-light mt-1">{item.time}</span>
              </button>
            );
          })}
        </div>

        {/* Main Details Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMood}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto glass border border-white/5 p-8 md:p-12 shadow-2xl"
          >
            {/* Visual Panel */}
            <div className="relative h-72 md:h-[400px] overflow-hidden border border-white/5 shadow-2xl">
              <img
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover transition-transform duration-1000 scale-100 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-dark via-transparent to-transparent opacity-85" />
              
              <div className="absolute bottom-6 left-6">
                <span className="text-[9px] tracking-widest text-gold uppercase font-semibold">Active Sanctuary Mode</span>
                <h4 className="text-xl font-light text-beige font-playfair">{current.title}</h4>
              </div>
            </div>

            {/* Info Panel */}
            <div className="flex flex-col justify-between h-full space-y-6">
              <div>
                <span className="text-xs text-gold uppercase tracking-[0.2em] font-semibold">{current.tagline}</span>
                <h3 className="text-2xl md:text-3xl font-light text-beige mt-1 font-playfair tracking-wide">{current.title}</h3>
                <p className="text-xs text-sage-light leading-relaxed mt-4 font-light">{current.description}</p>
              </div>

              <div className="space-y-3.5 border-t border-white/5 pt-5 text-xs font-light">
                <div className="flex justify-between">
                  <span className="text-sage">Timeframe:</span>
                  <span className="text-beige font-semibold font-playfair tracking-wider">{current.time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sage">Ideal For:</span>
                  <span className="text-beige text-right max-w-xs">{current.idealFor}</span>
                </div>
                <div className="flex justify-between items-center p-2.5 bg-gold/5 border border-gold/10 mt-3">
                  <span className="text-gold font-semibold uppercase text-[9px] tracking-widest">Mood Recommendation:</span>
                  <span className="text-beige text-[11px] font-semibold font-playfair">{current.beverage} + {current.pairing}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};
