import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Globe, Compass, Star } from 'lucide-react';

const originLocations = {
  coffee: {
    id: 'coffee',
    name: 'Single-Origin Coffee',
    origin: 'Yirgacheffe, Ethiopia',
    coord: { x: 550, y: 290 },
    flavor: 'Floral notes, sweet citrus, medium tea-like body.',
    grower: 'Keffa Organic Farmers Union',
    desc: 'Grown at 2,000 meters above sea level under natural shade trees, our beans are hand-picked and wet-processed for pristine acidity.'
  },
  tea: {
    id: 'tea',
    name: 'Ceremonial Matcha & Teas',
    origin: 'Uji, Kyoto, Japan',
    coord: { x: 780, y: 210 },
    flavor: 'Deep umami, creamy grass sweetness, light jade color.',
    grower: 'Takada Heritage Tea Gardens',
    desc: 'Shade-grown for 30 days before spring harvesting, then slowly stone-ground in traditional granite mills to preserve organic leaf nutrients.'
  },
  chocolate: {
    id: 'chocolate',
    name: 'Single-Origin Cocoa',
    origin: 'Esmeraldas, Ecuador',
    coord: { x: 280, y: 340 },
    flavor: 'Rich dark cocoa, floral jasmines, blackberry notes.',
    grower: 'Ariba Organic Cooperative',
    desc: 'Harvested from heirloom Arriba Nacional cacao trees using sustainable forest agroforestry systems that protect native wildlife.'
  },
  cheese: {
    id: 'cheese',
    name: 'Alpine Caves Cheese',
    origin: 'Gruyère, Swiss Alps',
    coord: { x: 460, y: 190 },
    flavor: 'Nuts, herbal alpine meadow aroma, crystalline finish.',
    grower: 'Alpage Cave Cellar-masters',
    desc: 'Copper-pot cooked raw milk cheese aged for 12 months in damp sandstone caves, carrying botanical qualities of high-altitude summer grass.'
  }
};

