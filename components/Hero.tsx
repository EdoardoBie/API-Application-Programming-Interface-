import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Globe, Server, Database, Activity } from 'lucide-react';
import { Section } from '../types';

interface HeroProps {
  onStart: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStart }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  const yText = useTransform(scrollY, [0, 500], [0, 200]);
  const yVisual = useTransform(scrollY, [0, 500], [0, -100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <div ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      
      {/* Decorative Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-600/20 rounded-full blur-[128px] mix-blend-screen pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-600/20 rounded-full blur-[128px] mix-blend-screen pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Column: Text */}
        <motion.div style={{ y: yText, opacity }} className="text-center lg:text-left">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm rounded-full pl-2 pr-4 py-1 mb-8 border border-white/10 hover:border-brand-500/50 transition-colors cursor-default">
                    <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-500"></span>
                    </span>
                    <span className="text-xs font-mono font-medium text-brand-200 tracking-wider uppercase">Masterclass v2.0</span>
                </div>
                
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-white leading-tight">
                L'Architettura del <br />
                <span className="text-gradient">
                    Mondo Digitale
                </span>
                </h1>
                
                <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl leading-relaxed font-light">
                Non limitarti a usare il web. <span className="text-white font-medium">Costruiscilo.</span><br />
                Una piattaforma immersiva per padroneggiare le API REST attraverso simulazioni avanzate e feedback in tempo reale.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-4 lg:justify-start justify-center">
                    <button
                        onClick={onStart}
                        className="group relative px-8 py-4 bg-brand-600 text-white font-bold rounded-xl overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(124,58,237,0.3)]"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:animate-shine z-10"></div>
                        <span className="relative z-20 flex items-center gap-3">
                            Inizia Esperienza
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </span>
                    </button>
                    
                    <button className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-medium rounded-xl border border-white/10 transition-all backdrop-blur-md">
                        Documentazione
                    </button>
                </div>
            </motion.div>
        </motion.div>

        {/* Right Column: Visual */}
        <motion.div style={{ y: yVisual }} className="hidden lg:flex justify-center relative perspective-1000">
             {/* Abstract Connection Visual */}
             <div className="relative w-[500px] h-[500px]">
                {/* Central Core */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-brand-900/50 backdrop-blur-md rounded-2xl border border-brand-500/30 flex items-center justify-center z-20 shadow-[0_0_50px_rgba(124,58,237,0.2)] animate-float">
                    <Server className="w-16 h-16 text-brand-400" />
                </div>

                {/* Orbiting Elements */}
                <OrbitingNode delay={0} duration={8} radius={140} angle={0} icon={Globe} color="text-emerald-400" bg="bg-emerald-900/40" border="border-emerald-500/30" />
                <OrbitingNode delay={2} duration={10} radius={180} angle={120} icon={Database} color="text-accent-400" bg="bg-accent-900/40" border="border-accent-500/30" />
                <OrbitingNode delay={1} duration={12} radius={160} angle={240} icon={Activity} color="text-blue-400" bg="bg-blue-900/40" border="border-blue-500/30" />
                
                {/* Connection Lines (Static for simplicity, could be SVG animated) */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30 animate-pulse-slow">
                    <circle cx="50%" cy="50%" r="140" fill="none" stroke="currentColor" strokeWidth="1" className="text-brand-500" strokeDasharray="4 4" />
                    <circle cx="50%" cy="50%" r="180" fill="none" stroke="currentColor" strokeWidth="1" className="text-brand-700" strokeDasharray="8 8" />
                </svg>
             </div>
        </motion.div>
      </div>
    </div>
  );
};

const OrbitingNode = ({ delay, duration, radius, angle, icon: Icon, color, bg, border }: any) => {
    return (
        <motion.div
            className={`absolute top-1/2 left-1/2 w-16 h-16 ${bg} ${border} border backdrop-blur-md rounded-xl flex items-center justify-center shadow-lg z-10`}
            animate={{
                x: [
                    Math.cos(angle * Math.PI / 180) * radius,
                    Math.cos((angle + 360) * Math.PI / 180) * radius
                ],
                y: [
                    Math.sin(angle * Math.PI / 180) * radius,
                    Math.sin((angle + 360) * Math.PI / 180) * radius
                ]
            }}
            transition={{
                duration: duration,
                repeat: Infinity,
                ease: "linear",
                delay: delay
            }}
        >
            <Icon className={`w-8 h-8 ${color}`} />
        </motion.div>
    );
}