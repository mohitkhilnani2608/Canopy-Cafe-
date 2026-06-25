import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, Crown, LogOut, Database, Calendar, Mail, User, 
  Copy, Check, ExternalLink, Lock, HelpCircle, FileSpreadsheet, RefreshCw, X
} from 'lucide-react';
import { getSimulatedSheetRecords } from '../utils/googleSheets';
import confetti from 'canvas-confetti';

export const LoginSection = () => {
  const { 
    user, setUser, logout, 
    reservations, addReservation, deleteReservation, updateReservation, 
    setActivePage, activeMood 
  } = useApp();
  const [copied, setCopied] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [simulatedRows, setSimulatedRows] = useState([]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Simulated Google Sign-in states
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [simStep, setSimStep] = useState(1);
  const [simEmail, setSimEmail] = useState('');
  const [simName, setSimName] = useState('');

  // Check if a developer configured client ID exists
  const hasRealClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID && 
    import.meta.env.VITE_GOOGLE_CLIENT_ID.trim() !== "" && 
    !import.meta.env.VITE_GOOGLE_CLIENT_ID.includes("YOUR_GOOGLE_CLIENT_ID");

  // Check if a link to the real Google Sheet is configured
  const hasSheetUrl = import.meta.env.VITE_GOOGLE_SHEET_URL && 
    import.meta.env.VITE_GOOGLE_SHEET_URL.trim() !== "";

  // Check if the currently logged-in user is the Cafe Owner (Mohit)
  const isOwner = user && 
    (user.email?.toLowerCase() === 'mohitkhilnani2608@gmail.cm' || 
     user.email?.toLowerCase() === 'mohitkhilnani2608@gmail.com') && 
    user.name?.toLowerCase().trim().includes('mohit');

  // Cafe Owner Panel views and inline editing states
  const [activeDashboardView, setActiveDashboardView] = useState('member'); // 'member' or 'owner'
  const [editingCell, setEditingCell] = useState(null); // { idx, field }
  const [editValue, setEditValue] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [zoneFilter, setZoneFilter] = useState('all');

  const startEditing = (idx, field, val) => {
    setEditingCell({ idx, field });
    setEditValue(val || '');
  };

  const saveEdit = (idx, field) => {
    updateReservation(idx, { [field]: editValue });
    setEditingCell(null);
  };

  const handleOwnerAddRow = () => {
    addReservation('I1', {
      name: 'New Customer',
      email: 'customer@gmail.com',
      zone: 'indoor',
      table: 'T-1',
      guests: '2',
      date: new Date().toISOString().split('T')[0],
      time: '18:00',
      timestamp: new Date().toLocaleString()
    });
    confetti({
      particleCount: 50,
      spread: 40,
      colors: ['#D4B483', '#E8DFC8']
    });
  };

  const handleExportCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Row,Timestamp,Guest Name,Email,Zone,Table ID,Guests,Date,Time\n";
    
    reservations.forEach((res, idx) => {
      const timestamp = res.timestamp || 'System Preset';
      const name = res.name || 'Reserved';
      const email = res.email || 'management@canopy.com';
      const zone = res.zone || (res.id?.startsWith('G') ? 'garden' : res.id?.startsWith('L') ? 'lounge' : 'indoor');
      const table = res.id || 'I2';
      const guests = res.guests || '4';
      const date = res.date || 'Today';
      const time = res.time || '18:00';
      
      const row = `"${idx + 1}","${timestamp}","${name}","${email}","${zone}","${table}","${guests}","${date}","${time}"\n`;
      csvContent += row;
    });
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "canopy_bookings_sheet.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Initialize Google Identity Services
  useEffect(() => {
    if (!user && typeof window !== 'undefined' && hasRealClientId) {
      const initGsi = () => {
        if (window.google?.accounts?.id) {
          const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
          
          window.google.accounts.id.initialize({
            client_id: clientId,
            callback: handleCredentialResponse,
            auto_select: false,
            cancel_on_tap_outside: true,
          });

          const btnParent = document.getElementById("google-signin-btn");
          if (btnParent) {
            window.google.accounts.id.renderButton(btnParent, {
              theme: "filled_blue",
              size: "large",
              text: "signin_with",
              shape: "rectangular",
              width: 250
            });
          }
        }
      };

      // Try immediately, or set a check interval in case the script loads slowly
      initGsi();
      const interval = setInterval(() => {
        if (window.google?.accounts?.id) {
          initGsi();
          clearInterval(interval);
        }
      }, 500);

      return () => clearInterval(interval);
    }
  }, [user, hasRealClientId]);

  // Load simulated spreadsheet rows on mount or when user changes
  useEffect(() => {
    if (user && isOwner) {
      setSimulatedRows(getSimulatedSheetRecords());
    }
  }, [user, isOwner]);

  const handleCredentialResponse = (response) => {
    const rawToken = response.credential;
    const decoded = decodeJwt(rawToken);
    if (decoded) {
      setUser({
        name: decoded.name || decoded.email,
        email: decoded.email,
        picture: decoded.picture,
        token: rawToken,
        tier: 'Green Tier', // Default tier
        points: 120
      });
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#D4B483', '#E8DFC8', '#1E3A2F']
      });
    }
  };

  const decodeJwt = (token) => {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(window.atob(base64).split('').map((c) => {
          return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));
      return JSON.parse(jsonPayload);
    } catch (e) {
      console.error("JWT Decode error:", e);
      return null;
    }
  };

  const handleDemoLogin = () => {
    setUser({
      name: "Seraphina Vance",
      email: "seraphina.vance@canopysociety.com",
      picture: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
      tier: "Gold Sanctuary",
      points: 450
    });
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#D4B483', '#A3B18A', '#5C4033']
    });
  };

  const handleSimSubmit = (e) => {
    if (e) e.preventDefault();
    if (!simEmail.trim() || !simEmail.includes('@')) {
      alert("Please enter a valid email address");
      return;
    }
    if (!simName.trim()) {
      alert("Please enter your name");
      return;
    }

    const picture = `https://ui-avatars.com/api/?name=${encodeURIComponent(simName)}&background=D4B483&color=1E3A2F&bold=true&size=128`;
    
    setUser({
      name: simName,
      email: simEmail,
      picture: picture,
      tier: 'Green Tier',
      points: 120,
      isSimulated: true
    });
    
    setShowGoogleModal(false);
    setSimStep(1);
    setSimEmail('');
    setSimName('');
    
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#D4B483', '#E8DFC8', '#1E3A2F']
    });
  };

  const refreshSimulatedData = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setSimulatedRows(getSimulatedSheetRecords());
      setIsRefreshing(false);
    }, 600);
  };

  const copyScriptToClipboard = () => {
    const code = `function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    sheet.appendRow([
      data.timestamp,
      data.name,
      data.email,
      data.zone,
      data.table,
      data.guests,
      data.date,
      data.time
    ]);
    return ContentService.createTextOutput(JSON.stringify({result: "success"}))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({result: "error", error: error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}`;
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Get only user-created reservations matching user name/email
  const userReservations = reservations.filter(r => 
    !r.isPreset && (r.email === user?.email || r.name?.toLowerCase() === user?.name?.toLowerCase())
  );

  return (
    <div className="pt-24 min-h-screen bg-forest-dark pb-16 relative">
      <div className="absolute inset-0 bg-noise pointer-events-none opacity-[0.012]" />
      
      {/* Background ambient lighting */}
      <div className="absolute top-10 left-10 w-[300px] h-[300px] bg-gold/5 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <AnimatePresence mode="wait">
          {!user ? (
            /* ================= LOGIN FORM ================= */
            <motion.div
              key="login"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-md mx-auto my-12"
            >
              <div className="glass p-8 md:p-10 border border-gold/25 relative shadow-2xl bg-forest/45">
                {/* Visual Accent */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-forest text-[8px] font-bold tracking-[0.2em] uppercase px-4 py-1.5 border border-gold-light/20 flex items-center space-x-1">
                  <Lock size={9} />
                  <span>Secure Sanctuary Login</span>
                </div>

                <div className="text-center mt-4 mb-8">
                  <span className="text-[9px] tracking-[0.25em] uppercase text-gold font-semibold">Sanctuary Gate</span>
                  <h2 className="text-2xl md:text-3xl font-light text-beige mt-1 font-playfair tracking-wide">
                    Society Member Portal
                  </h2>
                  <div className="w-10 h-[1px] bg-gold mx-auto mt-3" />
                  <p className="text-xs text-sage mt-3 font-light leading-relaxed">
                    Gain entrance to your reservation cards, member profile, and coordinate your private lounge reservations.
                  </p>
                </div>

                {/* Google Sign-in Buttons */}
                <div className="flex flex-col items-center justify-center space-y-4 py-4 border-t border-b border-white/5">
                  {hasRealClientId ? (
                    <div id="google-signin-btn" className="w-full flex justify-center py-1 transition-all" />
                  ) : (
                    <button
                      onClick={() => setShowGoogleModal(true)}
                      className="w-[250px] h-[40px] bg-white text-[#1f1f1f] hover:bg-[#f8f9fa] border border-[#dadce0] rounded-md font-sans text-xs font-semibold flex items-center justify-center space-x-3 transition-all shadow-sm hover:shadow cursor-pointer"
                    >
                      <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24">
                        <path
                          fill="#4285F4"
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                        />
                        <path
                          fill="#EA4335"
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                        />
                      </svg>
                      <span>Sign in with Google</span>
                    </button>
                  )}
                  
                  <div className="flex items-center w-full px-8">
                    <div className="flex-grow h-[1px] bg-white/5" />
                    <span className="text-[9px] uppercase tracking-wider text-sage px-3">or</span>
                    <div className="flex-grow h-[1px] bg-white/5" />
                  </div>

                  {/* Sandbox Simulated Login Button */}
                  <button
                    onClick={handleDemoLogin}
                    className="w-[250px] py-3 bg-transparent hover:bg-gold/10 text-gold hover:text-gold-light border border-gold/30 hover:border-gold-light text-xs font-semibold tracking-wider uppercase transition-all flex items-center justify-center space-x-2"
                  >
                    <Sparkles size={13} />
                    <span>Demo Sandbox Login</span>
                  </button>
                  <p className="text-[9px] text-sage text-center italic max-w-[250px]">
                    Use sandbox login to verify the integration quickly without configuring Google Developer OAuth keys.
                  </p>
                </div>

                {/* Integration Status Footer */}
                <div className="mt-6 flex items-center justify-center space-x-2 text-[10px] text-sage">
                  <Database size={11} className="text-gold" />
                  <span>Google Sheets Sync:</span>
                  <span className={import.meta.env.VITE_GOOGLE_SHEETS_WEBAPP_URL ? "text-gold font-medium" : "text-amber-500 font-medium"}>
                    {import.meta.env.VITE_GOOGLE_SHEETS_WEBAPP_URL ? "Active Hook" : "Simulated Sandbox"}
                  </span>
                </div>
              </div>
            </motion.div>
          ) : (
            /* ================= MEMBER DASHBOARD ================= */
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-6xl mx-auto space-y-8"
            >
              {/* Profile Welcome Header */}
              <div className="glass-dark border border-white/5 p-6 flex flex-col md:flex-row items-center justify-between gap-6 bg-forest-dark/30 shadow-xl">
                <div className="flex items-center space-x-4">
                  <img
                    src={user.picture || 'https://www.gravatar.com/avatar?d=mp'}
                    alt={user.name}
                    className="w-14 h-14 rounded-full border-2 border-gold/50 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-[9px] tracking-widest uppercase text-gold font-semibold">Welcome Back</span>
                      <Crown size={10} className="text-gold animate-pulse" />
                    </div>
                    <h2 className="text-2xl font-light text-beige font-playfair tracking-wide">{user.name}</h2>
                    <span className="text-[10px] text-sage font-light">{user.email}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => {
                      setActivePage('bookings');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="px-5 py-2.5 bg-gold hover:bg-gold-light text-forest text-[10px] font-bold tracking-widest uppercase border border-gold/30 hover:border-gold-light transition-all cursor-pointer"
                  >
                    Reserve a Table
                  </button>
                  <button
                    onClick={() => {
                      logout();
                      setActivePage('home');
                    }}
                    className="p-2.5 rounded-none border border-white/10 hover:border-gold/30 hover:bg-white/5 transition-all text-sage hover:text-gold cursor-pointer"
                    title="Log Out Session"
                  >
                    <LogOut size={14} />
                  </button>
                </div>
              </div>

              {/* View Toggle tabs - Only visible for Cafe Owner */}
              {isOwner && (
                <div className="flex border-b border-white/5 pb-0.5 space-x-6 max-w-lg">
                  <button
                    onClick={() => setActiveDashboardView('member')}
                    className={`pb-3 text-xs tracking-widest uppercase transition-all cursor-pointer relative font-semibold ${
                      activeDashboardView === 'member' ? 'text-gold' : 'text-beige/40 hover:text-gold'
                    }`}
                  >
                    <span>Member Dashboard</span>
                    {activeDashboardView === 'member' && (
                      <motion.div
                        layoutId="dashboardViewLine"
                        className="absolute bottom-0 left-0 w-full h-[2px] bg-gold"
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}
                  </button>
                  
                  <button
                    onClick={() => setActiveDashboardView('owner')}
                    className={`pb-3 text-xs tracking-widest uppercase transition-all cursor-pointer relative font-semibold ${
                      activeDashboardView === 'owner' ? 'text-gold' : 'text-beige/40 hover:text-gold'
                    }`}
                  >
                    <span className="flex items-center space-x-1.5">
                      <FileSpreadsheet size={13} className="text-emerald-400" />
                      <span>Cafe Owner Panel (Google Sheet)</span>
                    </span>
                    {activeDashboardView === 'owner' && (
                      <motion.div
                        layoutId="dashboardViewLine"
                        className="absolute bottom-0 left-0 w-full h-[2px] bg-gold"
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}
                  </button>
                </div>
              )}

              {/* Dynamic View rendering */}
              <AnimatePresence mode="wait">
                {activeDashboardView === 'member' || !isOwner ? (
                  <motion.div
                    key="member-view"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className={isOwner ? "grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" : "max-w-2xl mx-auto w-full space-y-8"}
                  >
                    {/* Left Panel: Loyalty Card & User Bookings */}
                    <div className={isOwner ? "lg:col-span-5 space-y-8" : "w-full space-y-8"}>
                      {/* Loyalty card */}
                      <div className="relative h-56 rounded-none overflow-hidden bg-gradient-to-br from-[#122820] via-[#1A3A2F] to-[#255242] border border-gold/35 shadow-2xl p-6 flex flex-col justify-between group">
                        {/* Atmospheric overlays */}
                        <div className="absolute top-0 right-0 w-36 h-36 bg-gold/5 rounded-full blur-2xl pointer-events-none group-hover:bg-gold/10 transition-all duration-700" />
                        
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[8px] uppercase tracking-[0.25em] text-gold font-bold">Sanctuary Society</span>
                            <h3 className="text-lg font-light text-beige font-playfair tracking-wide uppercase mt-1">Canopy Club</h3>
                          </div>
                          <Crown className="text-gold animate-bounce-slow" size={24} />
                        </div>

                        <div className="my-2">
                          <div className="text-[9px] uppercase tracking-widest text-sage">Loyalty Tier</div>
                          <div className="text-2xl font-light text-beige font-playfair tracking-widest uppercase mt-0.5 text-gold flex items-center space-x-1.5">
                            <span>{user.tier || 'Green Tier'}</span>
                          </div>
                        </div>

                        <div className="flex justify-between items-end border-t border-white/10 pt-4">
                          <div>
                            <div className="text-[8px] uppercase tracking-widest text-sage">Acquired Leaf Points</div>
                            <div className="text-sm font-semibold text-beige font-mono mt-0.5">
                              {user.points ? user.points + userReservations.length * 50 : 120 + userReservations.length * 50} pts
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-[8px] uppercase tracking-widest text-sage">Member ID</div>
                            <div className="text-[10px] text-beige font-mono mt-0.5 uppercase">
                              {user.email ? user.email.slice(0, 5) + '-CP' : 'MEMB-CP'}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Booking Log Card */}
                      <div className="glass p-6 border border-white/5 bg-forest/30">
                        <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4">
                          <span className="text-xs uppercase tracking-wider text-beige font-medium flex items-center space-x-1.5">
                            <Calendar size={13} className="text-gold" />
                            <span>Your Table Bookings</span>
                          </span>
                          <span className="text-[10px] text-sage font-mono px-2 py-0.5 bg-white/5 border border-white/5">
                            {userReservations.length} Active
                          </span>
                        </div>

                        {userReservations.length === 0 ? (
                          <div className="text-center py-8 text-sage text-xs font-light">
                            <p>No active reservations found under your profile.</p>
                            <button
                              onClick={() => {
                                setActivePage('bookings');
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                              }}
                              className="text-gold hover:text-gold-light hover:underline uppercase tracking-wider text-[9px] mt-2 block mx-auto font-semibold"
                            >
                              Book Your First Table Now
                            </button>
                          </div>
                        ) : (
                          <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                            {userReservations.map((res, i) => (
                              <div 
                                key={i} 
                                className="bg-white/5 border border-white/5 p-3 flex justify-between items-center text-xs"
                              >
                                <div>
                                  <div className="font-semibold text-beige font-playfair tracking-wide">
                                    Table {res.id || 'N/A'} — {res.guests || '2'} Guests
                                  </div>
                                  <div className="text-[10px] text-sage mt-0.5">
                                    {res.date} at {res.time}
                                  </div>
                                </div>
                                <span className="text-[9px] uppercase tracking-widest text-gold bg-gold/10 px-2 py-0.5 border border-gold/15">
                                  Reserved
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Right Panel: Simulated Google Sheet and setup guide (7 Cols) */}
                    {isOwner && (
                      <div className="lg:col-span-7 space-y-8">
                        {/* Google Spreadsheet Sync View */}
                      <div className="glass p-6 border border-white/5 bg-forest/30 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4">
                            <div className="flex items-center space-x-2">
                              <FileSpreadsheet className="text-emerald-500" size={16} />
                              <span className="text-xs uppercase tracking-wider text-beige font-medium">
                                Live Google Sheets Sync Database
                              </span>
                            </div>
                            
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={refreshSimulatedData}
                                className="p-1 hover:bg-white/5 text-sage hover:text-gold transition-colors"
                                title="Refresh Database View"
                                disabled={isRefreshing}
                              >
                                <RefreshCw size={12} className={isRefreshing ? "animate-spin" : ""} />
                              </button>
                              <span className="text-[8px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 tracking-wider uppercase font-semibold">
                                {import.meta.env.VITE_GOOGLE_SHEETS_WEBAPP_URL ? "Spreadsheet Connected" : "Local Simulator"}
                              </span>
                            </div>
                          </div>

                          {/* Spreadsheet table UI */}
                          <div className="w-full overflow-x-auto text-[10px]">
                            <table className="w-full border-collapse text-left">
                              <thead>
                                <tr className="border-b border-white/10 text-sage uppercase tracking-wider font-semibold bg-white/5 text-[9px]">
                                  <th className="py-2.5 px-3">Timestamp</th>
                                  <th className="py-2.5 px-3">Guest Name</th>
                                  <th className="py-2.5 px-3">Email</th>
                                  <th className="py-2.5 px-3">Table</th>
                                  <th className="py-2.5 px-3">Guests</th>
                                  <th className="py-2.5 px-3">Date/Time</th>
                                </tr>
                              </thead>
                              <tbody>
                                {simulatedRows.length === 0 ? (
                                  <tr>
                                    <td colSpan="6" className="py-8 text-center text-sage font-light italic">
                                      No records logged yet. Book a table to see the sync populate in real-time.
                                    </td>
                                  </tr>
                                ) : (
                                  simulatedRows.map((row, idx) => (
                                    <tr 
                                      key={idx} 
                                      className="border-b border-white/5 hover:bg-white/5 transition-colors font-mono text-[9px] text-beige"
                                    >
                                      <td className="py-2 px-3 text-sage max-w-[80px] truncate">{row.timestamp}</td>
                                      <td className="py-2 px-3 font-semibold text-gold">{row.name}</td>
                                      <td className="py-2 px-3 truncate max-w-[120px]">{row.email}</td>
                                      <td className="py-2 px-3 text-center">{row.table} ({row.zone})</td>
                                      <td className="py-2 px-3 text-center">{row.guests}</td>
                                      <td className="py-2 px-3 text-sage-light">{row.date} {row.time}</td>
                                    </tr>
                                  ))
                                )}
                              </tbody>
                            </table>
                          </div>
                        </div>
                        
                        <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] text-sage">
                          <span>Format maps to standard spreadsheet header fields.</span>
                          <button
                            onClick={() => setShowGuide(!showGuide)}
                            className="text-gold hover:text-gold-light uppercase tracking-wider text-[9px] font-bold flex items-center space-x-1"
                          >
                            <HelpCircle size={11} />
                            <span>{showGuide ? "Hide Setup Guide" : "Setup Google Sheet (2 min)"}</span>
                          </button>
                        </div>
                      </div>

                      {/* Google Sheets Setup Guide Panel */}
                      <AnimatePresence>
                        {showGuide && (
                          <motion.div
                            id="owner-setup-guide"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.4 }}
                            className="glass p-6 border border-gold/20 bg-forest-dark/45 overflow-hidden shadow-lg"
                          >
                            <h4 className="text-sm font-semibold font-playfair text-gold flex items-center space-x-1.5 mb-2">
                              <Database size={14} />
                              <span>Link Your Real Google Spreadsheet</span>
                            </h4>
                            
                            <p className="text-[11px] text-sage font-light leading-relaxed mb-4">
                              Follow these simple steps to start receiving table reservation details inside your actual Google Spreadsheet:
                            </p>

                            <ol className="list-decimal list-inside text-[10px] text-beige space-y-2 font-light">
                              <li>Create a new <strong>Google Sheet</strong> and give it a title.</li>
                              <li>Go to <strong>Extensions &gt; Apps Script</strong>.</li>
                              <li>Delete the default code and paste the script snippet below.</li>
                              <li>Click <strong>Deploy &gt; New Deployment</strong>. Choose <strong>Web App</strong> as type.</li>
                              <li>Set Access to <strong>"Anyone"</strong>, and click Deploy.</li>
                              <li>Copy the generated <strong>Web App URL</strong>.</li>
                              <li>Add it to your <code>.env</code> file: <code>VITE_GOOGLE_SHEETS_WEBAPP_URL=YOUR_URL</code>.</li>
                            </ol>

                            <div className="mt-4 bg-black/40 border border-white/10 p-3 relative">
                              <div className="absolute top-2 right-2">
                                <button
                                  onClick={copyScriptToClipboard}
                                  className="p-1.5 bg-white/5 border border-white/10 hover:border-gold/30 hover:bg-white/10 text-sage hover:text-gold transition-all flex items-center space-x-1 text-[9px] uppercase tracking-wider font-semibold"
                                >
                                  {copied ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                                  <span>{copied ? "Copied!" : "Copy Code"}</span>
                                </button>
                              </div>
                              
                              <pre className="text-[8px] text-sage-light font-mono overflow-x-auto max-h-[140px] pt-4">
    {`function doPost(e) {
      try {
        var data = JSON.parse(e.postData.contents);
        var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
        sheet.appendRow([
          data.timestamp,
          data.name,
          data.email,
          data.zone,
          data.table,
          data.guests,
          data.date,
          data.time
        ]);
        return ContentService.createTextOutput(JSON.stringify({result: "success"}))
          .setMimeType(ContentService.MimeType.JSON);
      } catch (error) {
        return ContentService.createTextOutput(JSON.stringify({result: "error", error: error.toString()}))
          .setMimeType(ContentService.MimeType.JSON);
      }
    }`}
                              </pre>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                    )}
                  </motion.div>
                ) : (
                  /* ================= CAFE OWNER VIEW ================= */
                  <motion.div
                    key="owner-view"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    {/* Management Stats Banner */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="glass-dark p-4 border border-white/5 text-center shadow-lg">
                        <div className="text-[8px] uppercase tracking-[0.2em] text-sage">Total Reservation Rows</div>
                        <div className="text-2xl font-light text-beige font-playfair mt-1 text-gold">{reservations.length} Bookings</div>
                      </div>
                      <div className="glass-dark p-4 border border-white/5 text-center shadow-lg">
                        <div className="text-[8px] uppercase tracking-[0.2em] text-sage">Total Expected Guests</div>
                        <div className="text-2xl font-light text-beige font-playfair mt-1 text-gold">
                          {reservations.reduce((sum, r) => sum + parseInt(r.guests || '2'), 0)} Guests
                        </div>
                      </div>
                      <div className="glass-dark p-4 border border-white/5 text-center shadow-lg">
                        <div className="text-[8px] uppercase tracking-[0.2em] text-sage">Garden Solarium Seating</div>
                        <div className="text-2xl font-light text-beige font-playfair mt-1 text-gold">
                          {reservations.filter(r => r.zone === 'garden' || r.id?.startsWith('G')).length} Tables
                        </div>
                      </div>
                      <div className="glass-dark p-4 border border-white/5 text-center shadow-lg">
                        <div className="text-[8px] uppercase tracking-[0.2em] text-sage">Indoor & Lounge Seating</div>
                        <div className="text-2xl font-light text-beige font-playfair mt-1 text-gold">
                          {reservations.filter(r => r.zone !== 'garden' && !r.id?.startsWith('G')).length} Tables
                        </div>
                      </div>
                    </div>

                    {/* Interactive Google Sheets Grid Manager */}
                    <div className="glass p-6 border border-gold/15 bg-forest/35 shadow-2xl rounded">
                      
                      {/* Top Action controls */}
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5 pb-4 border-b border-white/5">
                        <div className="flex items-center space-x-2">
                          <FileSpreadsheet className="text-emerald-500 animate-pulse" size={20} />
                          <h3 className="text-md font-light text-beige font-playfair tracking-wide">
                            Reservations Google Sheets Database
                          </h3>
                        </div>

                        <div className="flex flex-wrap gap-2 items-center">
                          {/* Search */}
                          <input
                            type="text"
                            placeholder="Filter Name/Email/Table..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-white/5 border border-white/10 px-3 py-1.5 text-xs text-beige focus:outline-none focus:border-gold placeholder-sage/60 font-light"
                          />

                          {/* Zone select */}
                          <select
                            value={zoneFilter}
                            onChange={(e) => setZoneFilter(e.target.value)}
                            className="bg-[#14271F] border border-white/10 px-3 py-1.5 text-xs text-beige focus:outline-none focus:border-gold"
                          >
                            <option value="all">All Seating Zones</option>
                            <option value="indoor">Indoor Room</option>
                            <option value="garden">Garden Solarium</option>
                            <option value="lounge">Glass Lounge</option>
                          </select>

                          {/* Quick Tools */}
                          <button
                            onClick={handleOwnerAddRow}
                            className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer shadow-md"
                          >
                            + Add Row
                          </button>
                          
                          <button
                            onClick={handleExportCSV}
                            className="px-4 py-1.5 bg-gold hover:bg-gold-light text-forest text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer shadow-md"
                          >
                            Export CSV
                          </button>

                          {hasSheetUrl ? (
                            <a
                              href={import.meta.env.VITE_GOOGLE_SHEET_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-bold uppercase tracking-wider transition-all flex items-center space-x-1.5 shadow-md cursor-pointer no-underline"
                            >
                              <ExternalLink size={12} />
                              <span>Open Google Sheet</span>
                            </a>
                          ) : (
                            <button
                              onClick={() => {
                                // Toggle view back to member dashboard to view setup guide
                                setActiveDashboardView('member');
                                setShowGuide(true);
                                setTimeout(() => {
                                  document.getElementById('owner-setup-guide')?.scrollIntoView({ behavior: 'smooth' });
                                }, 200);
                              }}
                              className="px-4 py-1.5 bg-blue-800/40 hover:bg-blue-700/60 text-blue-300 hover:text-white border border-blue-500/30 hover:border-blue-500 text-[10px] font-bold uppercase tracking-wider transition-all flex items-center space-x-1.5 cursor-pointer shadow-md"
                            >
                              <HelpCircle size={12} />
                              <span>Link Real Sheet</span>
                            </button>
                          )}

                          <button
                            onClick={() => {
                              if (confirm("Are you sure you want to clear all spreadsheet reservations? This deletes all records.")) {
                                localStorage.removeItem('canopy_reservations');
                                window.location.reload();
                              }
                            }}
                            className="px-4 py-1.5 bg-red-800 hover:bg-red-700 text-white text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer shadow-md"
                          >
                            Reset
                          </button>
                        </div>
                      </div>

                      {/* Google Sheets styling grid table */}
                      <div className="w-full overflow-x-auto border border-white/10 rounded bg-black/30">
                        <table className="w-full border-collapse text-left text-xs font-sans">
                          <thead>
                            {/* Column labels A to I */}
                            <tr className="bg-white/5 border-b border-white/10 text-center text-[9px] font-mono text-sage">
                              <th className="py-1 border-r border-white/5 w-8"></th>
                              <th className="py-1 border-r border-white/5">A</th>
                              <th className="py-1 border-r border-white/5">B</th>
                              <th className="py-1 border-r border-white/5">C</th>
                              <th className="py-1 border-r border-white/5">D</th>
                              <th className="py-1 border-r border-white/5">E</th>
                              <th className="py-1 border-r border-white/5">F</th>
                              <th className="py-1 border-r border-white/5">G</th>
                              <th className="py-1 border-r border-white/5">H</th>
                              <th className="py-1">I</th>
                            </tr>
                            <tr className="bg-white/5 border-b border-white/10 text-sage uppercase tracking-wider text-[9px] font-mono">
                              <th className="py-2 px-1 text-center border-r border-white/5 font-bold">Row</th>
                              <th className="py-2 px-3 border-r border-white/5">Timestamp</th>
                              <th className="py-2 px-3 border-r border-white/5">Customer Name</th>
                              <th className="py-2 px-3 border-r border-white/5">Email Address</th>
                              <th className="py-2 px-3 border-r border-white/5">Seating Zone</th>
                              <th className="py-2 px-3 border-r border-white/5">Table ID</th>
                              <th className="py-2 px-3 border-r border-white/5">Guests</th>
                              <th className="py-2 px-3 border-r border-white/5">Date</th>
                              <th className="py-2 px-3 border-r border-white/5">Time</th>
                              <th className="py-2 px-3 text-center">Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {reservations.map((r, originalIndex) => ({ ...r, originalIndex }))
                              .filter(res => {
                                const name = res.name || 'Reserved';
                                const email = res.email || 'management@canopy.com';
                                const table = res.id || 'T-X';
                                const matchesSearch = 
                                  name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                  email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                  table.toLowerCase().includes(searchQuery.toLowerCase());
                                
                                const zone = res.zone || (res.id?.startsWith('G') ? 'garden' : res.id?.startsWith('L') ? 'lounge' : 'indoor');
                                const matchesZone = zoneFilter === 'all' || zone.toLowerCase() === zoneFilter.toLowerCase();
                                
                                return matchesSearch && matchesZone;
                              })
                              .map((res, idx) => {
                                const timestamp = res.timestamp || 'System Preset';
                                const name = res.name || 'Reserved';
                                const email = res.email || 'management@canopy.com';
                                const zone = res.zone || (res.id?.startsWith('G') ? 'garden' : res.id?.startsWith('L') ? 'lounge' : 'indoor');
                                const table = res.id || 'I2';
                                const guests = res.guests || '4';
                                const date = res.date || 'Today';
                                const time = res.time || '18:00';
                                const rowNum = idx + 1;

                                return (
                                  <tr key={idx} className="border-b border-white/5 hover:bg-white/5 font-mono text-[10px] text-beige select-none">
                                    {/* Index */}
                                    <td className="py-2 px-1 text-center bg-white/5 border-r border-white/5 text-sage text-[9px] font-bold">{rowNum}</td>
                                    
                                    {/* A: Timestamp */}
                                    <td className="py-2 px-3 border-r border-white/5 text-sage truncate max-w-[110px]">{timestamp}</td>
                                    
                                    {/* B: Name */}
                                    <td 
                                      onDoubleClick={() => startEditing(res.originalIndex, 'name', name)}
                                      className="py-2 px-3 border-r border-white/5 cursor-cell hover:bg-white/10 transition-colors font-semibold text-gold"
                                    >
                                      {editingCell?.idx === res.originalIndex && editingCell?.field === 'name' ? (
                                        <input
                                          type="text"
                                          value={editValue}
                                          onChange={(e) => setEditValue(e.target.value)}
                                          onBlur={() => saveEdit(res.originalIndex, 'name')}
                                          onKeyDown={(e) => e.key === 'Enter' && saveEdit(res.originalIndex, 'name')}
                                          autoFocus
                                          className="w-full bg-[#14271F] border border-gold text-beige text-[10px] p-0.5 focus:outline-none"
                                        />
                                      ) : (
                                        <span>{name}</span>
                                      )}
                                    </td>

                                    {/* C: Email */}
                                    <td 
                                      onDoubleClick={() => startEditing(res.originalIndex, 'email', email)}
                                      className="py-2 px-3 border-r border-white/5 cursor-cell hover:bg-white/10 transition-colors truncate max-w-[140px]"
                                    >
                                      {editingCell?.idx === res.originalIndex && editingCell?.field === 'email' ? (
                                        <input
                                          type="text"
                                          value={editValue}
                                          onChange={(e) => setEditValue(e.target.value)}
                                          onBlur={() => saveEdit(res.originalIndex, 'email')}
                                          onKeyDown={(e) => e.key === 'Enter' && saveEdit(res.originalIndex, 'email')}
                                          autoFocus
                                          className="w-full bg-[#14271F] border border-gold text-beige text-[10px] p-0.5 focus:outline-none"
                                        />
                                      ) : (
                                        <span>{email}</span>
                                      )}
                                    </td>

                                    {/* D: Zone */}
                                    <td 
                                      onDoubleClick={() => startEditing(res.originalIndex, 'zone', zone)}
                                      className="py-2 px-3 border-r border-white/5 cursor-cell hover:bg-white/10 transition-colors capitalize text-sage-light"
                                    >
                                      {editingCell?.idx === res.originalIndex && editingCell?.field === 'zone' ? (
                                        <select
                                          value={editValue}
                                          onChange={(e) => setEditValue(e.target.value)}
                                          onBlur={() => saveEdit(res.originalIndex, 'zone')}
                                          onKeyDown={(e) => e.key === 'Enter' && saveEdit(res.originalIndex, 'zone')}
                                          autoFocus
                                          className="w-full bg-[#14271F] border border-gold text-beige text-[10px] p-0.5 focus:outline-none"
                                        >
                                          <option value="indoor">Indoor</option>
                                          <option value="garden">Garden</option>
                                          <option value="lounge">Lounge</option>
                                        </select>
                                      ) : (
                                        <span>{zone}</span>
                                      )}
                                    </td>

                                    {/* E: Table ID */}
                                    <td 
                                      onDoubleClick={() => startEditing(res.originalIndex, 'id', table)}
                                      className="py-2 px-3 border-r border-white/5 cursor-cell hover:bg-white/10 transition-colors text-center font-semibold text-gold"
                                    >
                                      {editingCell?.idx === res.originalIndex && editingCell?.field === 'id' ? (
                                        <input
                                          type="text"
                                          value={editValue}
                                          onChange={(e) => setEditValue(e.target.value)}
                                          onBlur={() => saveEdit(res.originalIndex, 'id')}
                                          onKeyDown={(e) => e.key === 'Enter' && saveEdit(res.originalIndex, 'id')}
                                          autoFocus
                                          className="w-full bg-[#14271F] border border-gold text-beige text-[10px] p-0.5 text-center focus:outline-none"
                                        />
                                      ) : (
                                        <span>{table}</span>
                                      )}
                                    </td>

                                    {/* F: Guests */}
                                    <td 
                                      onDoubleClick={() => startEditing(res.originalIndex, 'guests', guests)}
                                      className="py-2 px-3 border-r border-white/5 cursor-cell hover:bg-white/10 transition-colors text-center"
                                    >
                                      {editingCell?.idx === res.originalIndex && editingCell?.field === 'guests' ? (
                                        <input
                                          type="text"
                                          value={editValue}
                                          onChange={(e) => setEditValue(e.target.value)}
                                          onBlur={() => saveEdit(res.originalIndex, 'guests')}
                                          onKeyDown={(e) => e.key === 'Enter' && saveEdit(res.originalIndex, 'guests')}
                                          autoFocus
                                          className="w-full bg-[#14271F] border border-gold text-beige text-[10px] p-0.5 text-center focus:outline-none"
                                        />
                                      ) : (
                                        <span>{guests}</span>
                                      )}
                                    </td>

                                    {/* G: Date */}
                                    <td 
                                      onDoubleClick={() => startEditing(res.originalIndex, 'date', date)}
                                      className="py-2 px-3 border-r border-white/5 cursor-cell hover:bg-white/10 transition-colors"
                                    >
                                      {editingCell?.idx === res.originalIndex && editingCell?.field === 'date' ? (
                                        <input
                                          type="date"
                                          value={editValue}
                                          onChange={(e) => setEditValue(e.target.value)}
                                          onBlur={() => saveEdit(res.originalIndex, 'date')}
                                          onKeyDown={(e) => e.key === 'Enter' && saveEdit(res.originalIndex, 'date')}
                                          autoFocus
                                          className="w-full bg-[#14271F] border border-gold text-beige text-[10px] p-0.5 focus:outline-none"
                                        />
                                      ) : (
                                        <span>{date}</span>
                                      )}
                                    </td>

                                    {/* H: Time */}
                                    <td 
                                      onDoubleClick={() => startEditing(res.originalIndex, 'time', time)}
                                      className="py-2 px-3 border-r border-white/5 cursor-cell hover:bg-white/10 transition-colors"
                                    >
                                      {editingCell?.idx === res.originalIndex && editingCell?.field === 'time' ? (
                                        <input
                                          type="time"
                                          value={editValue}
                                          onChange={(e) => setEditValue(e.target.value)}
                                          onBlur={() => saveEdit(res.originalIndex, 'time')}
                                          onKeyDown={(e) => e.key === 'Enter' && saveEdit(res.originalIndex, 'time')}
                                          autoFocus
                                          className="w-full bg-[#14271F] border border-gold text-beige text-[10px] p-0.5 focus:outline-none"
                                        />
                                      ) : (
                                        <span>{time}</span>
                                      )}
                                    </td>

                                    {/* I: Actions */}
                                    <td className="py-2 px-3 text-center">
                                      <button
                                        onClick={() => {
                                          if (confirm(`Remove reservation row for ${name}?`)) {
                                            deleteReservation(res.originalIndex);
                                          }
                                        }}
                                        className="px-2.5 py-0.5 bg-red-900/60 hover:bg-red-700/80 text-white text-[8px] uppercase tracking-wider font-bold transition-all rounded cursor-pointer"
                                      >
                                        Delete
                                      </button>
                                    </td>
                                  </tr>
                                );
                              })}
                          </tbody>
                        </table>
                      </div>

                      <div className="mt-3 text-[10px] text-sage text-center italic">
                        💡 Double-click any cell (Name, Email, Zone, Table ID, Guests, Date, or Time) to edit inline. Edits sync globally in real-time.
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Google Authentication Simulation Modal */}
      <AnimatePresence>
        {showGoogleModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white text-[#202124] w-full max-w-[440px] p-8 md:p-10 border border-[#dadce0] shadow-2xl rounded-lg font-sans relative"
            >
              {/* Close Button */}
              <button 
                onClick={() => { setShowGoogleModal(false); setSimStep(1); }}
                className="absolute top-4 right-4 text-[#5f6368] hover:bg-black/5 p-2 rounded-full transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>

              {/* Google Brand Header */}
              <div className="flex items-center justify-center space-x-1.5 mb-6">
                <svg className="w-[22px] h-[22px]" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <span className="font-semibold text-lg text-[#5f6368] font-sans tracking-tight">Google</span>
              </div>

              <div className="text-center mb-8">
                <h3 className="text-2xl font-normal text-[#202124] tracking-tight">Sign in</h3>
                <p className="text-sm text-[#202124] mt-1.5 font-light">to continue to Canopy Sanctuary</p>
              </div>

              {simStep === 1 ? (
                /* Simulated Step 1: Gmail Account Input */
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (simEmail.trim() && simEmail.includes('@')) {
                      setSimStep(2);
                    } else {
                      alert('Please enter a valid email address.');
                    }
                  }}
                  className="space-y-6"
                >
                  <div className="relative">
                    <input
                      type="email"
                      required
                      placeholder="Email (e.g., yourname@gmail.com)"
                      value={simEmail}
                      onChange={(e) => setSimEmail(e.target.value)}
                      className="w-full px-4 py-3.5 border border-[#dadce0] rounded focus:outline-none focus:border-[#1a73e8] focus:ring-1 focus:ring-[#1a73e8] text-sm text-[#202124] bg-white placeholder-[#5f6368]/70"
                    />
                  </div>
                  <div className="flex justify-between items-center text-xs text-[#1a73e8] font-medium">
                    <span className="hover:underline cursor-pointer">Forgot email?</span>
                    <span className="hover:underline cursor-pointer">Create account</span>
                  </div>
                  <div className="flex justify-between items-center pt-6 border-t border-[#f1f3f4]">
                    <span className="text-xs text-[#5f6368] font-light">Simulation Mode</span>
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-[#1a73e8] hover:bg-[#1557b0] text-white text-xs font-semibold rounded tracking-wider transition-colors cursor-pointer"
                    >
                      Next
                    </button>
                  </div>
                </form>
              ) : (
                /* Simulated Step 2: Name Input */
                <form onSubmit={handleSimSubmit} className="space-y-6">
                  <div className="flex items-center space-x-2 border border-[#dadce0] p-1.5 rounded-full w-fit max-w-full bg-[#f8f9fa]">
                    <div className="w-5 h-5 rounded-full bg-[#1a73e8] text-white flex items-center justify-center text-[10px] font-bold">
                      {simEmail.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-xs text-[#3c4043] truncate pr-2 font-medium">{simEmail}</span>
                  </div>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      value={simName}
                      onChange={(e) => setSimName(e.target.value)}
                      className="w-full px-4 py-3.5 border border-[#dadce0] rounded focus:outline-none focus:border-[#1a73e8] focus:ring-1 focus:ring-[#1a73e8] text-sm text-[#202124] bg-white placeholder-[#5f6368]/70"
                    />
                  </div>
                  <div className="flex justify-between items-center text-xs text-[#1a73e8] font-medium">
                    <span onClick={() => setSimStep(1)} className="hover:underline text-[#5f6368] cursor-pointer">Back</span>
                  </div>
                  <div className="flex justify-between items-center pt-6 border-t border-[#f1f3f4]">
                    <span className="text-xs text-[#5f6368] font-light">Simulation Mode</span>
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-[#1a73e8] hover:bg-[#1557b0] text-white text-xs font-semibold rounded tracking-wider transition-colors cursor-pointer"
                    >
                      Sign In
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
