
import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageSquare } from 'lucide-react';

const Contact: React.FC = () => {
  const WHATSAPP_NUMBER = "919000000000";

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Info Side */}
          <div>
            <span className="text-amber-700 font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Get In Touch</span>
            <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-10">
              Ready to <span className="italic">elevate</span> your space?
            </h2>
            
            <div className="space-y-10 mb-12">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-xl bg-stone-100 flex items-center justify-center shrink-0 text-amber-700">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Our Studio</h4>
                  <p className="text-stone-500">102, Design Avenue, Linking Road, Bandra West, Mumbai - 400050</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-xl bg-stone-100 flex items-center justify-center shrink-0 text-amber-700">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Call Us</h4>
                  <p className="text-stone-500">+91 90000 00000</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-xl bg-stone-100 flex items-center justify-center shrink-0 text-amber-700">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Email</h4>
                  <p className="text-stone-500">hello@iqbalinterior.com</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
               <a 
                 href={`https://wa.me/${WHATSAPP_NUMBER}`}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="flex items-center gap-3 px-8 py-4 bg-green-600 text-white rounded-full font-bold uppercase tracking-widest text-xs transition-transform hover:scale-105"
               >
                 <MessageSquare className="w-4 h-4" /> WhatsApp Enquiry
               </a>
               <a 
                 href="tel:+919000000000"
                 className="flex items-center gap-3 px-8 py-4 border border-stone-200 text-stone-900 rounded-full font-bold uppercase tracking-widest text-xs transition-colors hover:bg-stone-50"
               >
                 <Phone className="w-4 h-4" /> Call Now
               </a>
            </div>
          </div>

          {/* Map Side */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden shadow-2xl h-[500px] border-4 border-white"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.79322237303!2d72.83406411489953!3d19.053812987100416!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c8e036e76729%3A0xc4864c3f5ed90e94!2sLinking%20Rd%2C%20Bandra%20West%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1674477383621!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
