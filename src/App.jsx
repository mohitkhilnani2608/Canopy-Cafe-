import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { LoadingScreen } from './components/LoadingScreen';
import { SoundManager } from './components/SoundManager';
import { CanvasParticles } from './components/CanvasParticles';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { StorySection } from './sections/StorySection';
import { MenuSection } from './sections/MenuSection';
import { GardenSection } from './sections/GardenSection';
import { CommunitySection } from './sections/CommunitySection';
import { BookingsSection } from './sections/BookingsSection';
import { LoginSection } from './sections/LoginSection';
import { Footer } from './sections/Footer';
import { ChatConcierge } from './components/ChatConcierge';
import { WhatsAppButton } from './components/WhatsAppButton';
import { motion, AnimatePresence } from 'framer-motion';

const MainLayout = () => {
  const { isLoaded, activeMood, activePage, setActivePage } = useApp();

  // Shift background linear gradients and styles dynamically based on active mood theme
  let moodClass = 'morning-bg';
  if (activeMood === 'afternoon') moodClass = 'afternoon-bg';
  else if (activeMood === 'evening') moodClass = 'evening-bg';
  else if (activeMood === 'night') moodClass = 'night-bg';

  return (
    <div className={`relative min-h-screen transition-all duration-1000 ${moodClass}`}>
      {/* Background noise grid */}
      <div className="absolute inset-0 bg-noise pointer-events-none opacity-[0.015]" />
      
      {/* Dynamic ambient lights */}
      <div className={`absolute inset-0 transition-all duration-1000 pointer-events-none ${
        activeMood === 'morning' ? 'ambient-glow-morning' :
        activeMood === 'afternoon' ? 'ambient-glow-afternoon' :
        activeMood === 'evening' ? 'ambient-glow-evening' :
        'ambient-glow-night'
      }`} />

      {/* Audio Manager & Particles */}
      <SoundManager />
      <CanvasParticles />

      {/* Loading experience gatekeeper */}
      <LoadingScreen />

      {/* Main Website content rendering after loading */}
      {isLoaded && (
        <>
          <Navbar activePage={activePage} setActivePage={setActivePage} />
          
          <main className="relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePage}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                {activePage === 'home' && <Hero />}
                {activePage === 'story' && <StorySection />}
                {activePage === 'menu' && <MenuSection />}
                {activePage === 'garden' && <GardenSection />}
                {activePage === 'community' && <CommunitySection />}
                {activePage === 'bookings' && <BookingsSection />}
                {activePage === 'login' && <LoginSection />}
              </motion.div>
            </AnimatePresence>
          </main>

          {/* Footer renders below active content */}
          <Footer />
          
          {/* Floating UI widgets */}
          <ChatConcierge />
          <WhatsAppButton />
        </>
      )}
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}

export default App;
