import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, CheckCircle, Circle, Lock, Star, ChevronRight } from 'lucide-react';
import { simulateApiCall } from '../services/geminiService';
import { Challenge, HttpMethod } from '../types';

const INITIAL_CHALLENGES: Challenge[] = [
  {
    id: 1,
    title: "Iniziazione",
    description: "Ottieni la lista di tutti gli utenti registrati nel sistema.",
    hint: "Usa il metodo GET sull'endpoint /users",
    expectedMethod: 'GET',
    expectedEndpoint: '/users',
    completed: false
  },
  {
    id: 2,
    title: "Il Creatore",
    description: "Inserisci un nuovo post nel database del blog aziendale.",
    hint: "Usa POST su /posts. Non dimenticare il corpo della richiesta!",
    expectedMethod: 'POST',
    expectedEndpoint: '/posts',
    completed: false
  },
  {
    id: 3,
    title: "Tabula Rasa",
    description: "Elimina permanentemente l'utente con ID 42.",
    hint: "DELETE su /users/42",
    expectedMethod: 'DELETE',
    expectedEndpoint: '/users/42',
    completed: false
  }
];

export const Challenges: React.FC = () => {
  const [challenges, setChallenges] = useState<Challenge[]>(INITIAL_CHALLENGES);
  const [activeId, setActiveId] = useState(1);
  const [method, setMethod] = useState<HttpMethod>('GET');
  const [endpoint, setEndpoint] = useState('');
  const [result, setResult] = useState<'idle' | 'success' | 'fail'>('idle');

  const activeChallenge = challenges.find(c => c.id === activeId);

  const handleAttempt = async () => {
    if (!activeChallenge) return;

    const cleanEndpoint = endpoint.trim().toLowerCase();
    const expected = activeChallenge.expectedEndpoint.toLowerCase();
    const isCorrect = method === activeChallenge.expectedMethod && cleanEndpoint.includes(expected);

    if (isCorrect) {
      setResult('success');
      setChallenges(prev => prev.map(c => c.id === activeId ? { ...c, completed: true } : c));
      await simulateApiCall(method, endpoint, '{}');
    } else {
      setResult('fail');
    }
  };

  const nextChallenge = () => {
      setResult('idle');
      setMethod('GET');
      setEndpoint('');
      if (activeId < challenges.length) setActiveId(activeId + 1);
  };

  return (
    <div className="min-h-screen bg-slate-950 py-32 px-4 relative overflow-hidden">
        {/* Background Radial */}
        <div className="absolute bottom-0 left-0 w-full h-[800px] bg-gradient-to-t from-brand-900/20 to-transparent pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4 flex items-center justify-center gap-3">
                <Trophy className="text-accent-500 w-10 h-10" />
                Challenge Mode
            </h2>
            <p className="text-slate-400">Dimostra le tue capacità. Sblocca nuovi livelli di competenza.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Sidebar List */}
            <div className="space-y-4">
                {challenges.map((c) => {
                    const isActive = activeId === c.id;
                    const isLocked = c.id !== 1 && !challenges[c.id - 2].completed;
                    
                    return (
                        <button
                            key={c.id}
                            disabled={isLocked}
                            onClick={() => {
                                if (!isLocked) {
                                    setActiveId(c.id);
                                    setResult('idle');
                                    setEndpoint('');
                                }
                            }}
                            className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between group
                                ${isActive 
                                    ? 'bg-brand-600/20 border-brand-500 text-white shadow-[0_0_20px_rgba(124,58,237,0.2)]' 
                                    : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10'}
                                ${isLocked ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}
                            `}
                        >
                            <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${isActive ? 'bg-brand-500 text-white' : 'bg-slate-800 text-slate-500'}`}>
                                    {c.id}
                                </div>
                                <div>
                                    <h4 className="font-bold text-sm">{c.title}</h4>
                                    <span className="text-xs opacity-60 font-mono">XP +{c.id * 100}</span>
                                </div>
                            </div>
                            {c.completed ? <CheckCircle className="w-5 h-5 text-emerald-400" /> : (
                               isLocked ? <Lock className="w-4 h-4" /> : <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Main Challenge Area */}
            <div className="md:col-span-2">
                {activeChallenge && (
                    <motion.div 
                        key={activeChallenge.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="glass-panel rounded-2xl p-8 relative overflow-hidden border border-white/10"
                    >
                        {/* Header Section */}
                        <div className="mb-8 border-b border-white/10 pb-6">
                            <div className="flex justify-between items-start mb-4">
                                <span className="inline-block bg-accent-500/20 text-accent-300 px-3 py-1 rounded-full text-xs font-bold border border-accent-500/30">
                                    LIVELLO {activeChallenge.id}
                                </span>
                                <div className="flex gap-1">
                                    {[...Array(3)].map((_, i) => (
                                        <Star key={i} className={`w-4 h-4 ${i < activeChallenge.id ? 'text-yellow-500 fill-yellow-500' : 'text-slate-700'}`} />
                                    ))}
                                </div>
                            </div>
                            <h3 className="text-3xl font-bold text-white mb-2">{activeChallenge.title}</h3>
                            <p className="text-slate-300 text-lg leading-relaxed">{activeChallenge.description}</p>
                        </div>
                        
                        {/* Hint */}
                        <div className="bg-brand-900/30 border border-brand-500/20 p-4 rounded-lg mb-8 flex items-start gap-3">
                            <div className="p-1 bg-brand-500/20 rounded">
                                <Star className="w-4 h-4 text-brand-400" />
                            </div>
                            <p className="text-brand-200 text-sm font-mono mt-0.5">HINT: {activeChallenge.hint}</p>
                        </div>

                        {result === 'success' ? (
                            <div className="text-center py-10 relative">
                                <div className="absolute inset-0 bg-emerald-500/5 blur-3xl rounded-full"></div>
                                <motion.div 
                                    initial={{ scale: 0 }} 
                                    animate={{ scale: 1 }}
                                    className="relative w-24 h-24 bg-gradient-to-tr from-emerald-500 to-green-400 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_50px_rgba(16,185,129,0.4)]"
                                >
                                    <CheckCircle className="w-12 h-12 text-white" />
                                </motion.div>
                                <h3 className="text-2xl font-bold text-white mb-2">Obiettivo Raggiunto!</h3>
                                <p className="text-slate-400 mb-8">Hai completato il modulo con successo.</p>
                                {activeId < challenges.length ? (
                                    <button 
                                        onClick={nextChallenge}
                                        className="px-8 py-3 bg-white text-slate-900 font-bold rounded-lg hover:bg-slate-200 transition-colors shadow-lg"
                                    >
                                        Prossimo Livello
                                    </button>
                                ) : (
                                    <div className="inline-block p-4 rounded-xl bg-gradient-to-r from-yellow-600/20 to-orange-600/20 border border-yellow-500/30">
                                        <span className="text-yellow-400 font-bold flex items-center gap-2">
                                            <Trophy className="w-5 h-5" /> CERTIFIED API MASTER
                                        </span>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="space-y-6">
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <div className="relative min-w-[120px]">
                                        <select 
                                            value={method}
                                            onChange={(e) => setMethod(e.target.value as HttpMethod)}
                                            className="w-full bg-slate-900 text-white p-4 rounded-xl border border-slate-700 focus:border-brand-500 outline-none appearance-none font-bold"
                                        >
                                            <option>GET</option>
                                            <option>POST</option>
                                            <option>PUT</option>
                                            <option>DELETE</option>
                                        </select>
                                    </div>
                                    <input 
                                        type="text" 
                                        value={endpoint}
                                        onChange={(e) => setEndpoint(e.target.value)}
                                        placeholder="/endpoint"
                                        className="flex-1 bg-slate-900 text-white p-4 rounded-xl border border-slate-700 focus:border-brand-500 outline-none font-mono shadow-inner"
                                    />
                                </div>
                                
                                {result === 'fail' && (
                                    <motion.div 
                                        initial={{ opacity: 0, y: -10 }} 
                                        animate={{ opacity: 1, y: 0 }}
                                        className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm flex items-center gap-2"
                                    >
                                        <span>⚠️</span> Endpoint o Metodo non corretto. Riprova.
                                    </motion.div>
                                )}

                                <button 
                                    onClick={handleAttempt}
                                    className="w-full py-4 bg-brand-600 hover:bg-brand-500 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-brand-500/25 active:scale-[0.99]"
                                >
                                    Esegui Comando
                                </button>
                            </div>
                        )}
                    </motion.div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};