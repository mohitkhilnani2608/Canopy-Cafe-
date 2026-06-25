import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Droplets, Wind, Zap } from 'lucide-react';

export const Sustainability = () => {
  const cards = [
    {
      icon: <Leaf className="w-6 h-6 text-gold" />,
      title: '100% Composting Kitchen Scraps',
      desc: 'All peelings, organic filter cakes, and leftovers are gathered daily, transformed in our aerobic bioreactor, and donated as nutrient soil to community gardens.'
    },
    {
      icon: <Droplets className="w-6 h-6 text-gold" />,
      title: 'Rainwater Irrigation Systems',
      desc: 'Our glass ceiling collects summer rains, filters it through a charcoal sand filtration column, and feeds it into our misting pipes to water the vines automatically.'
    },
    {
      icon: <Zap className="w-6 h-6 text-gold" />,
      title: 'Solar & Renewable Energy',
      desc: 'We purchase 100% certified wind/solar credits, using high-efficiency LED filaments and temperature smart-switches to maintain ambient garden warmth.'
    }
  ];

  return (
    <section id="sustainability" className="relative w-full py-24 bg-forest overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] tracking-[0.25em] uppercase text-gold font-semibold font-inter">Eco Commitment</span>
          <h2 className="text-3xl md:text-5xl font-light text-beige mt-2 font-playfair tracking-wide">
            Rooted in Earth Preservation
          </h2>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-4" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="p-8 glass border border-white/5 flex flex-col justify-between hover:border-gold/25 transition-all duration-300"
            >
              <div>
                <div className="p-3 bg-gold/10 border border-gold/25 w-fit mb-6">
                  {card.icon}
                </div>
                <h3 className="text-lg font-medium text-beige mb-3 font-playfair tracking-wide">{card.title}</h3>
                <p className="text-xs text-sage-light leading-relaxed font-light">
                  {card.desc}
                </p>
              </div>
              
              <div className="text-[9px] tracking-widest text-gold uppercase font-semibold mt-8 flex items-center space-x-1.5">
                <span>Green Standard Verified</span>
                <span className="w-1 h-1 bg-gold rounded-full" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
