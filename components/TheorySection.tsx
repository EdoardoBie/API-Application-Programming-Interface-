import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, MessageSquare, Database, CheckCircle, RefreshCw, Smartphone, Server } from 'lucide-react';

export const TheorySection: React.FC = () => {
  const [requestState, setRequestState] = useState<'idle' | 'sending' | 'processing' | 'returning' | 'completed'>('idle');
  const [activeTab, setActiveTab] = useState<'cycle' | 'methods' | 'codes'>('cycle');

  const handleSimulate = () => {
    if (requestState !== 'idle' && requestState !== 'completed') return;
    setRequestState('sending');
    setTimeout(() => setRequestState('processing'), 1000);
    setTimeout(() => setRequestState('returning'), 2500);
    setTimeout(() => setRequestState('completed'), 3500);
    setTimeout(() => setRequestState('idle'), 5000);
  };

  return (
    <div className="min-h-screen bg-dark-900 py-32 px-4 relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-900/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-16 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block mb-3"
          >
             <span className="text-accent-500 font-mono text-sm tracking-widest uppercase font-bold">Concept Core</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            I Fondamentali REST
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 max-w-2xl mx-auto text-lg"
          >
            Le API sono il tessuto connettivo del software moderno. 
            Comprendi il flusso di dati attraverso visualizzazioni interattive.
          </motion.p>
        </div>

        {/* Floating Tabs */}
        <div className="flex justify-center mb-12">
            <div className="glass-panel p-1.5 rounded-xl flex space-x-2 overflow-x-auto">
                {[
                    { id: 'cycle', label: 'Ciclo Request/Response' },
                    { id: 'methods', label: 'Metodi HTTP' },
                    { id: 'codes', label: 'Status Codes' }
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all relative ${
                            activeTab === tab.id 
                            ? 'text-white' 
                            : 'text-slate-400 hover:text-white hover:bg-white/5'
                        }`}
                    >
                        {activeTab === tab.id && (
                            <motion.div 
                                layoutId="theoryTab"
                                className="absolute inset-0 bg-brand-600 rounded-lg shadow-lg"
                                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                            />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                    </button>
                ))}
            </div>
        </div>

        <div className="glass-panel rounded-3xl p-8 md:p-12 min-h-[600px] border border-white/5 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-900/20 via-transparent to-transparent pointer-events-none"></div>

            {activeTab === 'cycle' && (
                <div className="flex flex-col items-center h-full justify-between">
                    <h3 className="text-2xl font-bold text-white mb-12 text-center">Simulazione Data Flow</h3>
                    
                    <div className="w-full max-w-5xl flex flex-col md:flex-row items-center justify-between gap-12 relative py-12">
                        {/* Client Node */}
                        <div className="relative z-10 group">
                            <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full group-hover:bg-blue-500/30 transition-all duration-500"></div>
                            <div className="w-32 h-32 bg-dark-800 border border-blue-500/30 rounded-2xl flex flex-col items-center justify-center gap-2 relative shadow-2xl">
                                <Smartphone className="w-10 h-10 text-blue-400" />
                                <span className="font-mono text-blue-200 font-bold text-sm">CLIENT</span>
                            </div>
                        </div>

                        {/* Connection Pipeline */}
                        <div className="hidden md:block flex-1 h-[2px] bg-slate-800 relative mx-4">
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-700 to-transparent"></div>
                            
                            <AnimatePresence>
                                {requestState === 'sending' && (
                                    <motion.div 
                                        initial={{ left: '0%', opacity: 0, scale: 0 }}
                                        animate={{ left: '100%', opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0 }}
                                        transition={{ duration: 1, ease: "easeInOut" }}
                                        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-20"
                                    >
                                        <div className="w-24 h-8 bg-brand-500 rounded-full blur-md opacity-50 absolute inset-0"></div>
                                        <div className="relative px-3 py-1 bg-brand-600 text-white text-xs font-mono rounded-full border border-brand-400 shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                                            GET /data
                                        </div>
                                    </motion.div>
                                )}
                                {requestState === 'returning' && (
                                    <motion.div 
                                        initial={{ left: '100%', opacity: 0, scale: 0 }}
                                        animate={{ left: '0%', opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0 }}
                                        transition={{ duration: 1, ease: "easeInOut" }}
                                        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-20"
                                    >
                                        <div className="w-24 h-8 bg-emerald-500 rounded-full blur-md opacity-50 absolute inset-0"></div>
                                        <div className="relative px-3 py-1 bg-emerald-600 text-white text-xs font-mono rounded-full border border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.5)]">
                                            JSON Payload
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Server Node */}
                        <div className="relative z-10 group">
                            <div className={`absolute inset-0 bg-accent-500/20 blur-xl rounded-full transition-all duration-300 ${requestState === 'processing' ? 'scale-125 opacity-100' : 'scale-100 opacity-50'}`}></div>
                            <div className={`w-32 h-32 bg-dark-800 border rounded-2xl flex flex-col items-center justify-center gap-2 relative shadow-2xl transition-all duration-300 ${requestState === 'processing' ? 'border-accent-500 shadow-[0_0_30px_rgba(217,70,239,0.3)]' : 'border-accent-500/30'}`}>
                                {requestState === 'processing' ? (
                                    <RefreshCw className="w-10 h-10 text-accent-400 animate-spin" />
                                ) : (
                                    <Server className="w-10 h-10 text-accent-400" />
                                )}
                                <span className="font-mono text-accent-200 font-bold text-sm">SERVER</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 h-16 flex items-center justify-center">
                        <AnimatePresence mode='wait'>
                            {requestState === 'idle' && <StatusText key="idle" text="Sistema pronto. Inizia la richiesta." color="text-slate-400" />}
                            {requestState === 'sending' && <StatusText key="sending" text="Invio richiesta al server..." color="text-brand-400" />}
                            {requestState === 'processing' && <StatusText key="processing" text="Il server sta elaborando la logica..." color="text-accent-400" />}
                            {requestState === 'returning' && <StatusText key="returning" text="Risposta generata. Invio al client..." color="text-emerald-400" />}
                            {requestState === 'completed' && (
                                <motion.div 
                                    initial={{ scale: 0.9, opacity: 0 }} 
                                    animate={{ scale: 1, opacity: 1 }}
                                    className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full"
                                >
                                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                                    <span className="text-emerald-200 font-bold">200 OK - Transazione Completata</span>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <button 
                        onClick={handleSimulate}
                        disabled={requestState !== 'idle' && requestState !== 'completed'}
                        className="mt-8 px-10 py-4 bg-gradient-to-r from-brand-600 to-accent-600 hover:from-brand-500 hover:to-accent-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold transition-all shadow-lg hover:shadow-brand-500/25 flex items-center gap-2"
                    >
                        {requestState === 'completed' ? 'Nuova Richiesta' : 'Esegui Request'}
                        {requestState === 'idle' && <ArrowRight className="w-4 h-4" />}
                    </button>
                </div>
            )}

            {activeTab === 'methods' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in zoom-in duration-300">
                    <MethodCard method="GET" color="text-blue-400 border-blue-500/20 bg-blue-500/5" desc="Richiede una rappresentazione della risorsa specificata. Le richieste GET devono solo recuperare dati." example="GET /api/v1/users" />
                    <MethodCard method="POST" color="text-emerald-400 border-emerald-500/20 bg-emerald-500/5" desc="Invia dati al server per creare una nuova risorsa. Il corpo della richiesta contiene i dati." example="POST /api/v1/users { ... }" />
                    <MethodCard method="PUT" color="text-orange-400 border-orange-500/20 bg-orange-500/5" desc="Aggiorna o sostituisce completamente una risorsa esistente con i dati forniti." example="PUT /api/v1/users/1" />
                    <MethodCard method="DELETE" color="text-red-400 border-red-500/20 bg-red-500/5" desc="Rimuove la risorsa specificata dal server in modo permanente." example="DELETE /api/v1/users/1" />
                </div>
            )}

            {activeTab === 'codes' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in zoom-in duration-300">
                    <StatusCard code={200} title="OK" desc="La richiesta ha avuto successo." type="success" />
                    <StatusCard code={201} title="Created" desc="La richiesta è stata soddisfatta ed è stata creata una risorsa." type="success" />
                    <StatusCard code={400} title="Bad Request" desc="Il server non può elaborare la richiesta a causa di un errore del client." type="error" />
                    <StatusCard code={401} title="Unauthorized" desc="Richiesta autenticazione. Il client deve autenticarsi." type="warning" />
                    <StatusCard code={404} title="Not Found" desc="Il server non riesce a trovare la risorsa richiesta." type="error" />
                    <StatusCard code={500} title="Server Error" desc="Il server ha incontrato una condizione imprevista." type="error" />
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

const StatusText: React.FC<{text: string, color: string}> = ({text, color}) => (
    <motion.p 
        initial={{ opacity: 0, y: 10 }} 
        animate={{ opacity: 1, y: 0 }} 
        exit={{ opacity: 0, y: -10 }} 
        className={`${color} font-mono text-lg font-medium`}
    >
        {text}
    </motion.p>
);

const MethodCard = ({ method, color, desc, example }: any) => (
    <div className={`p-6 rounded-xl border transition-all hover:scale-[1.02] ${color} relative overflow-hidden group`}>
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -mr-16 -mt-16 group-hover:bg-white/10 transition-all"></div>
        <div className="flex items-center justify-between mb-4 relative z-10">
            <span className={`px-3 py-1 rounded bg-dark-900/50 backdrop-blur font-bold font-mono text-sm border border-white/5 shadow-inner`}>{method}</span>
        </div>
        <p className="text-slate-300 mb-6 text-sm leading-relaxed">{desc}</p>
        <div className="bg-dark-900/80 p-3 rounded-lg font-mono text-xs text-slate-400 border border-white/5 shadow-inner flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-slate-600"></span>
            {example}
        </div>
    </div>
);

const StatusCard = ({ code, title, desc, type }: any) => {
    const styles = {
        success: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5',
        warning: 'text-amber-400 border-amber-500/20 bg-amber-500/5',
        error: 'text-rose-400 border-rose-500/20 bg-rose-500/5'
    }[type as string];

    return (
        <div className={`border p-6 rounded-xl ${styles} hover:bg-opacity-10 transition-colors`}>
            <div className="flex items-baseline gap-3 mb-2">
                <h4 className="text-3xl font-bold font-mono opacity-90">{code}</h4>
                <h5 className="font-bold uppercase tracking-wider text-xs opacity-70">{title}</h5>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">{desc}</p>
        </div>
    );
};