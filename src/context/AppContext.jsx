import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [activePage, setActivePage] = useState('home'); // home, story, menu, garden, community, bookings
  const [bookingsTab, setBookingsTab] = useState('reserve'); // reserve, member
  const [activeMood, setActiveMood] = useState('morning'); // morning, afternoon, evening, night
  const [soundsEnabled, setSoundsEnabled] = useState(false);
  const [dayNightMode, setDayNightMode] = useState('day'); // day, night
  const [weatherTheme, setWeatherTheme] = useState('sunny'); // sunny, rainy, misty
  const [isLoaded, setIsLoaded] = useState(false);
  const [user, setUserState] = useState(() => {
    try {
      const savedUser = localStorage.getItem('canopy_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (e) {
      return null;
    }
  });

  const setUser = (userData) => {
    setUserState(userData);
    if (userData) {
      localStorage.setItem('canopy_user', JSON.stringify(userData));
    } else {
      localStorage.removeItem('canopy_user');
    }
  };

  const logout = () => {
    setUser(null);
  };

  const [reservations, setReservations] = useState(() => {
    try {
      const saved = localStorage.getItem('canopy_reservations');
      return saved ? JSON.parse(saved) : [
        { id: 'I2', name: 'Reserved', time: '12:00', isPreset: true },
        { id: 'G4', name: 'Reserved', time: '14:30', isPreset: true },
        { id: 'L2', name: 'Reserved', time: '19:00', isPreset: true },
      ];
    } catch (e) {
      return [
        { id: 'I2', name: 'Reserved', time: '12:00', isPreset: true },
        { id: 'G4', name: 'Reserved', time: '14:30', isPreset: true },
        { id: 'L2', name: 'Reserved', time: '19:00', isPreset: true },
      ];
    }
  });

  // Sync dayNightMode with activeMood
  useEffect(() => {
    if (activeMood === 'morning' || activeMood === 'afternoon') {
      setDayNightMode('day');
    } else {
      setDayNightMode('night');
    }
  }, [activeMood]);

  // Simulate weather updates periodically
  useEffect(() => {
    const weathers = ['sunny', 'rainy', 'misty'];
    const interval = setInterval(() => {
      const randomWeather = weathers[Math.floor(Math.random() * weathers.length)];
      setWeatherTheme(randomWeather);
    }, 60000); // Change weather every minute for dynamic atmospheric theme shifts
    return () => clearInterval(interval);
  }, []);

  const addReservation = (tableId, details) => {
    const newRes = { id: tableId, ...details };
    setReservations((prev) => {
      const updated = [...prev, newRes];
      localStorage.setItem('canopy_reservations', JSON.stringify(updated));
      return updated;
    });
  };

  const deleteReservation = (index) => {
    setReservations((prev) => {
      const updated = prev.filter((_, idx) => idx !== index);
      localStorage.setItem('canopy_reservations', JSON.stringify(updated));
      return updated;
    });
  };

  const updateReservation = (index, updatedDetails) => {
    setReservations((prev) => {
      const updated = prev.map((res, idx) => {
        if (idx === index) {
          return { ...res, ...updatedDetails };
        }
        return res;
      });
      localStorage.setItem('canopy_reservations', JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <AppContext.Provider value={{
      activePage,
      setActivePage,
      bookingsTab,
      setBookingsTab,
      activeMood,
      setActiveMood,
      soundsEnabled,
      setSoundsEnabled,
      dayNightMode,
      setDayNightMode,
      weatherTheme,
      setWeatherTheme,
      isLoaded,
      setIsLoaded,
      reservations,
      addReservation,
      deleteReservation,
      updateReservation,
      user,
      setUser,
      logout
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
