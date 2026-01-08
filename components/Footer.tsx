
import React from 'react';
import { Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-50 py-20 border-t border-stone-200">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          <div className="md:col-span-2">
            <a href="#" className="flex flex-col mb-8">
              <span className="text-3xl font-serif font-bold tracking-wider text-stone-900">IQBAL</span>
              <span className="text-xs uppercase tracking-[0.4em] font-medium text-stone-400">Interior</span>
            </a>
            <p className="text-stone-500 max-w-sm mb-8 leading-relaxed">
              Transforming your vision into reality through high-end modern designs and master craftsmanship. Your premier destination for luxury interiors in Mumbai.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter, Linkedin].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center text-stone-400 hover:bg-stone-900 hover:text-white hover:border-stone-900 transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-8 text-stone-900">Quick Links</h4>
            <ul className="space-y-4 text-stone-500 text-sm font-medium">
              <li><a href="#about" className="hover:text-amber-700 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-amber-700 transition-colors">Our Services</a></li>
              <li><a href="#projects" className="hover:text-amber-700 transition-colors">Portfolio</a></li>
              <li><a href="#contact" className="hover:text-amber-700 transition-colors">Get a Quote</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-8 text-stone-900">Service Areas</h4>
            <ul className="space-y-4 text-stone-500 text-sm font-medium">
              <li>Bandra & Juhu</li>
              <li>Andheri & Malad</li>
              <li>South Mumbai (SoBo)</li>
              <li>Navi Mumbai & Thane</li>
            </ul>
          </div>

        </div>

        <div className="pt-10 border-t border-stone-200 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-stone-400 text-xs">
            © {new Date().getFullYear()} Iqbal Interior. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-stone-400 text-xs">
            <a href="#" className="hover:text-stone-600">Privacy Policy</a>
            <a href="#" className="hover:text-stone-600">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
