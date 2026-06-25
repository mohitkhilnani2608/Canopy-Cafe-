import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Leaf, ShieldAlert, Sparkles, ChefHat } from 'lucide-react';

const StatCounter = ({ target, suffix = '', duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseFloat(target.toString().replace(/[^0-9.]/g, ''));
    const isFloat = target.toString().includes('.');
    const stepTime = 16; // 60 FPS
    const totalSteps = duration / stepTime;
    const increment = end / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(isFloat ? parseFloat(start.toFixed(1)) : Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return (
    <span ref={ref} className="text-3xl md:text-5xl font-light text-gold font-playfair">
      {count}
      {suffix}
    </span>
  );
};

export const About = () => {
  const timelineData = [
    {
      year: '2014',
      title: 'The Seed is Planted',
      desc: 'Canopy is founded in an abandoned Victorian greenhouse by three visionaries wanting to bridge nature and premium dining.'
    },
    {
      year: '2018',
      title: 'Award Winning Design',
      desc: 'Voted Best Botanical Sanctuary by London Design Awards. We expanded our spaces with living plant walls and glass roofs.'
    },
    {
      year: '2022',
      title: 'Zero Waste & Sustainability',
      desc: 'Implemented a 100% compostable packaging system and partnered directly with organic, rain-irrigated farms.'
    },
    {
      year: '2026',
      title: 'Sheltered Stories',
      desc: 'Celebrating over a decade of providing peaceful retreats, botanical workshops, and memories worldwide.'
    }
  ];

  return (
    <section id="about" className="relative w-full py-24 bg-forest-dark overflow-hidden border-t border-white/5">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-sage/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] tracking-[0.25em] uppercase text-gold font-semibold">Our Philosophy</span>
          <h2 className="text-3xl md:text-5xl font-light text-beige mt-2 font-playfair tracking-wide leading-tight">
            Crafting Spaces of Harmony & taste
          </h2>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-4" />
        </div>

        {/* Philosophy, Sustainability & Craft Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="p-8 glass border border-white/5 flex flex-col justify-between"
          >
            <div>
              <div className="p-3 bg-gold/10 border border-gold/25 w-fit rounded-none mb-6">
                <Leaf className="w-6 h-6 text-gold" />
              </div>
              <h3 className="text-xl text-beige mb-3 font-playfair font-normal">Botanical Sanctuary</h3>
              <p className="text-xs text-sage-light leading-relaxed font-light">
                We believe dining is more than just tasting—it is breathing. Canopy spaces are carefully curated with live air-purifying foliage, soundproofing wood materials, and soft lighting to form a tranquil sanctuary away from the city hustle.
              </p>
            </div>
            <div className="mt-8 text-[10px] tracking-widest text-gold uppercase font-semibold">Breathe Deep</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="p-8 glass border border-white/5 flex flex-col justify-between"
          >
            <div>
              <div className="p-3 bg-gold/10 border border-gold/25 w-fit rounded-none mb-6">
                <ChefHat className="w-6 h-6 text-gold" />
              </div>
              <h3 className="text-xl text-beige mb-3 font-playfair font-normal">The Craftsmanship</h3>
              <p className="text-xs text-sage-light leading-relaxed font-light">
                Our chefs and award-winning baristas combine modern culinary art with organic forest ingredients. From wild truffle pasta to latte art inspired by leaf patterns, every plate and cup is a handcrafted memory waiting to be shared.
              </p>
            </div>
            <div className="mt-8 text-[10px] tracking-widest text-gold uppercase font-semibold">Tasted with Care</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="p-8 glass border border-white/5 flex flex-col justify-between"
          >
            <div>
              <div className="p-3 bg-gold/10 border border-gold/25 w-fit rounded-none mb-6">
                <Award className="w-6 h-6 text-gold" />
              </div>
              <h3 className="text-xl text-beige mb-3 font-playfair font-normal">Rooted in Sustainability</h3>
              <p className="text-xs text-sage-light leading-relaxed font-light">
                We commit to zero-waste, composting 100% of our organic kitchen scraps back into community soil gardens. Our ingredients are locally sourced from fair-trade vertical farms that use recycled rainwater system channels.
              </p>
            </div>
            <div className="mt-8 text-[10px] tracking-widest text-gold uppercase font-semibold">100% Eco-Rooted</div>
          </motion.div>
        </div>

        {/* Animated Counter Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 glass-dark border border-white/5 mb-24 text-center">
          <div>
            <StatCounter target="50" suffix="K+" />
            <p className="text-[10px] tracking-widest uppercase text-sage mt-2">Delighted Guests</p>
          </div>
          <div>
            <StatCounter target="150" suffix="+" />
            <p className="text-[10px] tracking-widest uppercase text-sage mt-2">Botanical Dishes</p>
          </div>
          <div>
            <StatCounter target="4.9" suffix="" />
            <p className="text-[10px] tracking-widest uppercase text-sage mt-2">Customer Rating</p>
          </div>
          <div>
            <StatCounter target="12" suffix=" Yrs" />
            <p className="text-[10px] tracking-widest uppercase text-sage mt-2">Of Shared Stories</p>
          </div>
        </div>

        {/* Timeline Section */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[10px] tracking-[0.25em] uppercase text-gold font-semibold">Our Journey</span>
            <h3 className="text-2xl md:text-3xl font-light text-beige mt-1 font-playfair">Milestones Over the Years</h3>
          </div>

          <div className="relative border-l border-gold/30 ml-4 md:ml-32 space-y-12">
            {timelineData.map((item, idx) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="relative pl-8 md:pl-12"
              >
                {/* Year Badge */}
                <div className="absolute -left-[45px] md:-left-[125px] top-0 w-24 text-left md:text-right hidden md:block">
                  <span className="text-2xl font-light text-gold font-playfair">{item.year}</span>
                </div>
                
                {/* Visual Connector Dot */}
                <div className="absolute -left-[6px] top-2.5 w-3 h-3 bg-gold border border-forest rounded-full shadow-lg" />

                {/* Content Card */}
                <div className="p-6 glass border border-white/5 hover:border-gold/20 transition-colors">
                  <div className="flex items-center space-x-2 md:hidden mb-2">
                    <span className="text-lg font-light text-gold font-playfair">{item.year}</span>
                    <span className="text-white/20">—</span>
                  </div>
                  <h4 className="text-lg font-medium text-beige mb-2 font-playfair tracking-wide">{item.title}</h4>
                  <p className="text-xs text-sage-light leading-relaxed font-light">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
