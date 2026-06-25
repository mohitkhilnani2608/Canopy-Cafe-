import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

const eventsList = [
  {
    id: 1,
    title: 'Acoustic Canopy Sessions',
    category: 'Live Music',
    date: 'June 26, 2026',
    time: '08:00 PM - 11:00 PM',
    desc: 'Unwind beneath glowing string lights with acoustic folk and indie sets from local singer-songwriters.',
    daysRemaining: 4,
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 2,
    title: 'Artisanal Coffee & Latte Art Workshop',
    category: 'Workshop',
    date: 'June 28, 2026',
    time: '10:00 AM - 01:00 PM',
    desc: 'Learn espresso extraction ratios and steam silk microfoam to pour beautiful botanical leaf patterns.',
    daysRemaining: 6,
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 3,
    title: 'Summer Solstice Botanical Feast',
    category: 'Festival',
    date: 'July 04, 2026',
    time: '06:00 PM - Late',
    desc: 'Celebrate midsummer with a multi-course botanical tasting menu pairing organic microgreens and lavender dishes.',
    daysRemaining: 12,
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=600&auto=format&fit=crop'
  }
];

export const Events = () => {
  const [ticketStatus, setTicketStatus] = useState({});

  const handleRegister = (id) => {
    setTicketStatus(prev => ({ ...prev, [id]: 'Registered' }));
    confetti({
      particleCount: 50,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: ['#D4B483', '#A3B18A']
    });
    confetti({
      particleCount: 50,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: ['#D4B483', '#A3B18A']
    });
  };

  return (
    <section id="events" className="relative w-full py-24 bg-forest overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] tracking-[0.25em] uppercase text-gold font-semibold font-inter">Gathering Together</span>
          <h2 className="text-3xl md:text-5xl font-light text-beige mt-2 font-playfair tracking-wide">
            Upcoming Events
          </h2>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-4" />
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {eventsList.map((evt) => {
            const isBooked = ticketStatus[evt.id] === 'Registered';
            return (
              <motion.div
                key={evt.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="glass hover:border-gold/25 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-2xl"
              >
                {/* Event Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={evt.image}
                    alt={evt.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-transparent to-transparent opacity-60" />
                  
                  {/* Category tag */}
                  <div className="absolute top-4 left-4 bg-gold text-forest text-[8px] font-bold tracking-widest uppercase px-2 py-0.5">
                    {evt.category}
                  </div>

                  {/* Days Countdown remaining badge */}
                  <div className="absolute bottom-4 right-4 bg-forest-dark/95 border border-gold/30 px-3 py-1 flex items-center space-x-1.5 shadow-lg">
                    <Clock size={11} className="text-gold animate-pulse" />
                    <span className="text-[9px] tracking-wider uppercase text-beige font-semibold">
                      In {evt.daysRemaining} Days
                    </span>
                  </div>
                </div>

                {/* Content info */}
                <div className="p-6 flex-grow flex flex-col justify-between bg-forest-dark/25">
                  <div className="space-y-3.5">
                    <h3 className="text-lg font-medium text-beige font-playfair tracking-wide leading-snug">
                      {evt.title}
                    </h3>
                    
                    <p className="text-xs text-sage-light leading-relaxed font-light line-clamp-3">
                      {evt.desc}
                    </p>

                    <div className="space-y-1.5 pt-2 text-[10px] text-sage font-light border-t border-white/5">
                      <div className="flex items-center space-x-2">
                        <Calendar size={11} className="text-gold" />
                        <span>{evt.date}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock size={11} className="text-gold" />
                        <span>{evt.time}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin size={11} className="text-gold" />
                        <span>Main Botanical Greenhouse Room</span>
                      </div>
                    </div>
                  </div>

                  {/* Register action button */}
                  <button
                    onClick={() => handleRegister(evt.id)}
                    disabled={isBooked}
                    className={`btn-premium w-full mt-6 py-3.5 text-[10px] tracking-widest uppercase font-semibold text-center transition-all ${
                      isBooked
                        ? 'bg-sage/20 border-sage/30 text-sage cursor-default'
                        : 'bg-gold hover:bg-gold-light text-forest'
                    }`}
                  >
                    {isBooked ? 'Spot Secured ✓' : 'Register Free Spot'}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
