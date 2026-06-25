import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Sparkles, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

const initialMemories = [
  {
    id: 1,
    name: 'Clara & Thomas',
    date: 'Autumn 2025',
    text: 'Proposed right by the stone fountain under the warm amber lanterns. Canopy will always hold a piece of our heart.',
    emoji: '💍',
    color: 'bg-beige/95 text-walnut'
  },
  {
    id: 2,
    name: 'Sarah K.',
    date: 'Winter 2024',
    text: 'Spent a rainy Tuesday reading in the Library room with their Golden Hour Latte. Cozy sanctuary perfection.',
    emoji: '📚',
    color: 'bg-white text-forest-dark'
  },
  {
    id: 3,
    name: 'The Foodie Siblings',
    date: 'Spring 2026',
    text: 'Ordered four Forest Truffle Pastas. Best culinary family brunch we have ever shared.',
    emoji: '🍝',
    color: 'bg-sage-light text-forest-dark'
  }
];

export const MemoryWall = () => {
  const [memories, setMemories] = useState(initialMemories);
  const [showSubmitForm, setShowSubmitForm] = useState(false);
  const [formInput, setFormInput] = useState({ name: '', text: '', emoji: '✨' });

  const emojis = ['☕', '🌿', '🍷', '💍', '📚', '🍝', '🍰', '✨'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formInput.name || !formInput.text) return;

    const newMem = {
      id: Date.now(),
      name: formInput.name,
      date: 'Just Now',
      text: formInput.text,
      emoji: formInput.emoji,
      color: 'bg-gold/15 border border-gold/45 text-beige'
    };

    setMemories([newMem, ...memories]);
    setFormInput({ name: '', text: '', emoji: '✨' });
    setShowSubmitForm(false);

    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#D4B483', '#E8DFC8']
    });
  };

  return (
    <section id="memorywall" className="relative w-full py-24 bg-forest-dark overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] tracking-[0.25em] uppercase text-gold font-semibold font-inter">Shared Stories</span>
          <h2 className="text-3xl md:text-5xl font-light text-beige mt-2 font-playfair tracking-wide">
            The Memory Wall
          </h2>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-4" />
          <p className="text-xs text-sage-light font-light max-w-md mx-auto mt-3">
            Read stories shared by our guests, or pin your own memory card to our board.
          </p>
        </div>

        {/* Submit Prompt Toggle */}
        <div className="flex justify-center mb-16">
          <button
            onClick={() => setShowSubmitForm(!showSubmitForm)}
            className="btn-premium px-8 py-3.5 bg-gold hover:bg-gold-light text-forest text-xs font-semibold tracking-wider uppercase transition-all flex items-center space-x-2 shadow-xl"
          >
            <Camera size={14} />
            <span>{showSubmitForm ? 'Close Board Form' : 'Pin a New Memory'}</span>
          </button>
        </div>

        {/* Submission Form Panel */}
        <AnimatePresence>
          {showSubmitForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="max-w-md mx-auto mb-16 glass p-8 border border-gold/30 shadow-2xl overflow-hidden"
            >
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-base text-beige font-playfair tracking-wide mb-2">Write Your Story Card</h3>
                
                <div>
                  <label className="text-[9px] uppercase tracking-widest text-sage block mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Clara & Thomas"
                    value={formInput.name}
                    onChange={(e) => setFormInput(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full bg-white/5 border border-white/10 p-3 text-xs text-beige focus:outline-none focus:border-gold transition-colors font-light"
                  />
                </div>

                <div>
                  <label className="text-[9px] uppercase tracking-widest text-sage block mb-1">Your Memory / Story</label>
                  <textarea
                    rows="3"
                    required
                    placeholder="Describe your moment beneath the canopy..."
                    value={formInput.text}
                    onChange={(e) => setFormInput(prev => ({ ...prev, text: e.target.value }))}
                    className="w-full bg-white/5 border border-white/10 p-3 text-xs text-beige focus:outline-none focus:border-gold transition-colors font-light resize-none"
                  />
                </div>

                <div>
                  <label className="text-[9px] uppercase tracking-widest text-sage block mb-2">Choose an Icon Badge</label>
                  <div className="flex gap-2">
                    {emojis.map((em) => (
                      <button
                        key={em}
                        type="button"
                        onClick={() => setFormInput(prev => ({ ...prev, emoji: em }))}
                        className={`p-2 border text-sm transition-all ${
                          formInput.emoji === em ? 'border-gold bg-gold/15' : 'border-white/5 bg-white/5'
                        }`}
                      >
                        {em}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-premium w-full py-3.5 bg-gold hover:bg-gold-light text-forest text-xs font-semibold tracking-wider uppercase transition-all shadow-md mt-4"
                >
                  Pin Story Card
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Polaroid Board Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {memories.map((mem, idx) => {
              // Alternate subtle tilts for organic polaroid pinboard look
              const rotation = idx % 3 === 0 ? '-rotate-1.5' : idx % 3 === 1 ? 'rotate-2' : '-rotate-2';
              return (
                <motion.div
                  key={mem.id}
                  initial={{ opacity: 0, scale: 0.9, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className={`p-6 shadow-2xl flex flex-col justify-between aspect-[4/5] ${mem.color} ${rotation} hover:rotate-0 transition-transform duration-300 border border-white/5`}
                >
                  {/* Square Image simulated placeholder with emoji */}
                  <div className="w-full aspect-square bg-forest-dark/15 border border-black/5 flex items-center justify-center text-4xl mb-4 relative shadow-inner">
                    <span>{mem.emoji}</span>
                    <div className="absolute top-2.5 right-2.5 text-xs">📌</div>
                  </div>

                  {/* Handwriting memory note */}
                  <div className="flex-grow flex flex-col justify-between">
                    <p className="text-xs font-serif leading-relaxed italic tracking-wide">
                      "{mem.text}"
                    </p>
                    
                    <div className="flex justify-between items-center border-t border-black/5 pt-3.5 mt-2.5">
                      <div>
                        <h4 className="text-[11px] font-bold uppercase tracking-wider">{mem.name}</h4>
                        <span className="text-[9px] opacity-75">{mem.date}</span>
                      </div>
                      <Heart size={13} className="fill-none stroke-current opacity-80" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
