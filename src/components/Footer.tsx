import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-emerald-900/10 bg-white/70 backdrop-blur-md py-8 px-4 sm:px-6 lg:px-8 mt-12 text-stone-500 text-xs font-mono">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Brand info */}
        <div className="flex items-center gap-2">
          <span className="text-base">🌴</span>
          <span className="font-display font-bold text-emerald-950 text-sm tracking-tight">
            HACKER HOUSE GOA 2026
          </span>
          <span className="text-stone-300">|</span>
          <span className="text-emerald-800 font-bold">TASK 1 : PHOTO FRAME GENERATOR</span>
        </div>

        {/* Mandatory hashtag & coordinates */}
        <div className="flex items-center gap-4 text-center sm:text-right flex-wrap justify-center font-medium">
          <span className="px-2.5 py-1 rounded-full bg-emerald-100/90 border border-emerald-300 text-emerald-950 font-bold shadow-2xs">
            #FramedInGoa
          </span>
          <span className="text-stone-600">15.2993° N, 74.1240° E</span>
          <span className="text-stone-600">Goa, India</span>
        </div>
      </div>
    </footer>
  );
};
