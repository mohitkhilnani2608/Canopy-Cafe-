import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, Eye, Sliders } from 'lucide-react';

const galleryItems = [
  { id: 1, category: 'interiors', title: 'The Solarium Room', url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=600&auto=format&fit=crop' },
  { id: 2, category: 'food', title: 'Forest Truffle Tagliatelle', url: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?q=80&w=600&auto=format&fit=crop' },
  { id: 3, category: 'drinks', title: 'Emerald Matcha Latte', url: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?q=80&w=600&auto=format&fit=crop' },
  { id: 4, category: 'events', title: 'Acoustic Guitar Night', url: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=600&auto=format&fit=crop' },
  { id: 5, category: 'nature', title: 'Dewy Fern Wall', url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=600&auto=format&fit=crop' },
  { id: 6, category: 'interiors', title: 'The Library Lounge', url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=600&auto=format&fit=crop' },
  { id: 7, category: 'food', title: 'Botanical Waffles Benedict', url: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?q=80&w=600&auto=format&fit=crop' },
  { id: 8, category: 'drinks', title: 'Golden hour Tumeric Shot', url: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=600&auto=format&fit=crop' },
  { id: 9, category: 'nature', title: 'Misty Forest Morning', url: 'https://images.unsplash.com/photo-1511497584788-876760111969?q=80&w=600&auto=format&fit=crop' }
];

export const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxImage, setLightboxImage] = useState(null);

  const filteredItems = activeFilter === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'interiors', label: 'Interiors' },
    { id: 'food', label: 'Culinary' },
    { id: 'drinks', label: 'Infusions' },
    { id: 'events', label: 'Gatherings' },
    { id: 'nature', label: 'Nature' },
  ];

  return (
    <section id="gallery" className="relative w-full py-24 bg-forest-dark overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] tracking-[0.25em] uppercase text-gold font-semibold font-inter">Visual Sanctuary</span>
          <h2 className="text-3xl md:text-5xl font-light text-beige mt-2 font-playfair tracking-wide">
            Our Gallery
          </h2>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-4" />
        </div>

        {/* Filter controls */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`px-4.5 py-2 text-[10px] tracking-widest uppercase border transition-all ${
                activeFilter === cat.id
                  ? 'bg-gold text-forest border-gold font-semibold'
                  : 'bg-white/5 text-beige border-white/10 hover:bg-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry Grid Layout */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setLightboxImage(item)}
                className="break-inside-avoid relative group overflow-hidden cursor-pointer glass border border-white/5 shadow-lg"
              >
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                
                {/* Hover overlay detail screen */}
                <div className="absolute inset-0 bg-forest-dark/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4">
                  <div className="p-3 border border-gold/40 bg-gold/15 mb-3 text-gold">
                    <ZoomIn size={16} />
                  </div>
                  <h4 className="text-sm font-semibold tracking-wider text-beige uppercase font-playfair">{item.title}</h4>
                  <span className="text-[8px] uppercase tracking-widest text-gold mt-1">{item.category}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox full-screen viewer */}
        <AnimatePresence>
          {lightboxImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 bg-forest-dark/98 backdrop-blur-md"
            >
              <button
                onClick={() => setLightboxImage(null)}
                className="absolute top-6 right-6 p-2 bg-white/5 border border-white/10 hover:bg-gold text-beige hover:text-forest transition-colors rounded-none"
              >
                <X size={20} />
              </button>

              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                className="relative max-w-4xl max-h-[80vh] overflow-hidden glass border border-gold/25"
              >
                <img
                  src={lightboxImage.url}
                  alt={lightboxImage.title}
                  className="max-w-full max-h-[75vh] object-contain mx-auto"
                />
                <div className="p-4 bg-forest-dark border-t border-white/5 text-center">
                  <h3 className="text-base text-beige font-playfair tracking-wide">{lightboxImage.title}</h3>
                  <span className="text-[9px] uppercase tracking-widest text-gold mt-0.5 block">{lightboxImage.category} collection</span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
