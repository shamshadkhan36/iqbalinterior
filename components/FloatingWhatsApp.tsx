
import React from 'react';
import { MessageSquare } from 'lucide-react';

const FloatingWhatsApp: React.FC = () => {
  const WHATSAPP_NUMBER = "919000000000";

  return (
    <a 
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi!%20I'd%20like%20to%20know%20more%20about%20your%20interior%20services.`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-[90] flex items-center justify-center w-16 h-16 bg-green-600 text-white rounded-full shadow-2xl transition-transform hover:scale-110 active:scale-95 animate-pulse-soft"
      aria-label="Chat on WhatsApp"
    >
      <MessageSquare className="w-8 h-8" />
    </a>
  );
};

export default FloatingWhatsApp;
