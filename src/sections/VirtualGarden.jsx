import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Wind, Eye, Droplet } from 'lucide-react';

const gardenZones = {
  fountain: {
    id: 'fountain',
    name: 'Stone Water Fountain',
    desc: 'Located at the heart of our indoor sanctuary, the water fountain provides soothing natural white-noise acoustics that enhance calm study and deep conversation.',
    features: ['Recycled rainwater system', 'Hand-carved limestone rock', 'Ambient water ripples'],
    icon: '⛲'
  },
  seating: {
    id: 'seating',
    name: 'Al-Fresco Outdoor Seating',
    desc: 'Cozy walnut benches nestled under massive oak trees. Outfitted with plush linen pillows, stone fire pits, and surrounding wild ferns.',
    features: ['Heated seats for cold days', 'Walnut craftsmanship', 'Surrounding wildflower beds'],
    icon: '🪑'
  },
  plants: {
    id: 'plants',
    name: 'Indoor Hanging Vines & Ferns',
    desc: 'Air-purifying botanical arrays including Swiss cheese plants, English Ivy cascading from iron beams, and air plants filtering ambient carbon particles.',
    features: ['Active bio-filtration', 'Automated misting systems', 'Daily soil monitoring'],
    icon: '🌿'
  },
  lights: {
    id: 'lights',
    name: 'Hanging Amber Lanterns',
    desc: 'Warm ambient glass lanterns draped along thick hemp ropes, simulating floating fireflies as night settles over the garden.',
    features: ['Low voltage solar filaments', 'Smart scheduling dimmers', 'Amber soothing temperature'],
    icon: '💡'
  }
};

