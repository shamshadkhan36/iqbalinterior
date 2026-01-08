
import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const WHATSAPP_NUMBER = "919000000000";

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop" 
          alt="Modern Interior Living Room" 
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-6 text-center text-white">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-amber-200 uppercase tracking-[0.4em] text-xs mb-6 font-semibold"
        >
          Iqbal Interior • Mumbai
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-serif max-w-4xl mx-auto mb-8 leading-tight"
        >
          Modern Interior Design That <span className="italic text-amber-200">Transforms</span> Your Space
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-stone-300 md:text-xl max-w-2xl mx-auto mb-12 font-light"
        >
          Specializing in premium residential and sophisticated commercial interiors across Mumbai. Crafted with precision and passion.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a 
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello!%20I'm%20interested%20in%20an%20interior%20consultation.`}
            className="px-10 py-4 bg-amber-600 hover:bg-amber-700 text-white rounded-full font-bold uppercase tracking-widest text-sm transition-all transform hover:scale-105"
          >
            Get Free Consultation
          </a>
          <a 
            href="#projects"
            className="px-10 py-4 border border-white/30 hover:bg-white/10 text-white rounded-full font-bold uppercase tracking-widest text-sm transition-all backdrop-blur-sm"
          >
            View Projects
          </a>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
