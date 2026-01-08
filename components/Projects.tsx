
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';

const projectImages = [
  { id: 1, src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800", title: "Minimalist Lounge", category: "Residential" },
  { id: 2, src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800", title: "Emerald Suite", category: "Residential" },
  { id: 3, src: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800", title: "Modern Studio", category: "Office" },
  { id: 4, src: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&q=80&w=800", title: "Scandi Kitchen", category: "Kitchen" },
  { id: 5, src: "https://images.unsplash.com/photo-1616137422495-1e9e46e2aa77?auto=format&fit=crop&q=80&w=800", title: "Velvet Cinema Room", category: "Residential" },
  { id: 6, src: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&q=80&w=800", title: "Corporate Hub", category: "Office" },
];

const Projects: React.FC = () => {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const selectedProject = projectImages.find(p => p.id === selectedId);

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-amber-700 font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Our Portfolio</span>
            <h2 className="text-4xl md:text-5xl font-serif text-stone-900 leading-tight">
              A Glimpse of Our <span className="italic">Recent Transformations</span>
            </h2>
          </div>
          <div className="flex gap-4">
             {/* Simple filter tabs could go here */}
             <button className="text-sm font-bold uppercase tracking-widest text-amber-700 border-b-2 border-amber-700 pb-1">All Work</button>
             <button className="text-sm font-bold uppercase tracking-widest text-stone-400 hover:text-stone-600 transition-colors pb-1">Residential</button>
             <button className="text-sm font-bold uppercase tracking-widest text-stone-400 hover:text-stone-600 transition-colors pb-1">Commercial</button>
          </div>
        </div>

        {/* Masonry-like Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {projectImages.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedId(project.id)}
              className="relative group cursor-pointer overflow-hidden rounded-2xl break-inside-avoid"
            >
              <img 
                src={project.src} 
                alt={project.title} 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/60 transition-all duration-500 flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100">
                <span className="text-amber-400 text-xs font-bold uppercase tracking-[0.2em] mb-2">{project.category}</span>
                <h4 className="text-white text-2xl font-serif">{project.title}</h4>
                <div className="mt-4 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30">
                  <ZoomIn className="w-5 h-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedId && selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-stone-950/95 p-6 md:p-12"
              onClick={() => setSelectedId(null)}
            >
              <button className="absolute top-8 right-8 text-white hover:rotate-90 transition-transform p-2">
                <X className="w-8 h-8" />
              </button>
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="max-w-5xl w-full"
                onClick={e => e.stopPropagation()}
              >
                <img 
                  src={selectedProject.src} 
                  alt={selectedProject.title} 
                  className="w-full h-auto rounded-lg shadow-2xl max-h-[80vh] object-contain mx-auto"
                />
                <div className="mt-8 text-center">
                   <h3 className="text-white text-3xl font-serif mb-2">{selectedProject.title}</h3>
                   <p className="text-stone-400 uppercase tracking-widest text-sm">{selectedProject.category} Design</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