export const VirtualGarden = () => {
  const [activeZone, setActiveZone] = useState('plants');
  const zone = gardenZones[activeZone];

  return (
    <section id="garden" className="relative w-full py-24 bg-forest overflow-hidden border-t border-white/5">
      {/* Background visual layers */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] tracking-[0.25em] uppercase text-gold font-semibold font-inter">Sanctuary Blueprint</span>
          <h2 className="text-3xl md:text-5xl font-light text-beige mt-2 font-playfair tracking-wide">
            Our Virtual Garden
          </h2>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-4" />
          <p className="text-xs text-sage-light font-light max-w-md mx-auto mt-3">
            Explore our botanical layout. Hover or click on the interactive zones to trigger ambient garden elements.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Interactive Layout Plan SVG (7 cols) */}
          <div className="lg:col-span-8 relative glass border border-white/10 p-6 bg-forest-dark/40 shadow-2xl flex items-center justify-center">
            
            {/* Wind Indicator Trigger button */}
            <div className="absolute top-4 left-4 text-[9px] uppercase tracking-widest text-gold flex items-center space-x-1">
              <Wind size={11} className="animate-sway text-gold" />
              <span>Swaying Breeze: Active</span>
            </div>

            {/* Premium Schematic Floor Plan SVG */}
            <svg viewBox="0 0 500 350" className="w-full max-w-lg text-sage/30 fill-current">
              
              {/* Outer boundary wall */}
              <rect x="10" y="10" width="480" height="330" rx="10" fill="none" stroke="rgba(212, 180, 131, 0.15)" strokeWidth="1.5" />

              {/* OUTDOOR SEATING ZONE */}
              <g
                onClick={() => setActiveZone('seating')}
                className="cursor-pointer group"
              >
                <rect x="30" y="30" width="160" height="120" rx="6" fill={activeZone === 'seating' ? 'rgba(212, 180, 131, 0.08)' : 'rgba(255,255,255,0.01)'} className="transition-colors duration-300" />
                <rect x="30" y="30" width="160" height="120" rx="6" fill="none" stroke={activeZone === 'seating' ? '#D4B483' : 'rgba(232, 223, 200, 0.1)'} strokeWidth="1" className="transition-colors duration-300" />
                {/* Visual table / seats */}
                <circle cx="110" cy="90" r="16" className="fill-walnut/50 stroke-gold/15" />
                <rect x="65" y="85" width="12" height="10" rx="2" className="fill-sage-dark/40" />
                <rect x="145" y="85" width="12" height="10" rx="2" className="fill-sage-dark/40" />
                <text x="110" y="125" textAnchor="middle" className="fill-gold text-[9px] font-sans font-semibold tracking-wider uppercase opacity-80">Outdoor Seating</text>
              </g>

              {/* INDOOR PLANTS & HANGING VINES */}
              <g
                onClick={() => setActiveZone('plants')}
                className="cursor-pointer group"
              >
                <rect x="230" y="30" width="240" height="110" rx="6" fill={activeZone === 'plants' ? 'rgba(212, 180, 131, 0.08)' : 'rgba(255,255,255,0.01)'} className="transition-colors duration-300" />
                <rect x="230" y="30" width="240" height="110" rx="6" fill="none" stroke={activeZone === 'plants' ? '#D4B483' : 'rgba(232, 223, 200, 0.1)'} strokeWidth="1" className="transition-colors duration-300" />
                {/* Hanging vines vectors */}
                <path d="M 250 40 Q 270 70 290 50 T 320 80 T 360 40" fill="none" stroke="#A3B18A" strokeWidth="2.5" className="animate-sway origin-top" />
                <path d="M 380 40 Q 400 70 420 50 T 450 65" fill="none" stroke="#A3B18A" strokeWidth="2" className="animate-sway origin-top" />
                <text x="350" y="115" textAnchor="middle" className="fill-gold text-[9px] font-sans font-semibold tracking-wider uppercase opacity-80">Botanical Foliage</text>
              </g>

              {/* WATER FOUNTAIN ZONE */}
              <g
                onClick={() => setActiveZone('fountain')}
                className="cursor-pointer group"
              >
                <rect x="30" y="180" width="180" height="140" rx="6" fill={activeZone === 'fountain' ? 'rgba(212, 180, 131, 0.08)' : 'rgba(255,255,255,0.01)'} className="transition-colors duration-300" />
                <rect x="30" y="180" width="180" height="140" rx="6" fill="none" stroke={activeZone === 'fountain' ? '#D4B483' : 'rgba(232, 223, 200, 0.1)'} strokeWidth="1" className="transition-colors duration-300" />
                {/* Rippling Fountain vector */}
                <circle cx="120" cy="245" r="28" fill="none" stroke="rgba(212, 180, 131, 0.2)" strokeWidth="1.5" />
                <circle cx="120" cy="245" r="16" fill="none" stroke="rgba(212, 180, 131, 0.4)" strokeWidth="1" />
                {/* Ripple animation effect */}
                <circle cx="120" cy="245" r="8" className="fill-gold/15">
                  <animate attributeName="r" values="8;24;8" dur="4s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.8;0;0.8" dur="4s" repeatCount="indefinite" />
                </circle>
                <text x="120" y="300" textAnchor="middle" className="fill-gold text-[9px] font-sans font-semibold tracking-wider uppercase opacity-80">Water Fountain</text>
              </g>

              {/* HANGING AMBER LIGHTS */}
              <g
                onClick={() => setActiveZone('lights')}
                className="cursor-pointer group"
              >
                <rect x="240" y="170" width="230" height="150" rx="6" fill={activeZone === 'lights' ? 'rgba(212, 180, 131, 0.08)' : 'rgba(255,255,255,0.01)'} className="transition-colors duration-300" />
                <rect x="240" y="170" width="230" height="150" rx="6" fill="none" stroke={activeZone === 'lights' ? '#D4B483' : 'rgba(232, 223, 200, 0.1)'} strokeWidth="1" className="transition-colors duration-300" />
                
                {/* Lights vector */}
                <line x1="280" y1="180" x2="280" y2="220" stroke="rgba(212, 180, 131, 0.4)" strokeWidth="1" />
                <circle cx="280" cy="220" r="4" className="fill-gold animate-pulse text-gold" />
                
                <line x1="355" y1="180" x2="355" y2="235" stroke="rgba(212, 180, 131, 0.4)" strokeWidth="1" />
                <circle cx="355" cy="235" r="5" className="fill-gold animate-pulse text-gold" style={{ animationDelay: '0.5s' }} />

                <line x1="430" y1="180" x2="430" y2="210" stroke="rgba(212, 180, 131, 0.4)" strokeWidth="1" />
                <circle cx="430" cy="210" r="4" className="fill-gold animate-pulse text-gold" style={{ animationDelay: '1.2s' }} />

                <text x="355" y="295" textAnchor="middle" className="fill-gold text-[9px] font-sans font-semibold tracking-wider uppercase opacity-80">Amber Lanterns</text>
              </g>

            </svg>
          </div>

          {/* Right Column: Zone Info Panel (5 cols) */}
          <div className="lg:col-span-4 h-full flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeZone}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="glass-dark border border-white/5 p-8 shadow-xl"
              >
                <span className="text-xs text-gold uppercase tracking-[0.2em] font-semibold">{zone.icon} Botanical Zone</span>
                <h3 className="text-2xl font-light text-beige font-playfair tracking-wide mt-1.5 mb-3">{zone.name}</h3>
                
                <p className="text-xs text-sage-light leading-relaxed mb-6 font-light">{zone.desc}</p>

                <hr className="border-white/5 my-4" />

                <h4 className="text-[10px] uppercase tracking-wider text-gold font-semibold mb-2.5">Key Integration Details</h4>
                <ul className="space-y-2">
                  {zone.features.map((f, i) => (
                    <li key={i} className="text-xs text-beige/85 flex items-center space-x-2 font-light">
                      <span className="w-1.5 h-1.5 bg-gold rounded-full" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};
