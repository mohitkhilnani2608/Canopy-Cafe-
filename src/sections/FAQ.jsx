import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const faqList = [
  {
    question: 'How do I request mood-based dish recommendations?',
    answer: 'Simply click our floating botanical chatbot ("Canopy Sage") in the bottom-right corner! Select "🍂 Recommend dish by Mood", and describe what you are looking for—whether it is quiet concentration, active business meetings, romance, or live acoustics.'
  },
  {
    question: 'Are there vegan and gluten-free items on the menu?',
    answer: 'Absolutely. Many of our artisan tarts (like the Wild Berry Forest Cheesecake) are gluten-free, using roasted walnut flour crusts. We also offer vegan almond and macadamia milks for all coffees, and full customization layers for pizzas, burgers, and coffees in our Customizer section.'
  },
  {
    question: 'Can I book tables for special events or photography shoots?',
    answer: 'Yes. Our Solarium room and Glass Lounge are available for private botanical gatherings, birthday celebrations, and editorial photography. Please reach out via our contact email at reservations@canopycafe.com or submit a request directly through the concierge.'
  },
  {
    question: 'Where do your organic ingredients come from?',
    answer: 'We partner directly with family farms. Our organic coffee beans are harvested in Yirgacheffe, Ethiopia, our ceremonial-grade matcha is stone-ground in Kyoto, Japan, and our wood-fired pizza squashes are grown locally in rainwater vertical greenhouses.'
  }
];

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative w-full py-24 bg-forest overflow-hidden border-t border-white/5">
      <div className="max-w-3xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[10px] tracking-[0.25em] uppercase text-gold font-semibold font-inter">Inquiries</span>
          <h2 className="text-3xl md:text-5xl font-light text-beige mt-2 font-playfair tracking-wide">
            Frequently Asked
          </h2>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-4" />
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqList.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="glass border border-white/5 transition-colors duration-300"
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full flex items-center justify-between p-5 text-left text-xs font-semibold uppercase tracking-wider text-beige hover:text-gold transition-colors"
                >
                  <span className="flex items-center space-x-3 pr-4">
                    <HelpCircle size={14} className="text-gold flex-shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  {isOpen ? <ChevronUp size={14} className="text-gold" /> : <ChevronDown size={14} />}
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-5 pt-0 border-t border-white/5 text-xs text-sage-light leading-relaxed font-light font-sans">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
