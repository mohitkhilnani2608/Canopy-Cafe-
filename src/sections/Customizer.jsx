import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, ShoppingBag, Sparkles, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';

const customizationPresets = {
  pizza: {
    name: 'Craft Pizza',
    basePrice: 12.00,
    baseCalories: 300,
    ingredients: [
      { id: 'crust', name: 'Sourdough Crust', price: 0.00, calories: 150, color: '#E5C494', zIndex: 1, required: true },
      { id: 'sauce', name: 'Roasted Garlic Marinara', price: 1.00, calories: 40, color: '#A52A2A', zIndex: 2 },
      { id: 'cheese', name: 'Artisanal Mozzarella', price: 2.00, calories: 110, color: '#FDF5E6', zIndex: 3 },
      { id: 'mushroom', name: 'Wild Chanterelles', price: 2.50, calories: 25, color: '#8B5A2B', zIndex: 4 },
      { id: 'truffle', name: 'Black Summer Truffle', price: 4.50, calories: 15, color: '#2E2E2E', zIndex: 5 },
      { id: 'herbs', name: 'Fresh Wood Sage & Basil', price: 0.75, calories: 5, color: '#556B2F', zIndex: 6 }
    ]
  },
  burger: {
    name: 'Botanical Burger',
    basePrice: 13.00,
    baseCalories: 320,
    ingredients: [
      { id: 'bottom_bun', name: 'Brioche Bun (Bottom)', price: 0.00, calories: 120, color: '#D2B48C', zIndex: 1, required: true },
      { id: 'lettuce', name: 'Crisp Butterhead Lettuce', price: 0.50, calories: 5, color: '#4F7942', zIndex: 2 },
      { id: 'patty', name: 'Balsamic Portobello Cap', price: 3.50, calories: 90, color: '#3D2A20', zIndex: 3 },
      { id: 'cheese', name: 'Melted Swiss Gruyère', price: 1.50, calories: 100, color: '#FFF8DC', zIndex: 4 },
      { id: 'onion', name: 'Sweet Caramelized Onions', price: 1.00, calories: 45, color: '#800020', zIndex: 5 },
      { id: 'top_bun', name: 'Brioche Bun (Top)', price: 0.00, calories: 120, color: '#D2B48C', zIndex: 6, required: true }
    ]
  },
  pasta: {
    name: 'Artisan Pasta',
    basePrice: 14.00,
    baseCalories: 350,
    ingredients: [
      { id: 'bowl', name: 'Handmade Stone Bowl', price: 0.00, calories: 0, color: '#707070', zIndex: 1, required: true },
      { id: 'noodles', name: 'Fresh Tagliatelle Noodles', price: 0.00, calories: 220, color: '#FDF5E6', zIndex: 2, required: true },
      { id: 'sauce', name: 'White Wine Mushroom Cream', price: 2.00, calories: 140, color: '#FFFDD0', zIndex: 3 },
      { id: 'truffle', name: 'Shaved Black Truffle', price: 4.50, calories: 15, color: '#2E2E2E', zIndex: 4 },
      { id: 'tomatoes', name: 'Roasted Heirloom Tomatoes', price: 1.50, calories: 20, color: '#FF4500', zIndex: 5 },
      { id: 'greens', name: 'Micro-Basil & Sage', price: 0.50, calories: 5, color: '#556B2F', zIndex: 6 }
    ]
  },
  coffee: {
    name: 'Signature Infused Brew',
    basePrice: 5.00,
    baseCalories: 5,
    ingredients: [
      { id: 'cup', name: 'Canopy Glass Cup', price: 0.00, calories: 0, color: '#A9A9A9', zIndex: 1, required: true },
      { id: 'syrup', name: 'Rosemary Lavender Infusion', price: 0.75, calories: 40, color: '#D8BFD8', zIndex: 2 },
      { id: 'milk', name: 'Steamed Macadamia Milk', price: 1.00, calories: 60, color: '#FFFDD0', zIndex: 3 },
      { id: 'espresso', name: 'Ethiopian Ristretto Shot', price: 1.50, calories: 5, color: '#4B3621', zIndex: 4 },
      { id: 'cream', name: 'Vanilla Agave Cold Foam', price: 1.25, calories: 80, color: '#FFFFF0', zIndex: 5 },
      { id: 'gold', name: 'Dust of Gold & Cinnamon', price: 2.00, calories: 2, color: '#D4B483', zIndex: 6 }
    ]
  },
  desserts: {
    name: 'Custom Botanical Tart',
    basePrice: 8.00,
    baseCalories: 180,
    ingredients: [
      { id: 'crust', name: 'Gluten-Free Walnut Crust', price: 0.00, calories: 110, color: '#8B5A2B', zIndex: 1, required: true },
      { id: 'cream', name: 'Elderflower Cream Custard', price: 1.50, calories: 120, color: '#FFFDD0', zIndex: 2 },
      { id: 'jam', name: 'Wild Berry Compote', price: 1.00, calories: 60, color: '#800020', zIndex: 3 },
      { id: 'berries', name: 'Glazed Blackberries', price: 2.00, calories: 30, color: '#4A0E4E', zIndex: 4 },
      { id: 'flowers', name: 'Edible Sweet Pansies', price: 1.50, calories: 2, color: '#B57EDC', zIndex: 5 },
      { id: 'sorrel', name: 'Wood Sorrel Garnishing', price: 0.50, calories: 3, color: '#77DD77', zIndex: 6 }
    ]
  }
};

