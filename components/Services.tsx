
import React from 'react';
import { motion } from 'framer-motion';
import { Home, ChefHat, Layout, Briefcase, Ruler, Sparkles } from 'lucide-react';

const services = [
  {
    icon: <Home className="w-8 h-8" />,
    title: "Home Interior Design",
    description: "Personalized residential solutions ranging from luxury apartments to modern bungalows.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=800"
  },
  {
    icon: <ChefHat className="w-8 h-8" />,
    title: "Modular Kitchen",
    description: "Functional and stylish kitchen layouts optimized for space and efficient workflows.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop"
  },
  {
    icon: <Layout className="w-8 h-8" />,
    title: "False Ceiling",
    description: "Innovative ceiling designs with premium lighting solutions to enhance any room's ambiance.",
    image: "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?q=80&w=1000&auto=format&fit=crop"
  },
  {
    icon: <Briefcase className="w-8 h-8" />,
    title: "Office & Shop Interiors",
    description: "Commercial spaces designed to boost productivity and leave a lasting brand impression.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800"
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-stone-50">
      <div className="container mx-auto px-6">
        
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-amber-700 font-bold uppercase tracking-[0.3em] text-xs mb-4 block"
          >
            Our Expertise
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif text-stone-900"
          >
            Comprehensive Design Services
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group border border-stone-100"
            >
              <div className="h-48 relative overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-stone-900/20 group-hover:bg-stone-900/40 transition-colors" />
              </div>
              <div className="p-8">
                <div className="text-amber-600 mb-6 bg-amber-50 w-16 h-16 rounded-2xl flex items-center justify-center">
                  {service.icon}
                </div>
                <h3 className="text-xl font-serif mb-4 text-stone-900">{service.title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <div className="flex items-center text-xs font-bold uppercase tracking-widest text-stone-400 group-hover:text-amber-700 transition-colors">
                  Learn More <Sparkles className="w-3 h-3 ml-2" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
