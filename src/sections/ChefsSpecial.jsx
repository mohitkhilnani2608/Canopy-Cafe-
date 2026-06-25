import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Flame, ShieldAlert, Sparkles } from 'lucide-react';

export const ChefsSpecial = () => {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const endOfDay = new Date();
      endOfDay.setHours(23, 59, 59, 999);
      
      const difference = endOfDay - now;
      let hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      let minutes = Math.floor((difference / 1000 / 60) % 60);
      let seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({ hours, minutes, seconds });
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);

  const specialDish = {
    name: 'Wild Garlic & Lavender Glazed Salmon',
    tagline: 'Chef\'s Masterpiece Today Only',
    price: '$26.50',
    description: 'Fresh wood-fired wild salmon glazed with mountain lavender honey, served over creamed celery root pureé and charred wild ramp stems.',
    ingredients: ['Wild Salmon', 'Lavender Honey', 'Wild Garlic Ramps', 'Celery Root', 'Organic Pea Shoots'],
    calories: 420,
    chef: 'Chef Elena Vance',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=600&auto=format&fit=crop'
  };

  const formatNumber = (num) => String(num).padStart(2, '0');

  return (
    <section className="relative w-full py-24 bg-forest overflow-hidden border-t border-white/5">
      <div className="absolute top-1/4 right-0 w-[350px] h-[350px] bg-gold/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Panel: Text, Timer, & Ingredients (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-7">
            <div>
              <span className="text-[10px] tracking-[0.25em] uppercase text-gold font-semibold font-inter flex items-center space-x-1">
                <Sparkles size={11} className="animate-spin-slow" />
                <span>Today's Culinary Special</span>
              </span>
              <h2 className="text-3xl md:text-5xl font-light text-beige mt-2 font-playfair tracking-wide leading-tight">
                {specialDish.name}
              </h2>
              <div className="w-12 h-[1px] bg-gold mt-4" />
            </div>

            <p className="text-xs md:text-sm text-sage-light leading-relaxed font-light">
              {specialDish.description}
            </p>

            {/* Countdown timer */}
            <div className="glass p-5 border border-gold/20 max-w-sm flex items-center space-x-5">
              <div className="p-3 bg-gold/15 rounded-none text-gold">
                <Clock size={20} className="animate-pulse" />
              </div>
              <div>
                <p className="text-[9px] uppercase tracking-widest text-sage">Offer Expiration Counter</p>
                <div className="flex space-x-3 mt-1 text-beige font-semibold font-playfair">
                  <div>
                    <span className="text-lg tracking-widest text-gold font-semibold">{formatNumber(timeLeft.hours)}</span>
                    <span className="text-[8px] text-sage block mt-0.5">HRS</span>
                  </div>
                  <span className="text-gold">:</span>
                  <div>
                    <span className="text-lg tracking-widest text-gold font-semibold">{formatNumber(timeLeft.minutes)}</span>
                    <span className="text-[8px] text-sage block mt-0.5">MIN</span>
                  </div>
                  <span className="text-gold">:</span>
                  <div>
                    <span className="text-lg tracking-widest text-gold font-semibold">{formatNumber(timeLeft.seconds)}</span>
                    <span className="text-[8px] text-sage block mt-0.5">SEC</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Ingredients & Calories info */}
            <div>
              <h4 className="text-xs uppercase tracking-wider text-gold font-semibold mb-3">Fresh Seasonals Featured</h4>
              <div className="flex flex-wrap gap-2">
                {specialDish.ingredients.map((ing, idx) => (
                  <span key={idx} className="text-[10px] bg-white/5 border border-white/5 px-3 py-1.5 font-light">
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel: Animated Image Card & Chef Sig (5 cols) */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative glass p-4 border border-white/10 shadow-2xl flex flex-col items-center text-center"
            >
              <div className="relative h-80 w-full overflow-hidden border border-white/5 mb-5 shadow-inner">
                <img
                  src={specialDish.image}
                  alt={specialDish.name}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute top-3 left-3 bg-gold text-forest font-semibold text-[9px] px-2 py-0.5 tracking-wider">
                  {specialDish.price}
                </div>
              </div>

              <div>
                <span className="text-[9px] uppercase tracking-widest text-sage">Hand-selected & Prepared By</span>
                <p className="text-sm font-semibold font-playfair text-beige mt-0.5">{specialDish.chef}</p>
                <p className="text-[9px] tracking-wider text-gold italic font-serif">Executive Botanical Chef</p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
