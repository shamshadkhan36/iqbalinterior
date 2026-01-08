
import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Clock, ShieldCheck, CreditCard } from 'lucide-react';

const features = [
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Modern Designs",
    desc: "Stay ahead with trend-setting concepts that prioritize both aesthetics and functionality."
  },
  {
    icon: <Clock className="w-8 h-8" />,
    title: "On-time Delivery",
    desc: "We respect your timelines. Project schedules are mapped and executed with military precision."
  },
  {
    icon: <ShieldCheck className="w-8 h-8" />,
    title: "Quality Materials",
    desc: "No compromises. We source premium-grade wood, finishes, and hardware for long-lasting luxury."
  },
  {
    icon: <CreditCard className="w-8 h-8" />,
    title: "Affordable Pricing",
    desc: "Premium interiors don't always mean exorbitant prices. We offer value-engineered solutions."
  }
];

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-24 bg-stone-900 text-white">
      <div className="container mx-auto px-6 text-center">
        
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-amber-500 font-bold uppercase tracking-[0.3em] text-xs mb-4 block"
        >
          Why Choose Iqbal Interior
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-serif mb-20"
        >
          Commitment to Excellence
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="flex flex-col items-center group"
            >
              <div className="w-20 h-20 rounded-full border border-white/10 flex items-center justify-center mb-8 group-hover:bg-amber-600 group-hover:border-amber-600 transition-all duration-500 text-amber-500 group-hover:text-white">
                {feature.icon}
              </div>
              <h3 className="text-xl font-serif mb-4">{feature.title}</h3>
              <p className="text-stone-400 text-sm leading-relaxed max-w-[250px] mx-auto">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-24 pt-16 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          <div>
            <div className="text-4xl font-serif text-amber-500 font-bold mb-1">500+</div>
            <div className="text-xs uppercase tracking-widest text-stone-500">Happy Clients</div>
          </div>
          <div>
            <div className="text-4xl font-serif text-amber-500 font-bold mb-1">1k+</div>
            <div className="text-xs uppercase tracking-widest text-stone-500">Projects Done</div>
          </div>
          <div>
            <div className="text-4xl font-serif text-amber-500 font-bold mb-1">100%</div>
            <div className="text-xs uppercase tracking-widest text-stone-500">Satisfaction</div>
          </div>
          <div>
            <div className="text-4xl font-serif text-amber-500 font-bold mb-1">Mumbai</div>
            <div className="text-xs uppercase tracking-widest text-stone-500">Based Operations</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