export const IngredientJourney = () => {
  const [activeOrigin, setActiveOrigin] = useState('coffee');
  const target = originLocations[activeOrigin];

  // Canopy headquarters coordinate (London)
  const canopyHQ = { x: 440, y: 160 };

  return (
    <section id="journey" className="relative w-full py-24 bg-forest-dark overflow-hidden border-t border-white/5">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-sage/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] tracking-[0.25em] uppercase text-gold font-semibold font-inter">Global Roots</span>
          <h2 className="text-3xl md:text-5xl font-light text-beige mt-2 font-playfair tracking-wide">
            The Ingredient Journey
          </h2>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-4" />
          <p className="text-xs text-sage-light font-light max-w-md mx-auto mt-3">
            Mapping our supply paths. Click on each key ingredient to trace its origin route back to Canopy.
          </p>
        </div>

        {/* Origin Selector buttons */}
        <div className="flex justify-center space-x-2.5 mb-12">
          {Object.keys(originLocations).map((key) => {
            const loc = originLocations[key];
            const isActive = activeOrigin === key;
            return (
              <button
                key={key}
                onClick={() => setActiveOrigin(key)}
                className={`px-5 py-2.5 text-xs uppercase tracking-wider border transition-all ${
                  isActive ? 'bg-gold text-forest border-gold font-semibold' : 'bg-white/5 text-beige border-white/10 hover:bg-white/10'
                }`}
              >
                {loc.name.split(' ').pop()}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Map canvas container (7 cols) */}
          <div className="lg:col-span-8 relative glass border border-white/10 p-4 md:p-6 bg-forest-dark/30 shadow-2xl">
            <div className="relative w-full overflow-hidden aspect-[16/9]">
              
              {/* Premium Minimal Stylized SVG World Map */}
              <svg viewBox="0 0 1000 500" className="w-full h-full text-sage/20 fill-current opacity-70">
                {/* Simulated continents (minimal design circles/shapes for premium aesthetic) */}
                <rect x="100" y="80" width="180" height="240" rx="40" className="opacity-20" /> {/* NA */}
                <rect x="180" y="240" width="160" height="220" rx="30" className="opacity-25" /> {/* SA */}
                <rect x="360" y="60" width="160" height="110" rx="30" className="opacity-30" /> {/* EU */}
                <rect x="420" y="160" width="180" height="240" rx="35" className="opacity-20" /> {/* AF */}
                <rect x="520" y="40" width="360" height="230" rx="45" className="opacity-25" /> {/* ASIA */}
                <rect x="760" y="320" width="150" height="120" rx="25" className="opacity-15" /> {/* OC */}

                {/* Drawn animated connecting route path */}
                <AnimatePresence mode="wait">
                  <motion.path
                    key={activeOrigin}
                    d={`M ${target.coord.x} ${target.coord.y} Q ${(target.coord.x + canopyHQ.x)/2} ${(target.coord.y + canopyHQ.y)/2 - 50} ${canopyHQ.x} ${canopyHQ.y}`}
                    fill="none"
                    stroke="#D4B483"
                    strokeWidth="1.5"
                    strokeDasharray="4, 4"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, ease: 'easeInOut' }}
                  />
                </AnimatePresence>

                {/* Animated pulsing path light */}
                <AnimatePresence mode="wait">
                  <motion.circle
                    key={`${activeOrigin}-pulse`}
                    r="4"
                    fill="#D4B483"
                    className="shadow-lg shadow-gold"
                  >
                    <animateMotion
                      dur="3s"
                      repeatCount="indefinite"
                      path={`M ${target.coord.x} ${target.coord.y} Q ${(target.coord.x + canopyHQ.x)/2} ${(target.coord.y + canopyHQ.y)/2 - 50} ${canopyHQ.x} ${canopyHQ.y}`}
                    />
                  </motion.circle>
                </AnimatePresence>

                {/* Origin Pin */}
                <g transform={`translate(${target.coord.x}, ${target.coord.y})`}>
                  <circle r="8" className="fill-gold animate-ping opacity-70" />
                  <circle r="4" className="fill-gold" />
                </g>

                {/* Canopy HQ Pin (London) */}
                <g transform={`translate(${canopyHQ.x}, ${canopyHQ.y})`}>
                  <circle r="12" className="fill-gold/20 animate-pulse" />
                  <circle r="5" className="fill-beige stroke-gold stroke-2" />
                </g>
              </svg>

              {/* HQ Label */}
              <div className="absolute top-[16%] left-[45%] flex items-center space-x-1.5 glass px-2 py-0.5 border border-gold/30">
                <MapPin size={9} className="text-gold" />
                <span className="text-[8px] font-semibold text-beige tracking-wider uppercase">Canopy Lounge</span>
              </div>
            </div>
          </div>

          {/* Details text panel (4 cols) */}
          <div className="lg:col-span-4 h-full flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeOrigin}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="glass-dark border border-white/5 p-8 shadow-xl"
              >
                <div className="flex items-center space-x-2 text-gold text-[10px] uppercase font-semibold tracking-wider mb-2">
                  <Compass size={12} className="animate-spin-slow" />
                  <span>Sourcing Authenticity</span>
                </div>

                <h3 className="text-2xl font-light text-beige font-playfair tracking-wide mb-1">{target.name}</h3>
                <p className="text-xs font-semibold text-gold font-playfair mb-4">{target.origin}</p>
                
                <p className="text-xs text-sage-light leading-relaxed mb-6 font-light">{target.desc}</p>

                <hr className="border-white/5 my-4" />

                <div className="space-y-3 text-[11px] font-light">
                  <div className="flex justify-between">
                    <span className="text-sage">Flavor Profile:</span>
                    <span className="text-beige font-medium text-right max-w-xs">{target.flavor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sage">Partner Estate:</span>
                    <span className="text-beige font-medium">{target.grower}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};
