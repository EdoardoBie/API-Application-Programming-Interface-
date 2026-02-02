import React, { useState } from 'react';
import { HttpMethod, ApiRequest } from '../types';
import { simulateApiCall } from '../services/geminiService';
import { Play, RotateCcw, Copy, Check, Terminal, Code2 } from 'lucide-react';
import { motion } from 'framer-motion';

export const InteractiveConsole: React.FC = () => {
  const [method, setMethod] = useState<HttpMethod>('GET');
  const [endpoint, setEndpoint] = useState('/users');
  const [body, setBody] = useState('');
  const [response, setResponse] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSend = async () => {
    setLoading(true);
    setResponse(null);
    setStatus(null);
    
    const start = Date.now();
    const result = await simulateApiCall(method, endpoint, body);
    const duration = Date.now() - start;

    setResponse({ ...result.data, _meta: { duration: `${duration}ms` } });
    setStatus(result.status);
    setLoading(false);
  };

  const handlePreset = (m: HttpMethod, e: string, b: string = '') => {
    setMethod(m);
    setEndpoint(e);
    setBody(b);
    setResponse(null);
    setStatus(null);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(JSON.stringify(response, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getStatusColor = (s: number) => {
    if (s >= 200 && s < 300) return 'text-emerald-400';
    if (s >= 400 && s < 500) return 'text-amber-400';
    if (s >= 500) return 'text-rose-400';
    return 'text-slate-400';
  };

  return (
    <div className="min-h-screen bg-dark-900 py-24 px-4 relative">
       {/* Background accent */}
       <div className="absolute top-1/2 left-0 w-full h-[500px] bg-brand-900/10 -skew-y-6 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Console Interattiva</h2>
            <p className="text-slate-400">Ambiente di simulazione realistico potenziato da AI.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
            {/* Left Panel: Request Controls */}
            <div className="lg:col-span-5 space-y-6">
                
                {/* Presets */}
                <div className="flex gap-2 flex-wrap mb-4 justify-center lg:justify-start">
                    <button onClick={() => handlePreset('GET', '/users')} className="text-xs font-mono px-3 py-1.5 bg-blue-500/10 text-blue-400 rounded-md hover:bg-blue-500/20 border border-blue-500/20 transition-all">GET /users</button>
                    <button onClick={() => handlePreset('POST', '/products', '{\n  "name": "Quantum Core",\n  "price": 2999.99\n}')} className="text-xs font-mono px-3 py-1.5 bg-emerald-500/10 text-emerald-400 rounded-md hover:bg-emerald-500/20 border border-emerald-500/20 transition-all">POST /products</button>
                    <button onClick={() => handlePreset('DELETE', '/system/logs')} className="text-xs font-mono px-3 py-1.5 bg-rose-500/10 text-rose-400 rounded-md hover:bg-rose-500/20 border border-rose-500/20 transition-all">DELETE /logs</button>
                </div>

                <div className="glass-panel rounded-xl p-6 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-500 to-accent-500"></div>
                    
                    {/* URL Bar */}
                    <div className="flex flex-col gap-4 mb-6">
                        <div className="relative z-10">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Endpoint Request</label>
                            <div className="flex rounded-lg overflow-hidden shadow-lg border border-slate-700 bg-dark-800">
                                <div className="relative min-w-[100px] border-r border-slate-700">
                                    <select 
                                        value={method} 
                                        onChange={(e) => setMethod(e.target.value as HttpMethod)}
                                        className="w-full h-full bg-dark-800 text-white font-mono font-bold px-4 py-3 appearance-none focus:outline-none cursor-pointer hover:bg-slate-800 transition-colors text-center"
                                    >
                                        <option value="GET">GET</option>
                                        <option value="POST">POST</option>
                                        <option value="PUT">PUT</option>
                                        <option value="DELETE">DELETE</option>
                                        <option value="PATCH">PATCH</option>
                                    </select>
                                </div>
                                <input 
                                    type="text" 
                                    value={endpoint}
                                    onChange={(e) => setEndpoint(e.target.value)}
                                    className="flex-1 bg-transparent text-white font-mono px-4 py-3 focus:outline-none placeholder-slate-600"
                                    placeholder="/api/resource"
                                />
                            </div>
                        </div>

                        {/* Body Editor */}
                        <motion.div 
                            initial={false}
                            animate={{ height: (method === 'POST' || method === 'PUT' || method === 'PATCH') ? 'auto' : 0, opacity: (method === 'POST' || method === 'PUT' || method === 'PATCH') ? 1 : 0 }}
                            className="overflow-hidden"
                        >
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block flex items-center gap-2">
                                <Code2 className="w-3 h-3" /> Payload JSON
                            </label>
                            <textarea 
                                value={body}
                                onChange={(e) => setBody(e.target.value)}
                                className="w-full h-48 bg-dark-900 text-slate-300 font-mono text-sm p-4 rounded-lg border border-slate-700 focus:border-brand-500 focus:outline-none resize-none shadow-inner"
                                placeholder="{ 'key': 'value' }"
                            />
                        </motion.div>
                    </div>

                    <button 
                        onClick={handleSend}
                        disabled={loading}
                        className="w-full py-4 bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] disabled:opacity-70 disabled:cursor-not-allowed group"
                    >
                        {loading ? (
                            <RotateCcw className="w-5 h-5 animate-spin" />
                        ) : (
                            <Play className="w-5 h-5 fill-current" />
                        )}
                        {loading ? 'Elaborazione in corso...' : 'Invia Request'}
                    </button>
                </div>
            </div>

            {/* Right Panel: Response Terminal */}
            <div className="lg:col-span-7 h-full min-h-[500px] flex flex-col">
                <div className="bg-[#1e1e1e] rounded-t-xl p-3 flex items-center justify-between border-b border-white/5">
                    <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                    </div>
                    <span className="text-xs text-slate-500 font-mono">bash -- api-response</span>
                </div>
                
                <div className="flex-1 bg-[#0d1117] rounded-b-xl border border-white/5 p-6 relative overflow-hidden font-mono shadow-2xl">
                    <div className="absolute top-4 right-4 z-10 flex items-center gap-4">
                        {status && (
                             <div className={`px-3 py-1 rounded-full text-xs font-bold border ${
                                status >= 200 && status < 300 ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' :
                                status >= 400 ? 'bg-rose-500/10 border-rose-500/30 text-rose-400' : 'text-slate-400'
                             }`}>
                                STATUS: {status}
                            </div>
                        )}
                        {response && (
                            <button 
                                onClick={copyToClipboard}
                                className="p-2 hover:bg-white/10 rounded-md transition-colors text-slate-400 hover:text-white"
                                title="Copy JSON"
                            >
                                {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                            </button>
                        )}
                    </div>

                    {response ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="h-full overflow-auto custom-scrollbar"
                        >
                             <pre className="text-sm text-blue-300 leading-relaxed whitespace-pre-wrap">
                                <span className="text-purple-400">Request Duration:</span> <span className="text-amber-300">{response._meta?.duration || '0ms'}</span>{'\n\n'}
                                <code dangerouslySetInnerHTML={{
                                    __html: JSON.stringify(response, null, 2)
                                        .replace(/"([^"]+)":/g, '<span class="text-brand-300">"$1"</span>:')
                                        .replace(/: "([^"]+)"/g, ': <span class="text-emerald-300">"$1"</span>')
                                        .replace(/: ([0-9]+)/g, ': <span class="text-orange-300">$1</span>')
                                        .replace(/: (true|false)/g, ': <span class="text-rose-300">$1</span>')
                                }}></code>
                            </pre>
                        </motion.div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-slate-600 opacity-50">
                            <Terminal className="w-20 h-20 mb-4 stroke-1" />
                            <p className="text-sm tracking-widest uppercase">Sistema in attesa di input...</p>
                        </div>
                    )}
                    
                    {loading && (
                        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center z-20">
                            <div className="w-16 h-16 border-4 border-brand-500/30 border-t-brand-500 rounded-full animate-spin mb-4"></div>
                            <span className="text-brand-400 font-mono text-sm animate-pulse">Connecting to AI Neural Network...</span>
                        </div>
                    )}
                </div>
            </div>

        </div>
      </div>
    </div>
  );
};