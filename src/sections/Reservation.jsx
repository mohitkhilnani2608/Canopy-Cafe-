import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Users, Clock, Compass, Sofa, Leaf, Sparkles, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { syncReservationToGoogleSheet } from '../utils/googleSheets';

const tableLayouts = {
  indoor: [
    { id: 'I1', label: 'T-1', capacity: 2, x: 60, y: 70 },
    { id: 'I2', label: 'T-2', capacity: 4, x: 170, y: 70, isReserved: true }, // Pre-reserved
    { id: 'I3', label: 'T-3', capacity: 2, x: 280, y: 70 },
    { id: 'I4', label: 'T-4', capacity: 6, x: 120, y: 190 },
    { id: 'I5', label: 'T-5', capacity: 4, x: 240, y: 190 }
  ],
  garden: [
    { id: 'G1', label: 'G-1', capacity: 2, x: 60, y: 80 },
    { id: 'G2', label: 'G-2', capacity: 2, x: 170, y: 80 },
    { id: 'G3', label: 'G-3', capacity: 4, x: 280, y: 80 },
    { id: 'G4', label: 'G-4', capacity: 8, x: 120, y: 210, isReserved: true },
    { id: 'G5', label: 'G-5', capacity: 4, x: 250, y: 210 }
  ],
  lounge: [
    { id: 'L1', label: 'L-1', capacity: 4, x: 70, y: 80 },
    { id: 'L2', label: 'L-2', capacity: 2, x: 170, y: 80, isReserved: true },
    { id: 'L3', label: 'L-3', capacity: 4, x: 270, y: 80 },
    { id: 'L4', label: 'L-4', capacity: 6, x: 170, y: 200 }
  ]
};

