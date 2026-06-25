import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Experience } from './Experience';
import { VirtualGarden } from './VirtualGarden';
import { IngredientJourney } from './IngredientJourney';
import { Gallery } from './Gallery';
import { Sun, Trees, Compass, Image } from 'lucide-react';

export const GardenSection = () => {
  const [subTab, setSubTab] = useState('moods'); // moods, garden, journey, gallery

  const tabs = [
    { id: 'moods', label: 'Sensory Moods', icon: <Sun size={14} /> },
    { id: 'garden', label: 'Garden Blueprint', icon: <Trees size={14} /> },
    { id: 'journey', label: 'Ingredient Sourcing', icon: <Compass size={14} /> },
    { id: 'gallery', label: 'Greenhouse Gallery', icon: <Image size={14} /> }
  ];

  return (
    <div className="pt-24 min-h-screen bg-forest-dark">
      {/* Sub tabs selector */}
      <div className="max-w-7xl mx-auto px-6 pt-6">
        <div className="flex justify-center border-b border-white/5 space-x-1 sm:space-x-4 md:space-x-8 overflow-x-auto pb-0.5">
          {tabs.map((tab) => {
            const isActive = subTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSubTab(tab.id)}
                className={`flex items-center space-x-2 pb-4 text-xs tracking-widest uppercase transition-all cursor-pointer relative font-medium ${
                  isActive ? 'text-gold' : 'text-beige/60 hover:text-gold'
                }`}
              >
                {tab.icon}
                <span className="hidden sm:inline">{tab.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="gardenSubTabLine"
                    className="absolute bottom-0 left-0 w-full h-[2px] bg-gold"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Render active sub component with slide transition */}
      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={subTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            {subTab === 'moods' && <Experience />}
            {subTab === 'garden' && <VirtualGarden />}
            {subTab === 'journey' && <IngredientJourney />}
            {subTab === 'gallery' && <Gallery />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
