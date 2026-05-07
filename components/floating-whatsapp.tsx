'use client';

import { MessageCircle } from 'lucide-react';
import { useState } from 'react';

export function FloatingWhatsApp() {
  const [isHovered, setIsHovered] = useState(false);
  const whatsappNumber = '91 8329585278';
  const whatsappMessage = 'Hi! I would like to book an appointment at Marvel Salon.';

  return (
    <>
      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="fixed bottom-8 right-8 z-40 flex items-center justify-center"
        aria-label="Chat with us on WhatsApp"
      >
        {/* Animated Background Pulse */}
        <div
          className={`absolute inset-0 w-16 h-16 rounded-full bg-green-500/20 ${
            isHovered ? 'animate-pulse scale-125' : ''
          } transition-all duration-300`}
        ></div>

        {/* Main Button */}
        <div
          className={`relative w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-green-500 shadow-lg hover:shadow-2xl flex items-center justify-center transform transition-all duration-300 ${
            isHovered ? 'scale-110' : 'scale-100'
          } hover:from-green-500 hover:to-green-600`}
        >
          <MessageCircle className="w-8 h-8 text-white" />
        </div>
      </a>

      {/* Optional: Tooltip on Hover */}
      {isHovered && (
        <div className="fixed bottom-28 right-8 z-40 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap shadow-lg animate-in fade-in slide-in-from-bottom-2 duration-200">
          Chat on WhatsApp
          <div className="absolute bottom-0 right-6 translate-y-full w-2 h-2 bg-slate-900 rotate-45"></div>
        </div>
      )}
    </>
  );
}