export const Customizer = () => {
  const [activeType, setActiveType] = useState('pizza');
  const [activeIngredients, setActiveIngredients] = useState(() => {
    // Start with required ingredients pre-selected
    const initial = {};
    Object.keys(customizationPresets).forEach(key => {
      initial[key] = customizationPresets[key].ingredients
        .filter(ing => ing.required)
        .map(ing => ing.id);
    });
    return initial;
  });

  const preset = customizationPresets[activeType];
  const selectedList = activeIngredients[activeType] || [];

  const toggleIngredient = (id) => {
    const isRequired = preset.ingredients.find(i => i.id === id)?.required;
    if (isRequired) return; // Cannot toggle off required elements

    setActiveIngredients(prev => {
      const list = [...(prev[activeType] || [])];
      const index = list.indexOf(id);
      if (index > -1) {
        list.splice(index, 1);
      } else {
        list.push(id);
      }
      return { ...prev, [activeType]: list };
    });
  };

  const calculateTotal = () => {
    let price = preset.basePrice;
    let calories = preset.baseCalories;
    preset.ingredients.forEach(ing => {
      if (selectedList.includes(ing.id)) {
        price += ing.price;
        calories += ing.calories;
      }
    });
    return { price: price.toFixed(2), calories };
  };

  const handleOrder = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#D4B483', '#A3B18A', '#1E3A2F']
    });
  };

  const resetCustomizer = () => {
    setActiveIngredients(prev => {
      const defaults = preset.ingredients.filter(i => i.required).map(i => i.id);
      return { ...prev, [activeType]: defaults };
    });
  };

  const { price, calories } = calculateTotal();

  return (
    <section id="customizer" className="relative w-full py-24 bg-forest-dark overflow-hidden border-t border-white/5">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-[450px] h-[450px] bg-sage/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] tracking-[0.25em] uppercase text-gold font-semibold font-inter">Co-Creation</span>
          <h2 className="text-3xl md:text-5xl font-light text-beige mt-2 font-playfair tracking-wide">
            Build Your Own Experience
          </h2>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-4" />
          <p className="text-xs text-sage-light font-light max-w-md mx-auto mt-3">
            Design your ideal blend, layer by layer, with visual building blocks of organic ingredients.
          </p>
        </div>

        {/* Type selector tabs */}
        <div className="flex justify-center flex-wrap gap-2.5 mb-14">
          {Object.keys(customizationPresets).map((key) => (
            <button
              key={key}
              onClick={() => setActiveType(key)}
              className={`px-6 py-3 text-xs tracking-widest uppercase border transition-all ${
                activeType === key
                  ? 'bg-gold text-forest border-gold font-semibold'
                  : 'bg-white/5 text-beige hover:bg-white/10 border-white/10'
              }`}
            >
              {key}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Visual Stacking Column (Simulated 3D stack) */}
          <div className="relative h-[480px] glass border border-white/10 flex flex-col justify-end p-8 bg-forest-dark/30 shadow-2xl overflow-hidden">
            {/* Hanging ambient light */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-32 bg-gold/30">
              <div className="absolute bottom-0 -left-1.5 w-3.5 h-3.5 bg-gold rounded-full blur-[2px] animate-pulse" />
              <div className="absolute bottom-[-15px] -left-8 w-16 h-16 bg-gold/10 rounded-full blur-[8px]" />
            </div>

            {/* Simulated 3D Base Platform */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-72 h-8 bg-[#3E2A20] rounded-full blur-[3px] border border-gold/10 opacity-60 shadow-inner rotate-3 pointer-events-none" />

            {/* Interactive Animated Stack */}
            <div className="relative w-full h-[320px] mb-8 flex flex-col-reverse items-center justify-start">
              <AnimatePresence>
                {preset.ingredients
                  .filter((ing) => selectedList.includes(ing.id))
                  .map((ing, idx) => {
                    const totalSelected = preset.ingredients.filter((i) => selectedList.includes(i.id)).length;
                    // Compute stack visual properties
                    const heightOffset = idx * 28; // Vertical stack offset
                    const scale = 1 - (totalSelected - idx - 1) * 0.025; // Slight top taper
                    const rotation = idx % 2 === 0 ? 1 : -1; // Subtle rotation variations for organic texture
                    
                    return (
                      <motion.div
                        key={ing.id}
                        initial={{ opacity: 0, y: -250, scale: 1.1 }}
                        animate={{ opacity: 1, y: -heightOffset, scale: scale, rotate: rotation }}
                        exit={{ opacity: 0, y: -50, scale: 0.9 }}
                        transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                        className="absolute w-56 h-12 rounded-full border shadow-xl flex items-center justify-center font-playfair text-xs tracking-wider"
                        style={{
                          backgroundColor: ing.color,
                          borderColor: 'rgba(232, 223, 200, 0.25)',
                          color: parseInt(ing.color.replace('#',''), 16) > 0xcccccc ? '#1E3A2F' : '#E8DFC8',
                          zIndex: ing.zIndex + 10,
                          boxShadow: '0 8px 16px rgba(0,0,0,0.35)'
                        }}
                      >
                        <span className="font-semibold text-center select-none px-2">{ing.name}</span>
                      </motion.div>
                    );
                  })}
              </AnimatePresence>
            </div>
            
            {/* Visual labels overlay */}
            <div className="absolute top-4 left-4 text-[9px] uppercase tracking-widest text-sage flex items-center space-x-1">
              <Sparkles size={10} className="text-gold" />
              <span>Real-Time Layering</span>
            </div>
          </div>

          {/* Right Column: Layer Toggles & Recipe Details Card */}
          <div className="flex flex-col justify-between h-full space-y-8">
            <div className="glass-dark border border-white/5 p-8 shadow-xl">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-light text-beige uppercase tracking-widest font-playfair">{preset.name} Maker</h3>
                <button
                  onClick={resetCustomizer}
                  className="flex items-center space-x-1 text-[10px] text-sage hover:text-gold uppercase tracking-wider transition-colors"
                >
                  <RefreshCw size={11} />
                  <span>Reset Build</span>
                </button>
              </div>

              {/* Toggles Grid */}
              <div className="space-y-3.5 mb-8 max-h-[220px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gold/20">
                {preset.ingredients.map((ing) => {
                  const isChecked = selectedList.includes(ing.id);
                  return (
                    <button
                      key={ing.id}
                      onClick={() => toggleIngredient(ing.id)}
                      disabled={ing.required}
                      className={`w-full flex items-center justify-between p-3.5 border transition-all text-left ${
                        isChecked
                          ? 'border-gold/60 bg-gold/10'
                          : 'border-white/5 bg-white/5 hover:bg-white/10'
                      } ${ing.required ? 'opacity-85 cursor-not-allowed border-dashed' : ''}`}
                    >
                      <div className="flex items-center space-x-3.5">
                        <div
                          className="w-3.5 h-3.5 rounded-full border border-white/20"
                          style={{ backgroundColor: ing.color }}
                        />
                        <div>
                          <p className="text-xs font-semibold text-beige">{ing.name}</p>
                          <p className="text-[9px] text-sage-light font-light mt-0.5">
                            {ing.calories} kcal {ing.required && '(Base Layer)'}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 text-xs font-medium font-playfair">
                        <span className="text-gold">{ing.price > 0 ? `+$${ing.price.toFixed(2)}` : 'Free'}</span>
                        {!ing.required && (
                          <div className={`p-1 rounded-none border ${isChecked ? 'border-gold text-gold' : 'border-white/25 text-beige'}`}>
                            {isChecked ? <Minus size={10} /> : <Plus size={10} />}
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Summary Stats Footer */}
              <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-6 text-center">
                <div>
                  <p className="text-[10px] text-sage uppercase tracking-wider">Total Energy</p>
                  <p className="text-xl font-light text-beige font-playfair mt-0.5">{calories} kcal</p>
                </div>
                <div>
                  <p className="text-[10px] text-sage uppercase tracking-wider">Price Estimate</p>
                  <p className="text-xl font-light text-gold font-playfair mt-0.5">${price}</p>
                </div>
              </div>
            </div>

            {/* Order/Add to Cart Button */}
            <button
              onClick={handleOrder}
              className="btn-premium w-full py-4.5 bg-gold hover:bg-gold-light text-forest text-xs font-semibold tracking-[0.25em] uppercase flex items-center justify-center space-x-2 shadow-2xl"
            >
              <ShoppingBag size={14} />
              <span>Add Custom Build to Order</span>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};
