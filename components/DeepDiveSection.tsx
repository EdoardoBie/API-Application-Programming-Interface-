import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Zap, Radio, ArrowRight, RefreshCw, Layers } from 'lucide-react';

export const DeepDiveSection: React.FC = () => {
  return (
    <div className="bg-dark-900 py-24 px-4 relative overflow-hidden">
      {/* Background Grids */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-20">
            <span className="text-brand-400 font-mono text-sm tracking-widest uppercase font-bold mb-2 block">Advanced Architecture</span>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Oltre la Request/Response</h2>
            <p className="text-slate-400 max-w-2xl text-lg">
                Le moderne architetture software non sono sempre lineari. Scopri i pattern asincroni, i webhooks e le architetture a eventi.
            </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(300px,auto)]">
            
            {/* Sync vs Async - Large Card */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="md:col-span-2 glass-panel rounded-3xl p-8 relative overflow-hidden group hover:border-brand-500/30 transition-colors"
            >
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-600/10 rounded-full blur-[80px] group-hover:bg-brand-600/20 transition-all"></div>
                
                <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-brand-500/20 rounded-xl">
                        <Clock className="w-8 h-8 text-brand-400" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">Sincrono vs Asincrono</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div className="bg-dark-800/50 p-6 rounded-xl border border-white/5">
                        <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-blue-500"></span> Sincrono (Blocking)
                        </h4>
                        <p className="text-slate-400 text-sm leading-relaxed mb-4">
                            Il client aspetta. È come una telefonata: devi restare in linea finché l'altro non risponde. Se il server è lento, l'app si blocca.
                        </p>
                        <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-500 w-full animate-[pulse_2s_infinite]"></div>
                        </div>
                    </div>

                    <div className="bg-dark-800/50 p-6 rounded-xl border border-white/5">
                        <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-purple-500"></span> Asincrono (Non-Blocking)
                        </h4>
                        <p className="text-slate-400 text-sm leading-relaxed mb-4">
                            Il client invia e prosegue. È come un'email o WhatsApp. Riceverai una notifica (Webhook) o controllerai dopo (Polling) quando il lavoro è finito.
                        </p>
                         <div className="flex gap-1">
                            <div className="h-1.5 w-1/3 bg-purple-500 rounded-full animate-[bounce_1s_infinite]"></div>
                            <div className="h-1.5 w-1/3 bg-purple-500 rounded-full animate-[bounce_1s_infinite_0.2s]"></div>
                            <div className="h-1.5 w-1/3 bg-purple-500 rounded-full animate-[bounce_1s_infinite_0.4s]"></div>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Webhooks - Tall Card */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="md:row-span-2 glass-panel rounded-3xl p-8 relative overflow-hidden group hover:border-accent-500/30 transition-colors"
            >
                 <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-accent-900/20 to-transparent"></div>
                 
                 <div className="p-3 bg-accent-500/20 rounded-xl w-fit mb-6">
                    <Radio className="w-8 h-8 text-accent-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Webhooks: "Non chiamarci, ti chiamiamo noi"</h3>
                <p className="text-slate-400 text-sm mb-8 leading-relaxed">
                    Invece di chiedere continuamente al server "Hai finito?" (Polling), fornisci un URL. Quando l'evento accade (es. Pagamento Ricevuto), il server invia un POST a quell'URL.
                </p>

                <div className="space-y-4">
                    <div className="flex items-center gap-3 p-4 bg-dark-800/80 rounded-lg border border-white/5">
                        <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-white">1</div>
                        <div className="text-sm text-slate-300">Client registra URL callback</div>
                    </div>
                    <div className="flex justify-center">
                        <ArrowRight className="text-slate-600 w-4 h-4 rotate-90" />
                    </div>
                     <div className="flex items-center gap-3 p-4 bg-dark-800/80 rounded-lg border border-white/5">
                        <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-white">2</div>
                        <div className="text-sm text-slate-300">Evento accade sul Server</div>
                    </div>
                    <div className="flex justify-center">
                        <ArrowRight className="text-accent-500 w-4 h-4 rotate-90 animate-bounce" />
                    </div>
                     <div className="flex items-center gap-3 p-4 bg-accent-900/30 rounded-lg border border-accent-500/30">
                        <div className="w-8 h-8 rounded-full bg-accent-600 flex items-center justify-center text-xs font-bold text-white">3</div>
                        <div className="text-sm text-white">Server fa POST al Client URL</div>
                    </div>
                </div>
            </motion.div>

            {/* Microservices - Small Card */}
            <motion.div 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: 0.2 }}
                 className="glass-panel rounded-3xl p-8 flex flex-col justify-center relative overflow-hidden group"
            >
                <Layers className="w-10 h-10 text-emerald-400 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Microservizi</h3>
                <p className="text-slate-400 text-sm">
                    Le API non servono solo per il frontend. Collegano centinaia di piccoli servizi interni che lavorano insieme.
                </p>
                <div className="absolute right-[-20px] bottom-[-20px] opacity-20 group-hover:opacity-40 transition-opacity">
                    <Layers className="w-32 h-32" />
                </div>
            </motion.div>

             {/* API Gateway - Small Card */}
             <motion.div 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: 0.3 }}
                 className="glass-panel rounded-3xl p-8 flex flex-col justify-center relative overflow-hidden group"
            >
                <RefreshCw className="w-10 h-10 text-orange-400 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">API Gateway</h3>
                <p className="text-slate-400 text-sm">
                    Il vigile urbano. Gestisce traffico, autenticazione, rate-limiting e routing prima che la richiesta tocchi il server.
                </p>
                 <div className="absolute right-[-20px] bottom-[-20px] opacity-20 group-hover:opacity-40 transition-opacity">
                    <RefreshCw className="w-32 h-32" />
                </div>
            </motion.div>

        </div>
      </div>
    </div>
  );
};
