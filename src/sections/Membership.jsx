import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Check, Crown, Flame } from 'lucide-react';
import confetti from 'canvas-confetti';

const tiers = [
  {
    id: 'green',
    name: 'Green Tier',
    price: 'Free Sign-up',
    color: 'from-[#1E3A2F] to-[#2D5646]',
    text: 'text-sage-light',
    border: 'border-sage/20',
    benefits: [
      'Accumulate 1 leaf-point per $1 spent',
      'Priority waitlist reservation booking',
      'Complimentary botanical tea on birthday',
      'Access to standard seasonal menus'
    ]
  },
  {
    id: 'gold',
    name: 'Gold Sanctuary',
    price: '$15 / Month',
    color: 'from-[#5C4033] via-[#8B7355] to-[#5C4033]',
    text: 'text-gold',
    border: 'border-gold/30',
    benefits: [
      'Accumulate 1.5 leaf-points per $1 spent',
      'Priority booking guaranteed (24h in advance)',
      '1x complimentary dish per month',
      'Invitation to standard coffee workshops',
      'Seasonal secret menu access'
    ],
    featured: true
  },
  {
    id: 'platinum',
    name: 'Platinum Canopy',
    price: '$45 / Month',
    color: 'from-black via-[#3E2A20] to-[#1E3A2F]',
    text: 'text-beige',
    border: 'border-gold/50 shadow-gold/5',
    benefits: [
      'Accumulate 2 leaf-points per $1 spent',
      'Instant table booking at any time',
      'Chef-curated customized tastings',
      'Free entry to all Live Music events + 1 guest',
      'Exclusive holiday gift boxes shipped'
    ]
  }
];

export const Membership = () => {
  const [selectedTier, setSelectedTier] = useState(null);

  const handleJoin = (tierName) => {
    setSelectedTier(tierName);
    confetti({
      particleCount: 120,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#D4B483', '#E8DFC8', '#A3B18A']
    });
  };

  return (
    <section id="membership" className="relative w-full py-24 bg-forest-dark overflow-hidden border-t border-white/5">
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] tracking-[0.25em] uppercase text-gold font-semibold font-inter">Loyalty & Sanctuary</span>
          <h2 className="text-3xl md:text-5xl font-light text-beige mt-2 font-playfair tracking-wide">
            The Membership Program
          </h2>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-4" />
          <p className="text-xs text-sage-light font-light max-w-md mx-auto mt-3">
            Join the canopy society to receive priority table access, exclusive tasting invitations, and seasonal botanical surprises.
          </p>
        </div>

        {/* Selected Confirmation Panel */}
        <AnimatePresence>
          {selectedTier && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-md mx-auto mb-12 glass border border-gold p-6 text-center"
            >
              <p className="text-xs text-gold font-semibold">Welcome to the Canopy Society!</p>
              <p className="text-lg text-beige font-playfair mt-1">Joined: <span className="font-semibold text-gold">{selectedTier}</span></p>
              <button
                onClick={() => setSelectedTier(null)}
                className="text-[10px] text-sage hover:text-gold uppercase tracking-wider mt-4"
              >
                Change Tier
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {tiers.map((tier) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`glass flex flex-col justify-between p-8 border ${tier.border} relative shadow-2xl transition-all duration-300 ${
                tier.featured ? 'scale-105 border-gold/40 shadow-gold/5 lg:-translate-y-2' : ''
              }`}
            >
              {/* Featured Badge */}
              {tier.featured && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold text-forest text-[8px] font-bold tracking-widest uppercase px-3 py-1 flex items-center space-x-1 shadow-md">
                  <Crown size={9} />
                  <span>Most Preferred</span>
                </div>
              )}

              {/* Title & Price */}
              <div className="border-b border-white/5 pb-6">
                <span className="text-[9px] uppercase tracking-widest text-sage block mb-1">Tier Level</span>
                <h3 className={`text-xl font-light font-playfair tracking-wide ${tier.text}`}>{tier.name}</h3>
                <p className="text-2xl font-light font-playfair text-beige mt-3">{tier.price}</p>
              </div>

              {/* Benefits list */}
              <div className="flex-grow py-8 space-y-4">
                {tier.benefits.map((b, i) => (
                  <div key={i} className="flex items-start space-x-3 text-xs text-sage-light font-light">
                    <Check size={13} className="text-gold mt-0.5 flex-shrink-0" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>

              {/* Submit button */}
              <button
                onClick={() => handleJoin(tier.name)}
                className={`btn-premium w-full py-4 text-xs font-semibold tracking-wider uppercase transition-all ${
                  tier.featured
                    ? 'bg-gold hover:bg-gold-light text-forest'
                    : 'bg-transparent text-beige hover:text-gold border border-white/10 hover:border-gold'
                }`}
              >
                Join {tier.name}
              </button>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
