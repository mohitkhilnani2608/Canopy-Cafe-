import React, { useState } from 'react';
import { menuCategories, menuItems } from '../data/menuData';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Flame, ThumbsUp, Heart, Share2 } from 'lucide-react';

export const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('coffee');
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredItems = menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="relative w-full py-24 bg-forest overflow-hidden border-t border-white/5">
      {/* Dynamic atmospheric ambient glow */}
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-sage/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] tracking-[0.25em] uppercase text-gold font-semibold">The Botanical Menu</span>
          <h2 className="text-3xl md:text-5xl font-light text-beige mt-2 font-playfair tracking-wide leading-tight">
            Handcrafted Forest Flavors
          </h2>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-4" />
          <p className="text-xs text-sage-light font-light max-w-md mx-auto mt-3">
            Infusing seasonal ingredients and organic botanicals into every cup and recipe.
          </p>
        </div>

        {/* Category Carousel (horizontal scrollable on mobile) */}
        <div className="flex overflow-x-auto pb-4 mb-10 scrollbar-thin scrollbar-thumb-gold/50 scrollbar-track-transparent space-x-3 mask-image">
          {menuCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex-shrink-0 px-5 py-2.5 text-xs tracking-wider uppercase border transition-all ${
                activeCategory === cat.id
                  ? 'bg-gold text-forest border-gold font-semibold'
                  : 'bg-white/5 text-beige hover:bg-white/10 border-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid List */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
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
                onClick={() => setSelectedItem(item)}
                className="group relative cursor-pointer glass hover:border-gold/30 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-xl"
              >
                {/* Image Container with Hover zoom */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-transparent to-transparent opacity-60" />
                  
                  {/* Popularity Badge */}
                  {item.popularity > 95 && (
                    <div className="absolute top-4 right-4 bg-gold/90 text-forest text-[9px] font-bold tracking-widest uppercase px-2.5 py-1 flex items-center space-x-1 shadow-md">
                      <Sparkles size={9} />
                      <span>Popular</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 flex-grow flex flex-col justify-between bg-forest-dark/40">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-medium text-beige group-hover:text-gold transition-colors font-playfair tracking-wide">{item.name}</h3>
                      <span className="text-sm font-semibold text-gold font-playfair">{item.price}</span>
                    </div>

                    <p className="text-xs text-sage-light line-clamp-2 leading-relaxed mb-4 font-light">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/5 text-[10px] tracking-wider text-sage font-light">
                    <span>{item.calories} kcal</span>
                    <span className="flex items-center space-x-1 text-gold/95 font-medium">
                      <ThumbsUp size={10} />
                      <span>{item.popularity}% Rating</span>
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Immersive Modal */}
        <AnimatePresence>
          {selectedItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest-dark/95 backdrop-blur-md overflow-y-auto"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative max-w-4xl w-full glass border border-gold/25 text-beige flex flex-col md:flex-row overflow-hidden shadow-2xl my-8 max-h-[90vh] overflow-y-auto md:max-h-none"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-4 right-4 z-10 p-2 rounded-full bg-forest-dark/80 hover:bg-gold text-beige hover:text-forest transition-colors shadow-lg"
                >
                  <X size={18} />
                </button>

                {/* Left Side: Large Image */}
                <div className="w-full md:w-1/2 relative min-h-[300px] md:min-h-full">
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-dark via-transparent to-transparent opacity-80" />
                  
                  {/* Large Overlaid Dish Name */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="text-[10px] tracking-[0.25em] uppercase text-gold font-semibold">{selectedItem.category} Collection</span>
                    <h2 className="text-3xl font-light font-playfair tracking-wide text-beige mt-1">{selectedItem.name}</h2>
                    <p className="text-xl font-light text-gold font-playfair mt-1">{selectedItem.price}</p>
                  </div>
                </div>

                {/* Right Side: Detailed Info */}
                <div className="w-full md:w-1/2 p-8 md:p-10 overflow-y-auto max-h-[60vh] md:max-h-[85vh] scrollbar-thin scrollbar-thumb-gold/30">
                  {/* Description */}
                  <p className="text-xs text-sage-light leading-relaxed mb-6 font-light">{selectedItem.description}</p>

                  {/* Ingredients */}
                  <div className="mb-6">
                    <h4 className="text-xs tracking-wider uppercase text-gold font-semibold mb-2">Ingredients</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedItem.ingredients.map((ing, i) => (
                        <span key={i} className="text-[10px] bg-white/5 border border-white/5 px-2.5 py-1 rounded-none text-beige font-light">
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Nutrition details */}
                  <div className="mb-6">
                    <h4 className="text-xs tracking-wider uppercase text-gold font-semibold mb-2.5">Nutritional Information ({selectedItem.calories} Calories)</h4>
                    <div className="grid grid-cols-4 gap-2 bg-white/5 p-3 text-center border border-white/5">
                      <div>
                        <p className="text-[9px] text-sage uppercase">Carbs</p>
                        <p className="text-xs font-semibold text-beige mt-0.5">{selectedItem.nutrition.carbs}</p>
                      </div>
                      <div>
                        <p className="text-[9px] text-sage uppercase">Protein</p>
                        <p className="text-xs font-semibold text-beige mt-0.5">{selectedItem.nutrition.protein}</p>
                      </div>
                      <div>
                        <p className="text-[9px] text-sage uppercase">Fats</p>
                        <p className="text-xs font-semibold text-beige mt-0.5">{selectedItem.nutrition.fat}</p>
                      </div>
                      <div>
                        <p className="text-[9px] text-sage uppercase">Fiber</p>
                        <p className="text-xs font-semibold text-beige mt-0.5">{selectedItem.nutrition.fiber || '0g'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Preparation Process */}
                  <div className="mb-6">
                    <h4 className="text-xs tracking-wider uppercase text-gold font-semibold mb-1.5">Preparation Craft</h4>
                    <p className="text-xs text-sage-light leading-relaxed font-light italic">
                      "{selectedItem.prepProcess}"
                    </p>
                  </div>

                  {/* Chef Notes */}
                  <div className="mb-6 border-l-2 border-gold pl-3">
                    <h4 className="text-xs tracking-wider uppercase text-gold font-semibold mb-1">Chef's Notes</h4>
                    <p className="text-xs text-beige/85 leading-relaxed font-light italic">
                      "{selectedItem.chefNotes}"
                    </p>
                  </div>

                  {/* Pairing Suggestion */}
                  <div className="mb-6 flex items-center justify-between p-3 border border-gold/15 bg-gold/5">
                    <span className="text-[10px] tracking-widest uppercase text-gold font-semibold">Recommended Pairing:</span>
                    <span className="text-xs text-beige font-medium">{selectedItem.pairing}</span>
                  </div>

                  {/* Mock reviews */}
                  <div>
                    <h4 className="text-xs tracking-wider uppercase text-gold font-semibold mb-3">Guest Impressions</h4>
                    <div className="space-y-3">
                      {selectedItem.reviews.map((rev, i) => (
                        <div key={i} className="text-xs border-b border-white/5 pb-2.5">
                          <div className="flex justify-between items-center mb-1">
                            <span className="font-semibold text-beige">{rev.author}</span>
                            <span className="text-gold">{'★'.repeat(rev.rating)}</span>
                          </div>
                          <p className="text-sage-light italic font-light">"{rev.comment}"</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
