import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Reservation } from './Reservation';
import { Membership } from './Membership';
import { Bookmark, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const BookingsSection = () => {
  const { bookingsTab: subTab, setBookingsTab: setSubTab } = useApp();

  const tabs = [
    { id: 'reserve', label: 'Table Booking', icon: <Bookmark size={14} /> },
    { id: 'member', label: 'Society Membership', icon: <ShieldCheck size={14} /> }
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
                    layoutId="bookingsSubTabLine"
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
            {subTab === 'reserve' && <Reservation />}
            {subTab === 'member' && <Membership />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
