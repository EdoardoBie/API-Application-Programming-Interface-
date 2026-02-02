import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Box, ShieldCheck, Zap, ArrowRightLeft } from 'lucide-react';

const apiTypes = [
  {
    id: 'rest',
    title: 'REST',
    subtitle: 'Representational State Transfer',
    icon: Globe,
    color: 'text-blue-400',
    bg: 'from-blue-900/40 to-blue-900/10',
    border: 'border-blue-500/30',
    desc: 'Lo standard de facto per il web moderno. Basato sulle risorse e sui verbi HTTP standard.',
    pros: ['Scalabile & Stateless', 'Facile da cacheare', 'Ampio supporto universale'],
    cons: ['Over-fetching / Under-fetching', 'Multipli round-trip per dati complessi'],
    useCase: 'Applicazioni Web pubbliche, Mobile App standard, Microservizi.'
  },
  {
    id: 'graphql',
    title: 'GraphQL',
    subtitle: 'Query Language for APIs',
    icon: Box,
    color: 'text-pink-400',
    bg: 'from-pink-900/40 to-pink-900/10',
    border: 'border-pink-500/30',
    desc: 'Un singolo endpoint intelligente. Il client chiede esattamente i dati che servono, niente di più.',
    pros: ['Nessun Over-fetching', 'Schema fortemente tipizzato', 'Singolo Endpoint'],
    cons: ['Complessità di caching', 'Query N+1 issue', 'Learning curve ripida'],
    useCase: 'App complesse con dati interconnessi (es. Social Network), Frontend pesanti.'
  },
  {
    id: 'soap',
    title: 'SOAP',
    subtitle: 'Simple Object Access Protocol',
    icon: ShieldCheck,
    color: 'text-amber-400',
    bg: 'from-amber-900/40 to-amber-900/10',
    border: 'border-amber-500/30',
    desc: 'Il protocollo storico enterprise. Basato su XML, rigoroso, con sicurezza integrata (WS-Security).',
    pros: ['Standard ACID (Transazioni)', 'Sicurezza formale elevata', 'Indipendente dal protocollo'],
    cons: ['Verbosità estrema (XML)', 'Lento e pesante', 'Difficile da debuggare'],
    useCase: 'Sistemi bancari, legacy enterprise, transazioni finanziarie critiche.'
  },
  {
    id: 'grpc',
    title: 'gRPC',
    subtitle: 'Google Remote Procedure Call',
    icon: Zap,
    color: 'text-emerald-400',
    bg: 'from-emerald-900/40 to-emerald-900/10',
    border: 'border-emerald-500/30',
    desc: 'Performance pura. Utilizza Protobuf (binario) invece di JSON e HTTP/2 per stream bidirezionali.',
    pros: ['Performance estreme', 'Streaming nativo', 'Codice generato automaticamente'],
    cons: ['Non leggibile da umano (Binario)', 'Supporto browser limitato', 'Accoppiamento stretto'],
    useCase: 'Microservizi interni ad alto traffico, IoT, Real-time streaming.'
  }
];

export const ComparisonSection: React.FC = () => {
  return (
    <section className="bg-dark-900 py-24 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 left-0 w-full h-full bg-grid-pattern opacity-5 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-20 text-center md:text-left">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 mb-4 bg-brand-500/10 px-4 py-2 rounded-full border border-brand-500/20 backdrop-blur-xl"
            >
              <ArrowRightLeft className="text-brand-400 w-4 h-4" />
              <span className="text-brand-400 font-mono text-[10px] tracking-[0.4em] uppercase font-black">API Paradigms</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter"
            >
                Scegliere l'Arma Giusta
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-slate-400 text-lg md:text-2xl max-w-3xl leading-relaxed font-light"
            >
                Esplora i diversi paradigmi architetturali. Scorri per analizzare vantaggi e svantaggi di ogni approccio.
            </motion.p>
        </div>

        <div className="flex flex-col gap-12">
          {apiTypes.map((api, index) => (
            <motion.div 
              key={api.id} 
              initial={{ opacity: 0, y: 100, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className={`rounded-[2.5rem] border ${api.border} bg-gradient-to-br ${api.bg} backdrop-blur-3xl p-8 md:p-12 relative overflow-hidden group shadow-2xl`}
            >
               {/* Ambient Light */}
               <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/5 rounded-full blur-[150px] group-hover:bg-white/10 transition-all duration-1000"></div>
                  
                  <div className="relative z-10 flex flex-col xl:flex-row gap-12 items-start">
                    {/* Left Column: Header & Desc */}
                    <div className="flex-1 w-full">
                        <div className="flex items-start gap-6 mb-8">
                            <div className={`p-5 rounded-2xl bg-dark-950/90 border border-white/10 shadow-3xl ${api.color}`}>
                                <api.icon className="w-10 h-10" />
                            </div>
                            <div>
                                <h3 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-2">{api.title}</h3>
                                <span className={`text-xs font-mono font-black uppercase tracking-[0.3em] ${api.color}`}>{api.subtitle}</span>
                            </div>
                        </div>
                        <p className="text-slate-300 text-xl leading-relaxed mb-8 border-l-4 border-brand-500/50 pl-6 italic font-light">
                            "{api.desc}"
                        </p>
                         <div className="mt-8 pt-8 border-t border-white/10">
                            <span className="text-[10px] text-slate-500 uppercase font-black tracking-[0.6em] block mb-3">SCENARIO OTTIMALE</span>
                            <p className="text-white font-black text-lg tracking-tight leading-tight">{api.useCase}</p>
                        </div>
                    </div>

                    {/* Right Column: Pros/Cons */}
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 w-full xl:w-auto">
                      <div className="bg-dark-950/40 rounded-3xl p-6 border border-white/5 hover:bg-dark-950/60 transition-colors">
                        <h4 className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.5em] mb-4 flex items-center gap-2">
                             <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]"></div>
                             Punti di Forza
                        </h4>
                        <ul className="space-y-3">
                          {api.pros.map((p, i) => (
                            <li key={i} className="text-slate-400 text-sm leading-snug flex items-start gap-2">
                                <span className="text-emerald-500/50 mt-1">•</span> {p}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-dark-950/40 rounded-3xl p-6 border border-white/5 hover:bg-dark-950/60 transition-colors">
                        <h4 className="text-[10px] font-black text-rose-400 uppercase tracking-[0.5em] mb-4 flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.8)]"></div>
                            Limitazioni
                        </h4>
                        <ul className="space-y-3">
                          {api.cons.map((c, i) => (
                            <li key={i} className="text-slate-400 text-sm leading-snug flex items-start gap-2">
                                <span className="text-rose-500/50 mt-1">•</span> {c}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                  
                   {/* Big watermark text */}
                   <div className="text-[8rem] md:text-[12rem] font-black text-white/[0.02] font-mono select-none absolute right-[-20px] bottom-[-40px] pointer-events-none z-0">
                        {api.title}
                   </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
