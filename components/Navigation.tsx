import React from 'react';
import { Section } from '../types';
import { Layers, Zap, Code, Trophy, Terminal, GitCompare, Box } from 'lucide-react';
import { motion } from 'framer-motion';

interface NavigationProps {
  activeSection: Section;
  onNavigate: (section: Section) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeSection, onNavigate }) => {
  const navItems = [
    { id: Section.HERO, label: 'Intro', icon: Layers },
    { id: Section.THEORY, label: 'Core', icon: Zap },
    { id: Section.COMPARISONS, label: 'Paradigmi', icon: GitCompare },
    { id: Section.DEEP_DIVE, label: 'Architettura', icon: Box },
    { id: Section.PRACTICE, label: 'Console', icon: Terminal },
    { id: Section.CHALLENGES, label: 'Sfide', icon: Trophy },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6 pointer-events-none">
      <motion.div 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="glass-panel rounded-full px-2 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.5)] pointer-events-auto flex items-center gap-1 overflow-x-auto max-w-[90vw] md:max-w-none no-scrollbar"
      >
        <div className="flex items-center space-x-2 px-4 text-brand-400 font-bold hidden md:flex border-r border-white/10 mr-2 h-6 flex-shrink-0">
            <Code className="w-5 h-5 text-accent-500" />
            <span className="tracking-wide text-white">API<span className="text-brand-400">MASTER</span></span>
        </div>
        
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`relative px-4 md:px-5 py-2 rounded-full text-xs md:text-sm font-medium transition-all duration-300 flex items-center gap-2 z-10 flex-shrink-0
                ${isActive ? 'text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-white'}`} />
              <span className="hidden sm:inline">{item.label}</span>
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-gradient-to-r from-brand-600 to-brand-500 rounded-full -z-10 shadow-[0_0_15px_rgba(124,58,237,0.5)]"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </motion.div>
    </nav>
  );
};