export const Reservation = () => {
  const { reservations, addReservation, user } = useApp();
  const isOwner = user && 
    (user.email?.toLowerCase() === 'mohitkhilnani2608@gmail.cm' || 
     user.email?.toLowerCase() === 'mohitkhilnani2608@gmail.com') && 
    user.name?.toLowerCase().trim().includes('mohit');
  const [selectedZone, setSelectedZone] = useState('indoor');
  const [selectedTable, setSelectedTable] = useState(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState(null);
  
  // Form fields
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    time: '',
    guests: '2'
  });
  
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Prefill user details if logged in
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.name || ''
      }));
    }
  }, [user]);

  const activeTables = tableLayouts[selectedZone];

  const handleTableClick = (table) => {
    // Check if table is reserved by context state or preset isReserved
    const isAlreadyBooked = table.isReserved || reservations.some(r => r.id === table.id);
    if (isAlreadyBooked) return;

    setSelectedTable(table);
    setFormData(prev => ({ ...prev, guests: String(table.capacity) }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedTable) return;

    setIsSyncing(true);
    setSyncStatus(null);

    const details = {
      name: formData.name,
      email: user ? user.email : 'guest@canopy.com',
      zone: selectedZone,
      table: selectedTable.label,
      guests: formData.guests,
      date: formData.date,
      time: formData.time
    };

    // 1. Sync to Google Sheets
    const syncResult = await syncReservationToGoogleSheet(details);

    // 2. Save reservation to global context
    addReservation(selectedTable.id, {
      ...details,
      syncMode: syncResult.mode
    });

    setIsSyncing(false);
    setSyncStatus(syncResult.mode);
    setBookingSuccess(true);

    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.5 },
      colors: ['#D4B483', '#E8DFC8', '#1E3A2F']
    });
  };

  return (
    <section id="reservation" className="relative w-full py-24 bg-forest overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] tracking-[0.25em] uppercase text-gold font-semibold font-inter">Secure Your Retreat</span>
          <h2 className="text-3xl md:text-5xl font-light text-beige mt-2 font-playfair tracking-wide">
            Table Reservations
          </h2>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-4" />
        </div>

        {bookingSuccess ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-xl mx-auto glass p-10 border border-gold/45 text-center flex flex-col items-center space-y-6 shadow-2xl"
          >
            <div className="p-4 bg-gold/10 border border-gold rounded-full text-gold">
              <CheckCircle2 size={36} className="animate-bounce-slow" />
            </div>
            <div>
              <h3 className="text-2xl font-light text-gold font-playfair tracking-wide">Reservation Secured</h3>
              <p className="text-xs text-sage mt-2">A confirmation email and SMS with table entry code have been dispatched.</p>
            </div>
            
            <div className="w-full bg-white/5 border border-white/5 p-5 text-left text-xs space-y-3 font-light text-beige">
              <div className="flex justify-between"><span>Guest:</span><span className="font-semibold">{formData.name}</span></div>
              <div className="flex justify-between"><span>Zone / Table:</span><span className="font-semibold capitalize text-gold">{selectedZone} Seating — Table {selectedTable.label}</span></div>
              <div className="flex justify-between"><span>Date / Time:</span><span className="font-semibold">{formData.date} at {formData.time}</span></div>
              <div className="flex justify-between"><span>Table Capacity:</span><span className="font-semibold">{formData.guests} Seats</span></div>
              
              {/* Spreadsheet Sync Status */}
              {isOwner && (
                <div className="flex items-center justify-between border-t border-white/5 pt-3 mt-1 text-[9px] uppercase tracking-wider text-sage">
                  <span>Spreadsheet Sync:</span>
                  <span className={syncStatus === 'live' ? "text-emerald-400 font-semibold" : syncStatus === 'sandbox' ? "text-gold font-semibold" : "text-amber-500 font-semibold"}>
                    {syncStatus === 'live' ? "Live Sync Connected" : syncStatus === 'sandbox' ? "Simulator Saved" : "Developer Sandbox"}
                  </span>
                </div>
              )}
            </div>

            <button
              onClick={() => {
                setBookingSuccess(false);
                setSelectedTable(null);
                setFormData({ name: '', date: '', time: '', guests: '2' });
              }}
              className="btn-premium px-8 py-3 bg-gold hover:bg-gold-light text-forest text-xs font-semibold tracking-wider uppercase transition-all"
            >
              Book Another Table
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left: Interactive Table Map Selector (7 cols) */}
            <div className="lg:col-span-7 flex flex-col space-y-6">
              
              {/* Zone selectors */}
              <div className="flex space-x-2 border-b border-white/5 pb-4">
                <button
                  onClick={() => { setSelectedZone('indoor'); setSelectedTable(null); }}
                  className={`px-4 py-2 text-[10px] tracking-widest uppercase border transition-all ${
                    selectedZone === 'indoor' ? 'bg-gold text-forest border-gold font-semibold' : 'bg-white/5 text-beige border-white/10'
                  }`}
                >
                  <span className="flex items-center space-x-1.5"><Compass size={11} /> <span>Indoor Room</span></span>
                </button>
                <button
                  onClick={() => { setSelectedZone('garden'); setSelectedTable(null); }}
                  className={`px-4 py-2 text-[10px] tracking-widest uppercase border transition-all ${
                    selectedZone === 'garden' ? 'bg-gold text-forest border-gold font-semibold' : 'bg-white/5 text-beige border-white/10'
                  }`}
                >
                  <span className="flex items-center space-x-1.5"><Leaf size={11} /> <span>Garden Solarium</span></span>
                </button>
                <button
                  onClick={() => { setSelectedZone('lounge'); setSelectedTable(null); }}
                  className={`px-4 py-2 text-[10px] tracking-widest uppercase border transition-all ${
                    selectedZone === 'lounge' ? 'bg-gold text-forest border-gold font-semibold' : 'bg-white/5 text-beige border-white/10'
                  }`}
                >
                  <span className="flex items-center space-x-1.5"><Sofa size={11} /> <span>Glass Lounge</span></span>
                </button>
              </div>

              {/* Table Map SVG Area */}
              <div className="glass-dark border border-white/10 p-6 flex flex-col justify-between h-[360px] bg-forest-dark/45 shadow-inner relative overflow-hidden">
                <div className="absolute top-4 left-4 text-[9px] uppercase tracking-widest text-sage flex items-center space-x-1.5">
                  <Sparkles size={11} className="text-gold" />
                  <span>Choose an Available Table</span>
                </div>

                <div className="relative w-full h-full flex items-center justify-center">
                  <svg viewBox="0 0 360 280" className="w-full max-w-sm h-full text-sage">
                    {/* Visual Stage/Bar location */}
                    <rect x="110" y="10" width="140" height="24" rx="4" className="fill-walnut/30 stroke-gold/15" />
                    <text x="180" y="24" textAnchor="middle" className="fill-gold/80 text-[8px] font-semibold tracking-[0.2em] uppercase">BOTANICAL espresso BAR</text>

                    {/* Draw tables */}
                    {activeTables.map((t) => {
                      const isBooked = t.isReserved || reservations.some(r => r.id === t.id);
                      const isSelected = selectedTable?.id === t.id;
                      
                      let strokeColor = 'rgba(232, 223, 200, 0.15)';
                      let fillStyle = 'rgba(255, 255, 255, 0.03)';
                      if (isBooked) {
                        strokeColor = 'rgba(92, 64, 51, 0.4)';
                        fillStyle = 'rgba(92, 64, 51, 0.15)';
                      } else if (isSelected) {
                        strokeColor = '#D4B483';
                        fillStyle = 'rgba(212, 180, 131, 0.2)';
                      }

                      return (
                        <g
                          key={t.id}
                          onClick={() => handleTableClick(t)}
                          className={isBooked ? 'cursor-not-allowed' : 'cursor-pointer'}
                        >
                          {/* Chairs around table */}
                          {Array.from({ length: t.capacity }).map((_, chairIdx) => {
                            const angle = (chairIdx * 2 * Math.PI) / t.capacity;
                            const chairDistance = 24;
                            const cx = t.x + chairDistance * Math.cos(angle);
                            const cy = t.y + chairDistance * Math.sin(angle);
                            return (
                              <circle
                                key={chairIdx}
                                cx={cx}
                                cy={cy}
                                r="4"
                                className={isBooked ? 'fill-walnut/30' : isSelected ? 'fill-gold' : 'fill-sage-dark/40'}
                              />
                            );
                          })}

                          {/* Table Body */}
                          <circle
                            cx={t.x}
                            cy={t.y}
                            r="15"
                            fill={fillStyle}
                            stroke={strokeColor}
                            strokeWidth="1.5"
                            className="transition-all duration-300"
                          />
                          <text
                            x={t.x}
                            y={t.y + 3}
                            textAnchor="middle"
                            className={`text-[9px] font-sans font-semibold tracking-wider ${
                              isBooked ? 'fill-walnut' : isSelected ? 'fill-gold' : 'fill-beige'
                            }`}
                          >
                            {t.label}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Map Legends */}
                <div className="flex justify-center space-x-6 text-[9px] uppercase tracking-widest text-sage border-t border-white/5 pt-3">
                  <div className="flex items-center space-x-1.5">
                    <div className="w-2.5 h-2.5 rounded-full border border-white/15 bg-white/5" />
                    <span>Available</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <div className="w-2.5 h-2.5 rounded-full border border-gold/40 bg-gold/15" />
                    <span>Selected</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <div className="w-2.5 h-2.5 rounded-full border border-walnut/40 bg-walnut/15" />
                    <span>Reserved</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Booking Form Panel (5 cols) */}
            <div className="lg:col-span-5 h-full flex flex-col justify-center">
              <form
                onSubmit={handleSubmit}
                className="glass-dark border border-white/5 p-8 shadow-2xl flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-xl font-light text-beige uppercase tracking-wider font-playfair mb-1">Reservation Card</h3>
                  <p className="text-[10px] text-sage mb-6">Select a table on the map to autofill specifications.</p>

                  <div className="space-y-4">
                    {/* Name */}
                    <div>
                      <label className="text-[9px] uppercase tracking-widest text-sage block mb-1">Name</label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="Johnathan Doe"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full bg-white/5 border border-white/10 p-3 text-xs text-beige focus:outline-none focus:border-gold transition-colors font-light"
                      />
                    </div>

                    {/* Guests selection */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[9px] uppercase tracking-widest text-sage block mb-1">Table Code</label>
                        <input
                          type="text"
                          readOnly
                          placeholder="Tap a table"
                          value={selectedTable ? `${selectedTable.label} (${selectedTable.capacity} Seats)` : ''}
                          className="w-full bg-white/5 border border-white/10 p-3 text-xs text-gold focus:outline-none transition-colors font-medium font-playfair"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] uppercase tracking-widest text-sage block mb-1">Party Size</label>
                        <select
                          name="guests"
                          value={formData.guests}
                          onChange={handleInputChange}
                          className="w-full bg-[#14271F] border border-white/10 p-3 text-xs text-beige focus:outline-none focus:border-gold transition-colors font-light"
                        >
                          <option value="2">2 Guests</option>
                          <option value="4">4 Guests</option>
                          <option value="6">6 Guests</option>
                          <option value="8">8 Guests</option>
                        </select>
                      </div>
                    </div>

                    {/* Date / Time */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[9px] uppercase tracking-widest text-sage block mb-1">Date</label>
                        <input
                          type="date"
                          name="date"
                          required
                          value={formData.date}
                          onChange={handleInputChange}
                          className="w-full bg-white/5 border border-white/10 p-2.5 text-xs text-beige focus:outline-none focus:border-gold transition-colors font-light"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] uppercase tracking-widest text-sage block mb-1">Preferred Time</label>
                        <input
                          type="time"
                          name="time"
                          required
                          value={formData.time}
                          onChange={handleInputChange}
                          className="w-full bg-white/5 border border-white/10 p-2.5 text-xs text-beige focus:outline-none focus:border-gold transition-colors font-light"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={!selectedTable || isSyncing}
                  className={`btn-premium w-full mt-8 py-4 text-xs font-semibold tracking-wider uppercase transition-all ${
                    selectedTable && !isSyncing
                      ? 'bg-gold hover:bg-gold-light text-forest shadow-lg'
                      : 'bg-white/5 border-white/5 text-sage cursor-not-allowed opacity-40'
                  }`}
                >
                  {isSyncing ? 'Syncing with Google Sheets...' : selectedTable ? `Reserve Table ${selectedTable.label}` : 'Select a Table to Book'}
                </button>
              </form>
            </div>

          </div>
        )}
      </div>
    </section>
  );
};
