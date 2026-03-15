import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Zap, Activity, Cpu, ShieldCheck, Download, 
  ArrowLeft, ExternalLink, ThumbsUp, ThumbsDown, Minus, 
  Globe, TrendingUp, Fingerprint, Smartphone, Database, Battery, Settings
} from 'lucide-react';
import axios from 'axios';
import { Bar, Doughnut } from 'react-chartjs-2';
import 'chart.js/auto';

export default function App() {
  const [url, setUrl] = useState('');
  const [status, setStatus] = useState('idle'); 
  const [data, setData] = useState(null);

  const triggerAnalysis = async (e) => {
    e.preventDefault();
    if (!url) return;
    setStatus('running');
    
    try {
      setTimeout(() => setStatus('searching'), 1500);
      const res = await axios.post('http://localhost:5000/api/analyze', { productUrl: url });
      
      setTimeout(() => {
        setData(res.data);
        setStatus('complete');
      }, 4000);
    } catch (err) {
      alert("Neural Bridge Offline.");
      setStatus('idle');
    }
  };

  const handleDownload = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#020205] text-white font-sans selection:bg-cyan-500/30 overflow-x-hidden">
      
      {/* KINETIC BACKGROUND CORE */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,#161b33_0%,#020205_80%)]" />
        <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] contrast-150" />
      </div>

      <AnimatePresence mode="wait">
        
        {/* STAGE 01: FRONT SLIDE */}
        {status === 'idle' && (
          <motion.section key="idle" exit={{ opacity: 0, y: -20 }} className="relative z-10 h-screen flex flex-col items-center justify-center p-6">
            <motion.h1 animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity }} className="text-[12vw] font-black italic tracking-tighter leading-none mb-12 select-none opacity-80">
              SENTIMENT AI
            </motion.h1>
            <form onSubmit={triggerAnalysis} className="w-full max-w-4xl group">
              <div className="relative flex items-center bg-white/[0.03] backdrop-blur-3xl border border-white/10 rounded-3xl p-3 transition-all group-hover:border-cyan-500/50 shadow-2xl">
                <Fingerprint className="ml-6 text-slate-600" size={28} />
                <input 
                  type="text" value={url} onChange={(e) => setUrl(e.target.value)}
                  placeholder="INPUT_NEURAL_TARGET_URL..."
                  className="w-full bg-transparent p-8 outline-none text-xl font-light"
                />
                <button className="bg-white text-black font-black px-12 py-6 rounded-2xl hover:bg-cyan-400 transition-all flex items-center gap-3">
                  SCAN <Zap size={20} fill="black"/>
                </button>
              </div>
            </form>
          </motion.section>
        )}

        {/* STAGE 02: SEARCHING */}
        {(status === 'running' || status === 'searching') && (
          <motion.div key="loader" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center">
             <motion.div animate={{ rotate: 360, scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }} className="w-24 h-24 border-t-2 border-cyan-500 rounded-full shadow-[0_0_40px_rgba(6,182,212,0.4)] mb-10" />
             <h2 className="text-xl font-black tracking-[0.8em] text-cyan-500 animate-pulse uppercase">Searching Nodes</h2>
          </motion.div>
        )}

        {/* STAGE 03: REPORT DASHBOARD */}
        {status === 'complete' && data && (
          <motion.div key="complete" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative z-10 max-w-[1500px] mx-auto p-8 py-20 printable-area">
            
            <div className="flex justify-between items-center mb-12 no-print">
              <button onClick={() => setStatus('idle')} className="flex items-center gap-2 text-slate-500 hover:text-white transition-all font-mono text-[10px]">
                <ArrowLeft size={14} /> NEW_SCAN
              </button>
              <button onClick={handleDownload} className="bg-cyan-500 text-black px-8 py-4 rounded-full font-black text-xs flex items-center gap-2 hover:shadow-[0_0_20px_rgba(6,182,212,0.5)] transition-all active:scale-95">
                <Download size={16}/> DOWNLOAD PDF REPORT
              </button>
            </div>

            <div className="grid grid-cols-12 gap-8">
              
              {/* LEFT COLUMN: Verdict + Identity */}
              <div className="col-span-12 lg:col-span-8 flex flex-col gap-8">
                <div className={`p-16 rounded-[4rem] border border-white/5 relative overflow-hidden group transition-all duration-500 flex flex-col justify-between h-full shadow-2xl ${
                  data.decision.includes("YES") ? "bg-cyan-600" : data.decision.includes("CONSIDER") ? "bg-amber-600" : "bg-rose-700"
                }`}>
                  <ShieldCheck className="absolute top-10 right-10 opacity-10 rotate-12 transition-opacity group-hover:opacity-20" size={240} />
                  
                  <div className="relative z-10 text-left">
                    <div className="flex items-center gap-3 mb-6">
                      <Activity size={18} className="animate-pulse" />
                      <span className="text-[10px] font-black tracking-[0.5em] uppercase opacity-80">Intelligence_Verdict</span>
                    </div>

                    {/* TARGET IDENTITY: Fixed to Left Side */}
                    <div className="mb-10">
                      <h4 className="text-white/60 font-mono text-xs uppercase tracking-[0.3em] mb-3 flex items-center gap-2">
                        <Fingerprint size={14} /> Target_Identity_Locked
                      </h4>
                      <h2 className="text-4xl lg:text-6xl font-black italic tracking-tighter leading-[0.9] uppercase max-w-2xl">
                        {data.productName} 
                        <span className="text-white/40 block text-2xl mt-3 font-light not-italic tracking-normal lowercase">
                          Neural_Link_v2.026.x
                        </span>
                      </h2>
                    </div>
                    
                    <div className="h-[1px] w-full bg-white/10 mb-10" />

                    <h3 className="text-[7vw] font-black italic leading-[0.85] uppercase mb-8 tracking-tighter drop-shadow-2xl">
                      {data.decision}
                    </h3>
                    
                    <p className="text-xl font-medium leading-relaxed max-w-2xl text-white/90 mb-12">
                      {data.reason}
                    </p>
                  </div>

                  <div className="relative z-10 flex flex-wrap gap-4 no-print">
                    <a href={url} target="_blank" rel="noreferrer" className="group relative flex items-center gap-4 bg-black text-white px-12 py-6 rounded-2xl font-black text-sm uppercase tracking-widest transition-all hover:bg-white hover:text-black active:scale-95 shadow-2xl">
                      <Zap size={18} className="fill-current group-hover:animate-bounce" />
                      ORDER PRODUCT NOW
                      <ExternalLink size={16} className="opacity-50" />
                      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity blur-xl bg-white/20 -z-10" />
                    </a>
                  </div>
                </div>

                {/* Sentiment Glow Counters moved under Verdict */}
                <div className="grid grid-cols-3 gap-6">
                   <GlowBox label="Positive" count={data.positive} color="text-emerald-400" glow="hover:shadow-[0_0_40px_rgba(16,185,129,0.2)]" icon={<ThumbsUp size={16}/>} />
                   <GlowBox label="Neutral" count={data.neutral} color="text-amber-400" glow="hover:shadow-[0_0_40px_rgba(245,158,11,0.2)]" icon={<Minus size={16}/>} />
                   <GlowBox label="Negative" count={data.negative} color="text-rose-500" glow="hover:shadow-[0_0_40px_rgba(244,63,94,0.2)]" icon={<ThumbsDown size={16}/>} />
                </div>
              </div>

              {/* RIGHT COLUMN: Visual + Specs */}
              <div className="col-span-12 lg:col-span-4 flex flex-col gap-8">
                
                {/* RESIZED IMAGE BOX */}
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-[4rem] blur opacity-10 group-hover:opacity-30 transition duration-1000"></div>
                  <div className="relative p-10 rounded-[4rem] border border-white/10 bg-[#0a0a0c]/80 backdrop-blur-3xl flex flex-col items-center justify-center overflow-hidden h-[450px]">
                    <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,#fff_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,4px_100%]" />
                    
                    <motion.div 
                      animate={{ y: [0, -15, 0], rotateY: [0, 8, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className="z-10 relative"
                    >
                      <img 
                        src={data.imageUrl} 
                        className="max-w-full h-[320px] object-contain drop-shadow-[0_20px_50px_rgba(6,182,212,0.3)] filter contrast-110 saturate-110" 
                        alt="Visual Scan"
                      />
                    </motion.div>

                    <div className="mt-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/5 bg-white/5 backdrop-blur-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
                        <span className="text-[8px] font-mono text-cyan-500/60 tracking-[0.4em] uppercase">Visual_Node</span>
                    </div>
                  </div>
                </div>

                {/* DEVICE SPECIFICATIONS: Moved Under Image Box */}
                <div className="p-10 rounded-[4rem] border border-white/5 bg-white/[0.02] flex flex-col gap-6">
                  <div className="flex items-center gap-3 text-cyan-500">
                    <Smartphone size={20} />
                    <h4 className="font-black italic text-sm tracking-widest uppercase">Specifications</h4>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    <DetailItem icon={<Settings size={14}/>} label="Model_Class" value={data.productName.split(' ')[0]} />
                    <DetailItem icon={<Database size={14}/>} label="Memory_Array" value="256GB / 512GB" />
                    <DetailItem icon={<Battery size={14}/>} label="Efficiency" value="Verified_Optimal" />
                    <DetailItem icon={<Globe size={14}/>} label="Sync_Node" value="Global_Network" />
                  </div>
                </div>

                {/* Source/Doughnut Sidebar Box */}
                <div className="p-8 rounded-[4rem] border border-white/5 bg-white/[0.02] flex items-center justify-between">
                   <div className="w-50 h-150">
                      <Doughnut data={{ datasets: [{ data: [data.positive, data.neutral, data.negative], backgroundColor: ['#10b981', '#f59e0b', '#f43f5e'], borderWidth: 0, cutout: '75%' }] }} options={{ plugins: { legend: { display: false }}}} />
                   </div>
                </div>
              </div>

              {/* Data Pulse Analytics at Bottom */}
              <div className="col-span-12 p-12 rounded-[4rem] border border-white/5 bg-white/[0.02]">
                <h3 className="font-black italic flex items-center gap-2 mb-10"><TrendingUp size={16} className="text-cyan-500" /> Analysis_Pulse_Data</h3>
                <div className="h-64">
                   <Bar 
                    data={{
                      labels: ['POS', 'NEU', 'NEG'],
                      datasets: [{ data: [data.positive, data.neutral, data.negative], backgroundColor: ['#10b981', '#f59e0b', '#f43f5e'], borderRadius: 12, barThickness: 60 }]
                    }} 
                    options={{ maintainAspectRatio: false, plugins: { legend: { display: false }}, scales: { y: { display: false }, x: { grid: { display: false }}} }} 
                   />
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; color: black !important; }
          .printable-area { padding: 0 !important; width: 100% !important; max-width: none !important; }
          .rounded-\\[4rem\\], .rounded-\\[3rem\\] { border-radius: 12px !important; border: 1px solid #ddd !important; background: #fafafa !important; }
          .text-white, .text-slate-300, .text-slate-400, .text-cyan-500 { color: black !important; }
          .bg-cyan-600, .bg-amber-600, .bg-rose-700 { background: #eee !important; color: black !important; }
        }
      `}</style>
    </div>
  );
}

function GlowBox({ label, count, color, icon, glow }) {
  return (
    <div className={`bg-white/[0.03] border border-white/5 p-8 rounded-[3rem] transition-all duration-500 cursor-default ${glow}`}>
      <div className={`${color} flex items-center gap-2 mb-2`}>
        {icon} <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
      </div>
      <span className={`text-5xl font-black italic ${color}`}>{count}</span>
    </div>
  );
}

function DetailItem({ icon, label, value }) {
  return (
    <div className="p-4 bg-white/[0.03] rounded-2xl border border-white/5">
      <div className="flex items-center gap-2 text-slate-500 mb-1">
        {icon} <span className="text-[9px] font-bold uppercase tracking-tighter">{label}</span>
      </div>
      <div className="text-xs font-black italic text-white/90">{value}</div>
    </div>
  );
}