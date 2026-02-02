import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-900 border-t border-white/5 py-16 text-center relative overflow-hidden">
       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-500/50 to-transparent"></div>
       
       <div className="flex flex-col items-center gap-4">
          <p className="text-slate-500 text-sm font-mono">
            &copy; {new Date().getFullYear()} API Masterclass. <span className="text-brand-500">Built for Developers.</span>
          </p>
          
          <div className="flex items-center gap-2 mt-4 px-4 py-2 bg-white/5 rounded-full border border-white/5 backdrop-blur-sm hover:border-brand-500/30 transition-colors">
            <span className="text-xs text-slate-400 font-mono uppercase tracking-widest">Designed & Developed by</span>
            <span className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-accent-400">
              Biestro Edoardo
            </span>
          </div>
       </div>
    </footer>
  );
};