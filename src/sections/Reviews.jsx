import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

const reviewsData = [
  {
    id: 1,
    name: 'Julianne Vance',
    role: 'Food Writer, London Digest',
    rating: 5,
    comment: 'Canopy is an absolute masterpiece of botanical design and gastronomy. The forest truffle pasta was aromatic perfection, and sipping matcha under live hanging vines feels like stepping into a dream sanctuary.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop'
  },
  {
    id: 2,
    name: 'Robert Harris',
    role: 'Design Architect',
    rating: 5,
    comment: 'The glassmorphic structures, walnut finishes, and ambient lighting transitions are state-of-the-art. Every corner feels premium, and the acoustic music evenings offer a truly memorable sensory retreat.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop'
  },
  {
    id: 3,
    name: 'Elena Rostova',
    role: 'Green Sustainability Advocate',
    rating: 5,
    comment: 'Love their zero-waste composting and organic sourcing initiatives. Tastes clean, acts green. It is rare to see a luxury restaurant prioritize the Earth so beautifully.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop'
  }
];

export const Reviews = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviewsData.length);
    }, 8000); // 8 seconds autoplay
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % reviewsData.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + reviewsData.length) % reviewsData.length);
  };

  const current = reviewsData[activeIndex];

  return (
    <section id="reviews" className="relative w-full py-24 bg-forest-dark overflow-hidden border-t border-white/5">
      <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-gold/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[10px] tracking-[0.25em] uppercase text-gold font-semibold font-inter">Guest Voices</span>
          <h2 className="text-3xl md:text-5xl font-light text-beige mt-2 font-playfair tracking-wide">
            Memories Shared
          </h2>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-4" />
        </div>

        {/* Testimonial slider card */}
        <div className="w-full relative min-h-[320px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.96, x: 15 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.96, x: -15 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full glass border border-white/10 p-8 md:p-12 shadow-2xl flex flex-col md:flex-row items-center md:items-start gap-8 relative"
            >
              {/* Quote Mark background */}
              <Quote className="absolute top-6 right-8 text-gold/10 w-24 h-24 pointer-events-none" />

              {/* Guest Profile Image */}
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-gold/30 flex-shrink-0 shadow-xl">
                <img
                  src={current.image}
                  alt={current.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Review details */}
              <div className="flex-grow flex flex-col justify-between text-center md:text-left h-full">
                <div className="space-y-4">
                  {/* Stars */}
                  <div className="flex justify-center md:justify-start space-x-1">
                    {Array.from({ length: current.rating }).map((_, i) => (
                      <Star key={i} size={13} className="fill-gold text-gold" />
                    ))}
                  </div>

                  {/* Comment */}
                  <p className="text-sm md:text-base text-beige/90 leading-relaxed font-light font-sans italic">
                    "{current.comment}"
                  </p>
                </div>

                {/* Author footer */}
                <div className="mt-8 border-t border-white/5 pt-4">
                  <h4 className="text-base text-beige font-playfair font-normal tracking-wide">{current.name}</h4>
                  <span className="text-[10px] uppercase tracking-wider text-sage font-light mt-0.5 block">{current.role}</span>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel controls */}
        <div className="flex items-center space-x-5 mt-8">
          <button
            onClick={handlePrev}
            className="p-3 border border-beige/10 hover:border-gold hover:bg-gold/10 text-beige hover:text-gold transition-all"
            title="Previous Story"
          >
            <ChevronLeft size={14} />
          </button>
          
          {/* Indicator dots */}
          <div className="flex space-x-1.5">
            {reviewsData.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  activeIndex === i ? 'w-4 bg-gold' : 'bg-beige/25'
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="p-3 border border-beige/10 hover:border-gold hover:bg-gold/10 text-beige hover:text-gold transition-all"
            title="Next Story"
          >
            <ChevronRight size={14} />
          </button>
        </div>

      </div>
    </section>
  );
};
