
import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="aspect-[4/5] relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1000&auto=format&fit=crop" 
                alt="Minimalist Design Philosophy" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-stone-900/10" />
            </div>
            
            {/* Experience Badge */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-8 -right-8 bg-amber-600 text-white p-10 rounded-2xl hidden md:block"
            >
              <div className="text-4xl font-serif font-bold">15+</div>
              <div className="text-xs uppercase tracking-widest opacity-80 mt-1">Years of<br/>Design Excellence</div>
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full lg:w-1/2"
          >
            <span className="text-amber-700 font-bold uppercase tracking-widest text-xs mb-4 block">About Iqbal Interior</span>
            <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-8 leading-tight">
              Crafting Timeless Spaces with <span className="italic">Unmatched Integrity</span>
            </h2>
            <p className="text-stone-600 mb-6 leading-relaxed text-lg">
              At IQBAL INTERIOR, we believe your space is a reflection of your personality and ambitions. Based in the heart of Mumbai, we have been transforming residential and commercial spaces into artistic benchmarks for over a decade.
            </p>
            <p className="text-stone-600 mb-10 leading-relaxed">
              Our philosophy revolves around three pillars: Quality, Trust, and Seamless Execution. Whether it's a cozy studio apartment or a sprawling corporate office, we bring the same level of dedication and premium craftsmanship to every square foot.
            </p>

            <div className="grid grid-cols-2 gap-8 mb-10">
              <div>
                <h4 className="font-serif text-xl mb-2">Expert Team</h4>
                <p className="text-sm text-stone-500">Dedicated designers and master craftsmen ensuring perfection.</p>
              </div>
              <div>
                <h4 className="font-serif text-xl mb-2">Bespoke Design</h4>
                <p className="text-sm text-stone-500">Tailored solutions that match your unique lifestyle and budget.</p>
              </div>
            </div>

            <button className="px-8 py-3 bg-stone-900 text-white rounded-full text-sm font-bold uppercase tracking-widest hover:bg-stone-800 transition-colors">
              Read Our Story
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
