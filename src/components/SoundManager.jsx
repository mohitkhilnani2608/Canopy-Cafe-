import React, { useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';

export const SoundManager = () => {
  const { soundsEnabled, weatherTheme, activeMood } = useApp();
  const forestAudioRef = useRef(null);
  const rainAudioRef = useRef(null);

  useEffect(() => {
    // Forest loop URL (nature sounds, birds, gentle breeze)
    forestAudioRef.current = new Audio('https://www.soundjay.com/nature/sounds/forest-wind-1.mp3');
    forestAudioRef.current.loop = true;
    forestAudioRef.current.volume = 0.15;

    // Rain loop URL
    rainAudioRef.current = new Audio('https://www.soundjay.com/nature/sounds/rain-07.mp3');
    rainAudioRef.current.loop = true;
    rainAudioRef.current.volume = 0.2;

    return () => {
      if (forestAudioRef.current) {
        forestAudioRef.current.pause();
      }
      if (rainAudioRef.current) {
        rainAudioRef.current.pause();
      }
    };
  }, []);

  useEffect(() => {
    if (!forestAudioRef.current || !rainAudioRef.current) return;

    if (soundsEnabled) {
      // Play forest loop
      forestAudioRef.current.play().catch((err) => console.log('Audio playback blocked: ', err));
      
      // If weather is rainy, play rain loop, otherwise pause it
      if (weatherTheme === 'rainy') {
        rainAudioRef.current.play().catch((err) => console.log('Audio playback blocked: ', err));
      } else {
        rainAudioRef.current.pause();
      }
    } else {
      forestAudioRef.current.pause();
      rainAudioRef.current.pause();
    }
  }, [soundsEnabled, weatherTheme]);

  // Adjust volume or tempo subtly based on activeMood
  useEffect(() => {
    if (!forestAudioRef.current) return;
    if (activeMood === 'night') {
      forestAudioRef.current.volume = 0.08; // Quieter at night, peaceful firefly theme
    } else if (activeMood === 'morning') {
      forestAudioRef.current.volume = 0.18; // More alive with morning birds chirping
    } else {
      forestAudioRef.current.volume = 0.12;
    }
  }, [activeMood]);

  return null; // Renderless component managing ambient sound loops
};
