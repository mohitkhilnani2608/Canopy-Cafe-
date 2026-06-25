import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles, Heart } from 'lucide-react';

const signatures = [
  {
    id: 1,
    name: 'Forest Truffle Pasta',
    tagline: 'Earthy & Rich',
    description: 'House-made egg tagliatelle tossed in cream chanterelle sauce, capped with freshly shaved Italian black truffles.',
    price: '$22.00',
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?q=80&w=600&auto=format&fit=crop',
    icon: '🍄'
  },
  {
    id: 2,
    name: 'Wild Berry Cheesecake',
    tagline: 'Floral & Sweet',
    description: 'Silky gluten-free tart made with elderflower-infused cheese cream, wild blackberries, and organic wood sorrel.',
    price: '$11.50',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=600&auto=format&fit=crop',
    icon: '🍇'
  },
  {
    id: 3,
    name: 'Morning Dew Matcha',
    tagline: 'Crisp & Energizing',
    description: 'Ceremonial Japanese stone-ground matcha layered over pure organic spring water and lavender cold froth.',
    price: '$8.00',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?q=80&w=600&auto=format&fit=crop',
    icon: '🍵'
  },
  {
    id: 4,
    name: 'Golden Hour Latte',
    tagline: 'Warm & Restorative',
    description: 'Double ristretto shots layered over spiced turmeric syrup, steamed macadamia milk, and local raw gold leaf flakes.',
    price: '$7.50',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=600&auto=format&fit=crop',
    icon: '✨'
  },
  {
    id: 5,
    name: 'Autumn Harvest Pizza',
    tagline: 'Savory & Sweet',
    description: 'Crust fermented for 48 hours, roasted garlic butter base, goat cheese crumbs, butternut squash, and rosemary honey.',
    price: '$18.50',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop',
    icon: '🍕'
  }
];

export const Signature = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % signatures.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + signatures.length) % signatures.length);
  };

  return (
    <section id="signature" className="relative w-full py-24 bg-forest overflow-hidden border-t border-white/5">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-radial-gradient-evening opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] tracking-[0.25em] uppercase text-gold font-semibold font-inter">Exquisite Crafts</span>
          <h2 className="text-3xl md:text-5xl font-light text-beige mt-2 font-playfair tracking-wide">
            The Signature Collection
          </h2>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-4" />
          <p className="text-xs text-sage-light font-light mt-3 max-w-md mx-auto">
            Seasonal creations inspired by the rhythms of nature, crafted with botanical artistry and luxury details.
          </p>
        </div>

        {/* 3D Simulated Deck Carousel */}
        <div className="relative w-full max-w-lg h-[460px] flex items-center justify-center mb-10">
          <div className="absolute inset-0 flex items-center justify-center">
            {signatures.map((item, idx) => {
              // Calculate offset, scale, and z-index for 3D stack effect
              let offset = idx - activeIndex;
              
              // Handle wrap-around math to place cards on left/right correctly
              if (offset < -signatures.length / 2) offset += signatures.length;
              if (offset > signatures.length / 2) offset -= signatures.length;

              const isActive = offset === 0;
              const isVisible = Math.abs(offset) <= 2; // Only render immediate cards

              if (!isVisible) return null;

              // 3D positioning logic
              const rotateY = offset * 28; // Degree tilt
              const translateX = offset * 240; // Horizontal shift
              const translateZ = -Math.abs(offset) * 80; // Depth scale
              const scale = 1 - Math.abs(offset) * 0.12;
              const opacity = 1 - Math.abs(offset) * 0.45;

              return (
                <motion.div
                  key={item.id}
                  animate={{
                    x: translateX,
                    scale: scale,
                    opacity: opacity,
                    rotateY: rotateY,
                    z: translateZ
                  }}
                  transition={{ type: 'spring', stiffness: 180, damping: 22 }}
                  style={{
                    zIndex: 10 - Math.abs(offset),
                    transformStyle: 'preserve-3d',
                    perspective: '1000px'
                  }}
                  className={`absolute w-[290px] md:w-[320px] h-[400px] glass border ${
                    isActive ? 'border-gold/30 shadow-gold/5' : 'border-white/5'
                  } p-6 flex flex-col justify-between shadow-2xl transition-all duration-300`}
                >
                  {/* Card Header image */}
                  <div className="relative h-44 w-full overflow-hidden border border-white/5 mb-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-2.5 left-2.5 bg-forest-dark/80 px-2 py-1 flex items-center space-x-1.5 border border-white/5">
                      <span className="text-xs">{item.icon}</span>
                      <span className="text-[9px] tracking-wider uppercase text-gold font-semibold">{item.tagline}</span>
                    </div>
                  </div>

                  {/* Card Info */}
                  <div className="flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-base font-semibold tracking-wide text-beige font-playfair">{item.name}</h3>
                        <span className="text-xs font-semibold text-gold font-playfair">{item.price}</span>
                      </div>
                      <p className="text-[10px] text-sage-light leading-relaxed font-light line-clamp-3">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/5 pt-3.5 mt-2">
                      <div className="flex items-center space-x-1 text-[9px] uppercase tracking-widest text-gold/90 font-semibold">
                        <Sparkles size={9} />
                        <span>Award-winning</span>
                      </div>
                      <button className="text-[9px] tracking-widest uppercase text-sage hover:text-gold transition-colors flex items-center space-x-1">
                        <Heart size={10} className="fill-none text-sage hover:fill-gold hover:text-gold" />
                        <span>Add To Wish</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Carousel Navigation Buttons */}
        <div className="flex items-center space-x-6 relative z-25 mt-4">
          <button
            onClick={handlePrev}
            className="p-3 border border-beige/15 hover:border-gold hover:bg-gold/10 text-beige hover:text-gold transition-all"
            title="Previous Plate"
          >
            <ChevronLeft size={16} />
          </button>
          
          {/* Card page dots indicator */}
          <div className="flex space-x-2">
            {signatures.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  activeIndex === i ? 'w-5 bg-gold' : 'bg-beige/25'
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="p-3 border border-beige/15 hover:border-gold hover:bg-gold/10 text-beige hover:text-gold transition-all"
            title="Next Plate"
          >
            <ChevronRight size={16} />
          </button>
        </div>

      </div>
    </section>
  );
};
