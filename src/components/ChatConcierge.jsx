import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Leaf, Sparkles, Compass } from 'lucide-react';

const presetConversations = {
  welcome: {
    message: "Greetings, traveler of stories. I am Canopy Sage, your botanical concierge. How may I guide you beneath the canopy today?",
    suggestions: [
      { text: "🍂 Recommend dish by Mood", tag: "mood" },
      { text: "🌍 Sourcing & Sustainability", tag: "sourcing" },
      { text: "☕ Secret Recipes", tag: "secret" },
      { text: "🪑 Book a table", tag: "booking" }
    ]
  },
  mood: {
    message: "Tell me, what does your heart seek? Select a feeling to discover a perfect botanical pairing:",
    suggestions: [
      { text: "Peace & Study", tag: "mood_peace" },
      { text: "Lively & Social", tag: "mood_social" },
      { text: "Romantic Whisper", tag: "mood_romance" },
      { text: "Late-night Groove", tag: "mood_groove" }
    ]
  },
  sourcing: {
    message: "Canopy commits to zero-waste composting and organic partnerships. Our coffee is ethically wet-processed in Yirgacheffe, Ethiopia, and our cocoa is hand-harvested in Esmeraldas, Ecuador. We preserve the earth that feeds us.",
    suggestions: [
      { text: "View Sourcing Map", tag: "map" },
      { text: "Return to Main Menu", tag: "welcome" }
    ]
  },
  secret: {
    message: "Ah, the Whispering Leaves. Ask our baristas for the 'Moss Mint Affogato'—roasted pistachio ice cream drowned in pandan ristretto espresso. Or during evening hours, ask for the elderflower-infused 'Canopy Lavender Fizz' mocktail.",
    suggestions: [
      { text: "Great, thanks!", tag: "welcome" }
    ]
  },
  booking: {
    message: "Reservations can be secured via the table layout below. Our Indoor Greenhouse is perfect for focus, the Solarium for sunshine, and the Glass Lounge for acoustic music. Select a circle table on the map to begin.",
    suggestions: [
      { text: "Got it!", tag: "welcome" }
    ]
  },
  // Sub-mood recommendations
  mood_peace: {
    message: "I recommend the Morning Dew Matcha paired with a warm Pistachio Cardamom Bun. Excellent for steady concentration and peaceful clarity.",
    suggestions: [{ text: "Back", tag: "mood" }, { text: "Return home", tag: "welcome" }]
  },
  mood_social: {
    message: "Opt for the Canopy Green Harvest Bowl and our crisp Moss & Tonic. Nutritious, alive, and keeps the energy light and vibrant.",
    suggestions: [{ text: "Back", tag: "mood" }, { text: "Return home", tag: "welcome" }]
  },
  mood_romance: {
    message: "Share our signature Forest Truffle Tagliatelle and toast with the smoked Autumn Wood-Smoke Negroni. High sensory romance beneath glowing lanterns.",
    suggestions: [{ text: "Back", tag: "mood" }, { text: "Return home", tag: "welcome" }]
  },
  mood_groove: {
    message: "Enjoy today's Wild Garlic Salmon Special with a side of Autumn Harvest Sourdough Pizza under acoustic acoustic rhythms.",
    suggestions: [{ text: "Back", tag: "mood" }, { text: "Return home", tag: "welcome" }]
  },
  map: {
    message: "Scroll to the Ingredient Journey section. It draws the active routes from our partner vertical farms in Kyoto and Ecuador to our lounge.",
    suggestions: [{ text: "Understood", tag: "welcome" }]
  }
};

export const ChatConcierge = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Initialize chatbot conversation
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{ sender: 'bot', text: presetConversations.welcome.message }]);
      setSuggestions(presetConversations.welcome.suggestions);
    }
  }, [messages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSuggestionClick = (tag, text) => {
    // Add user's message choice
    setMessages(prev => [...prev, { sender: 'user', text: text }]);
    setSuggestions([]);
    setIsTyping(true);

    // Simulate thinking delay
    setTimeout(() => {
      setIsTyping(false);
      const data = presetConversations[tag] || presetConversations.welcome;
      setMessages(prev => [...prev, { sender: 'bot', text: data.message }]);
      setSuggestions(data.suggestions || []);
    }, 900);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 font-inter">
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-4 bg-gold hover:bg-gold-light text-forest rounded-full shadow-2xl transition-transform hover:scale-105 flex items-center justify-center relative border border-gold-light"
      >
        <AnimatePresence mode="wait">
          {isOpen ? <X size={20} key="close" /> : <MessageSquare size={20} key="chat" />}
        </AnimatePresence>
        {/* Unread dot indicator */}
        {!isOpen && (
          <span className="absolute top-0 right-0 w-3 h-3 bg-red-600 rounded-full border-2 border-forest animate-pulse" />
        )}
      </button>

      {/* Chat Window Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-16 right-0 w-80 md:w-96 h-[460px] glass border border-gold/30 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4.5 bg-forest border-b border-white/5 flex items-center space-x-3">
              <div className="p-2 bg-gold/15 border border-gold/30 text-gold rounded-full">
                <Leaf size={14} className="animate-sway" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-beige tracking-wider uppercase font-playfair flex items-center space-x-1.5">
                  <span>Canopy Sage</span>
                  <Sparkles size={10} className="text-gold animate-pulse" />
                </h4>
                <span className="text-[8px] text-sage tracking-widest uppercase font-light">Botanical Concierge AI</span>
              </div>
            </div>

            {/* Message Thread Body */}
            <div className="flex-grow p-4 overflow-y-auto space-y-4 scrollbar-thin scrollbar-thumb-gold/25 scrollbar-track-transparent">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3.5 text-xs leading-relaxed font-light ${
                      msg.sender === 'user'
                        ? 'bg-gold/15 border border-gold/35 text-beige rounded-none'
                        : 'bg-white/5 border border-white/5 text-sage-light rounded-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Typing Loader animation */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/5 border border-white/5 p-3 flex space-x-1">
                    <span className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                    <span className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce" style={{ animationDelay: '0.15s' }} />
                    <span className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce" style={{ animationDelay: '0.3s' }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestion Badges Footer */}
            <div className="p-4 border-t border-white/5 bg-forest-dark/45 space-y-2 flex flex-col">
              {suggestions.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {suggestions.map((sug, i) => (
                    <button
                      key={i}
                      onClick={() => handleSuggestionClick(sug.tag, sug.text)}
                      className="text-[10px] tracking-wider bg-white/5 hover:bg-gold/10 text-beige hover:text-gold border border-white/10 hover:border-gold/30 px-3 py-1.5 transition-all text-left"
                    >
                      {sug.text}
                    </button>
                  ))}
                </div>
              )}
              
              <div className="text-[8px] uppercase tracking-widest text-sage/75 text-center mt-2">
                "A Sanctuary Crafted for the Senses."
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
