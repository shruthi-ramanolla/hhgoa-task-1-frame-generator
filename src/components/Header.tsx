import React from 'react';
import { Sparkles, MapPin, Calendar, Terminal } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="w-full border-b border-emerald-900/10 bg-[#FAF8F5]/90 backdrop-blur-xl sticky top-0 z-40 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Logo and Brand */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white border border-emerald-200/80 shadow-md shadow-emerald-950/5">
            <span className="text-xl sm:text-2xl select-none">🌴</span>
            <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-[#FAF8F5] flex items-center justify-center">
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-extrabold text-base sm:text-lg tracking-tight text-emerald-950">
                HACKER HOUSE GOA
              </span>
              <span className="px-2 py-0.5 text-xs font-mono font-bold bg-emerald-100/70 text-emerald-800 border border-emerald-300/80 rounded-md">
                2026
              </span>
            </div>
            <p className="text-xs font-mono text-emerald-800/80 flex items-center gap-1.5 hidden sm:flex">
              <Terminal className="w-3 h-3 text-emerald-600" />
              <span>OFFICIAL TASK 1: PHOTO FRAME GENERATOR</span>
            </p>
          </div>
        </div>

        {/* Event info pill & Official hashtag */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden md:flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-white/90 border border-emerald-900/10 text-xs font-mono text-emerald-900 shadow-xs">
            <span className="flex items-center gap-1 text-emerald-700 font-semibold">
              <MapPin className="w-3.5 h-3.5 text-emerald-600" />
              Goa, India
            </span>
            <span className="text-emerald-300">|</span>
            <span className="flex items-center gap-1 text-emerald-800">
              <Calendar className="w-3.5 h-3.5 text-emerald-600" />
              2026
            </span>
          </div>

          <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200/90 text-orange-900 font-mono font-bold text-xs sm:text-sm tracking-wide shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-orange-600" />
            <span>#FramedInGoa</span>
          </div>
        </div>
      </div>
    </header>
  );
};

