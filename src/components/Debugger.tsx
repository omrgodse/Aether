"use client";

import React, { useState } from 'react';
import { 
  Bug, 
  Play, 
  Terminal, 
  AlertCircle, 
  Zap, 
  ChevronRight,
  LifeBuoy,
  FileCode,
  Search,
  CheckCircle2,
  Activity
} from 'lucide-react';

export default function Debugger() {
  const [log, setLog] = useState('');
  const [status, setStatus] = useState<'idle' | 'analyzing' | 'scanning' | 'solved'>('idle');
  const [fix, setFix] = useState<any>(null);

  const handleFix = () => {
    setStatus('analyzing');
    setTimeout(() => {
      setStatus('scanning');
      setTimeout(() => {
        setFix({
          cause: "Asynchronous Hydration Mismatch",
          insight: "The server-side rendered state diverges from the client-side initial mount due to a dependency on dynamic `window.innerHeight`. This causes the React reconciler to fail during hydrate.",
          solution: "De-prioritize height calculation to a `useEffect` hook to ensure consistent initial hydration markup.",
          code: "const [height, setHeight] = useState<number | null>(null);\n\nuseEffect(() => {\n  setHeight(window.innerHeight);\n  const handleResize = () => setHeight(window.innerHeight);\n  window.addEventListener('resize', handleResize);\n  return () => window.removeEventListener('resize', handleResize);\n}, []);"
        });
        setStatus('solved');
      }, 1500);
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-6 duration-700">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h3 className="text-3xl font-extrabold flex items-center gap-3">
            <div className="p-2 rounded-xl bg-[#f85149]/10 text-[#f85149]">
              <Bug size={28} />
            </div>
            Smart Debugger
          </h3>
          <p className="text-[#8b949e] mt-1 text-sm">Automated root-cause analysis & patch generation</p>
        </div>
        <button 
          onClick={handleFix}
          disabled={!log || status !== 'idle'}
          className={`${status !== 'idle' ? 'bg-[#161b22]' : 'bg-[#f85149] hover:bg-[#ff6e67] shadow-[#f85149]/20'} text-white px-6 py-2.5 rounded-xl font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-lg active:scale-[0.98]`}
        >
          {status === 'analyzing' ? (
            <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Vectorizing Logs...</>
          ) : status === 'scanning' ? (
            <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Scanning Repo...</>
          ) : status === 'solved' ? (
            <><CheckCircle2 size={18} /> Resolved</>
          ) : (
            <><Zap size={18} /> Solve Issue</>
          )}
        </button>
      </div>

      <div className="premium-card p-6 mb-8 border-[#f85149]/20">
        <div className="flex items-start gap-5 mb-5">
          <div className="p-3 rounded-2xl bg-[#f85149]/10 text-[#f85149] shadow-inner">
            <AlertCircle size={28} />
          </div>
          <div>
            <h4 className="text-xl font-bold text-[#e6edf3]">System Logs Diagnostic</h4>
            <p className="text-sm text-[#8b949e] mt-0.5">Paste stack traces, console errors, or server logs for immediate extraction</p>
          </div>
        </div>
        <div className="relative group">
          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
            <Terminal size={14} className="text-[#8b949e]" />
          </div>
          <textarea 
            value={log}
            onChange={(e) => setLog(e.target.value)}
            placeholder="Uncaught Error: Text content does not match server-rendered HTML..."
            className="w-full h-40 bg-[#06080a] p-5 text-sm font-mono border border-[#30363d] rounded-2xl focus:outline-none focus:border-[#f85149]/50 focus:ring-1 focus:ring-[#f85149]/20 transition-all resize-none text-[#d1d5da] leading-relaxed"
          />
        </div>
      </div>

      {(status !== 'idle' || fix) && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1 space-y-6">
            <div className="premium-card bg-[#161b22]/40">
              <h4 className="text-xs font-bold text-[#8b949e] uppercase tracking-widest mb-4 flex items-center gap-2">
                <Activity size={14} className="text-[#f85149]" /> Execution Status
              </h4>
              <div className="space-y-4">
                <StatusItem label="Pattern Recognition" active={status === 'analyzing'} done={status === 'scanning' || status === 'solved'} />
                <StatusItem label="Codebase Contextualizing" active={status === 'scanning'} done={status === 'solved'} />
                <StatusItem label="Patch Synthesis" active={false} done={status === 'solved'} />
              </div>
            </div>
            
            {fix && (
              <div className="premium-card bg-[#f85149]/5 border-[#f85149]/20">
                <h4 className="text-xs font-bold text-[#f85149] uppercase tracking-widest mb-2">Severity Impact</h4>
                <div className="flex items-center gap-2 text-2xl font-black text-[#f85149]">
                  CRITICAL <LifeBuoy size={20} className="animate-pulse" />
                </div>
                <p className="text-[10px] text-[#8b949e] mt-2">Blocks client-side rendering pipeline</p>
              </div>
            )}
          </div>

          <div className="lg:col-span-3">
            {fix ? (
              <div className="space-y-6 animate-in slide-in-from-right-6 duration-500">
                <div className="premium-card border-[#3884ff]/30">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-2 h-2 rounded-full bg-[#3fb950]"></div>
                    <h4 className="text-sm font-bold text-[#3fb950] tracking-wide uppercase">Identified Root Cause</h4>
                  </div>
                  <h5 className="text-xl font-bold mb-3">{fix.cause}</h5>
                  <p className="text-[#8b949e] text-sm leading-relaxed">{fix.insight}</p>
                </div>

                <div className="premium-card bg-[#0d1117] border-[#3884ff]/20">
                  <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-2">
                       <div className="p-1.5 rounded-lg bg-[#3884ff]/10 text-[#3884ff]">
                        <FileCode size={16} />
                      </div>
                      <h4 className="text-sm font-bold">Suggested Solution</h4>
                    </div>
                    <button className="text-[10px] font-bold tracking-widest uppercase bg-[#161b22] px-3 py-1.5 rounded-lg border border-[#30363d] hover:border-[#3fb950] hover:text-[#3fb950] transition-all">
                      Apply Patch
                    </button>
                  </div>
                  <p className="text-sm text-[#e6edf3] mb-4 bg-[#161b22] p-4 rounded-xl border border-[#30363d]">
                    {fix.solution}
                  </p>
                  <div className="code-block relative group">
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="text-[10px] bg-[#161b22] px-2.5 py-1.5 rounded-lg border border-[#30363d] hover:border-[#3884ff] transition-colors">
                        COPY
                      </button>
                    </div>
                    <pre className="p-6 text-xs text-[#3fb950] overflow-x-auto leading-relaxed">
                      {fix.code}
                    </pre>
                  </div>
                </div>
              </div>
            ) : (
              <div className="premium-card h-full flex flex-col items-center justify-center border-dashed border-[#30363d] text-[#8b949e]">
                <Activity size={48} className="mb-4 opacity-10 animate-pulse" />
                <p className="text-sm italic">Initialize investigation to view insights</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function StatusItem({ label, active, done }: { label: string, active: boolean, done: boolean }) {
  return (
    <div className="flex items-center gap-3">
      {done ? (
        <CheckCircle2 size={16} className="text-[#3fb950]" />
      ) : active ? (
        <div className="w-4 h-4 border-2 border-[#3884ff]/30 border-t-[#3884ff] rounded-full animate-spin"></div>
      ) : (
        <div className="w-4 h-4 rounded-full border-2 border-[#30363d]"></div>
      )}
      <span className={`text-xs ${active ? 'text-[#e6edf3] font-bold' : done ? 'text-[#8b949e]' : 'text-[#484f58]'}`}>
        {label}
      </span>
    </div>
  );
}
