import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Events } from './Events';
import { MemoryWall } from './MemoryWall';
import { Reviews } from './Reviews';
import { FAQ } from './FAQ';
import { Calendar, Heart, MessageSquare, HelpCircle } from 'lucide-react';

export const CommunitySection = () => {
  const [subTab, setSubTab] = useState('events'); // events, memory, reviews, faq

  const tabs = [
    { id: 'events', label: 'Upcoming Events', icon: <Calendar size={14} /> },
    { id: 'memory', label: 'Memory Wall', icon: <Heart size={14} /> },
    { id: 'reviews', label: 'Guest Reviews', icon: <MessageSquare size={14} /> },
    { id: 'faq', label: 'Inquiries (FAQ)', icon: <HelpCircle size={14} /> }
  ];

  return (
    <div className="pt-24 min-h-screen bg-forest">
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
                    layoutId="communitySubTabLine"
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
            {subTab === 'events' && <Events />}
            {subTab === 'memory' && <MemoryWall />}
            {subTab === 'reviews' && <Reviews />}
            {subTab === 'faq' && <FAQ />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
