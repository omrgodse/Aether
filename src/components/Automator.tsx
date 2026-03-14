"use client";

import React, { useState, useEffect, useRef } from 'react';
import { 
  Terminal, 
  FileSearch, 
  FastForward, 
  Settings, 
  Clock, 
  CheckCircle2,
  ChevronRight,
  ShieldAlert,
  HardDrive,
  Cpu,
  Layers,
  Zap
} from 'lucide-react';

export default function Automator() {
  const [command, setCommand] = useState('');
  const [history, setHistory] = useState<any[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleRun = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!command || isRunning) return;

    const newCmd = { type: 'input', text: command, id: Date.now() };
    setHistory(prev => [...prev, newCmd]);
    setCommand('');
    setIsRunning(true);

    setTimeout(() => {
      let output = '';
      const cmdLower = command.toLowerCase();
      
      if (cmdLower.includes('lint')) {
        output = '➜ Executing ESLint static analysis...\n➜ Scanning 42 modules...\n✔ 0 errors, 12 warnings found.\n➜ Auto-remediation applied to 12 files.\n✔ Workspace sanitized.';
      } else if (cmdLower.includes('doc')) {
        output = '➜ Identifying public API surfaces...\n➜ Generating markdown artifacts in ./architecture\n➜ Updating project-graph.json\n✔ Documentation deployment synchronized.';
      } else if (cmdLower.includes('security')) {
        output = '➜ Running vulnerability audit...\n➜ Checking npm dependencies against CVE database...\n✔ No critical vulnerabilities found in direct dependencies.\n➜ 1 moderate severity issue in `lodash` (patch available).';
      } else {
        output = `➜ Initializing runner for: ${command}\n➜ Resource allocation: CPU 4x / RAM 8GB\n➜ Cluster: US-WEST-AETHER-04\n✔ Task executed successfully in 1.2s.`;
      }
      
      setHistory(prev => [...prev, { type: 'output', text: output, id: Date.now() + 1 }]);
      setIsRunning(false);
    }, 1800);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-6 duration-700 overflow-hidden flex flex-col h-full">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="text-3xl font-extrabold flex items-center gap-3">
            <div className="p-2 rounded-xl bg-[#3fb950]/10 text-[#3fb950]">
              <Terminal size={28} />
            </div>
            Process Automator
          </h3>
          <p className="text-[#8b949e] mt-1 text-sm">Orchestrate complex development lifecycles</p>
        </div>
        <div className="flex gap-3">
          <button className="text-[10px] font-bold tracking-widest uppercase bg-[#161b22] px-3.5 py-2 rounded-xl border border-[#30363d] text-[#8b949e] hover:text-[#e6edf3] hover:border-[#3884ff] transition-all flex items-center gap-2">
            <Settings size={14} /> Cluster Config
          </button>
          <button className="text-[10px] font-bold tracking-widest uppercase bg-[#161b22] px-3.5 py-2 rounded-xl border border-[#30363d] text-[#8b949e] hover:text-[#e6edf3] hover:border-[#f85149] transition-all flex items-center gap-2">
            <ShieldAlert size={14} /> Permissions
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1">
        <div className="lg:col-span-3 premium-card p-0 flex flex-col h-[550px] shadow-2xl relative border-[#3fb950]/20 bg-[#06080a]">
          <div className="bg-[#161b22]/90 backdrop-blur-xl px-5 py-3 border-b border-[#30363d] flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-[#f85149]/40 border border-[#f85149]/50"></div>
                <div className="w-3 h-3 rounded-full bg-[#d29922]/40 border border-[#d29922]/50"></div>
                <div className="w-3 h-3 rounded-full bg-[#3fb950]/40 border border-[#3fb950]/50"></div>
              </div>
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#484f58]">AGENT@AETHER-CLI: ~/workspace</span>
            </div>
            <div className="flex items-center gap-4 text-[10px] font-mono text-[#484f58]">
               <div className="flex items-center gap-1"><HardDrive size={10} /> 1.2TB SSD</div>
               <div className="flex items-center gap-1"><Cpu size={10} /> 3.2GHz OK</div>
            </div>
          </div>
          
          <div ref={scrollRef} className="flex-1 p-6 font-mono text-xs overflow-y-auto space-y-4 custom-scrollbar">
            <div className="text-[#484f58] italic border-b border-[#161b22] pb-2 mb-4">Aether AI Autonomous Shell [Version 2.4.08-STABLE]</div>
            {history.map(item => (
              <div key={item.id} className={item.type === 'input' ? 'flex gap-3 bg-[#161b22]/20 p-2 rounded-lg border border-transparent hover:border-[#30363d] transition-all' : 'flex gap-3'}>
                {item.type === 'input' && <span className="text-[#3fb950] font-bold">➜</span>}
                <pre className={`whitespace-pre-wrap leading-relaxed ${item.type === 'input' ? 'text-[#e6edf3] font-bold' : 'text-[#8b949e] flex gap-3'}`}>
                  {item.type === 'output' && <div className="mt-1 w-1.5 h-1.5 rounded-full bg-[#3884ff] flex-shrink-0 animate-pulse mt-1.5"></div>}
                  {item.text}
                </pre>
              </div>
            ))}
            {isRunning && (
              <div className="flex gap-3 text-[#3884ff] items-center p-2">
                 <div className="w-2 h-2 rounded-full bg-[#3884ff] animate-ping"></div>
                 <span className="text-[10px] font-bold uppercase tracking-[0.2em] animate-pulse">Computing Optimization Path...</span>
              </div>
            )}
          </div>

          <form onSubmit={handleRun} className="p-4 bg-[#0d1117] border-t border-[#30363d] flex gap-4">
            <div className="flex-1 flex items-center gap-3 bg-[#06080a] border border-[#30363d] rounded-xl px-4 focus-within:border-[#3fb950]/50 transition-all">
               <span className="text-[#3fb950] font-bold mt-0.5">➜</span>
               <input 
                type="text"
                value={command}
                onChange={(e) => setCommand(e.target.value)}
                placeholder="E.g. 'audit security', 'deploy staging', 'optimize bundle'..."
                className="flex-1 bg-transparent border-none py-3 focus:outline-none text-xs font-mono text-[#e6edf3]"
              />
            </div>
            <button 
              type="submit"
              disabled={!command || isRunning}
              className="bg-[#3fb950] hover:bg-[#2ea043] text-white p-3 rounded-xl transition-all disabled:opacity-50 shadow-lg shadow-[#3fb950]/20 active:scale-95"
            >
              <ChevronRight size={20} />
            </button>
          </form>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <div className="premium-card bg-[#161b22]/30">
            <h4 className="text-xs font-bold text-[#8b949e] uppercase tracking-widest mb-5 flex items-center gap-2">
              <Layers size={14} className="text-[#3884ff]" /> Shortcuts
            </h4>
            <div className="space-y-2.5">
              <ActionButton icon={<FastForward size={14} />} label="Hotfix Linting" onClick={() => {setCommand('apply deep linting fixes'); handleRun();}} />
              <ActionButton icon={<Clock size={14} />} label="Rebase Master" onClick={() => {setCommand('sync and rebase HEAD'); handleRun();}} />
              <ActionButton icon={<Zap size={14} />} label="Sec Audit" onClick={() => {setCommand('audit security protocols'); handleRun();}} />
            </div>
          </div>

          <div className="premium-card bg-[#161b22]/30">
            <h4 className="text-xs font-bold text-[#8b949e] uppercase tracking-widest mb-5">History Engine</h4>
            <div className="space-y-4">
              <LogEntry time="READY" text="Sec Audit" status="success" />
              <LogEntry time="2m ago" text="Doc Synced" status="success" />
              <LogEntry time="5h ago" text="CI Pipeline" status="failed" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ActionButton({ icon, label, onClick }: { icon: any, label: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="w-full text-left px-4 py-3 rounded-xl bg-[#0d1117] border border-[#30363d] text-xs text-[#8b949e] hover:border-[#3fb950] hover:text-[#e6edf3] hover:bg-[#161b22] transition-all flex items-center justify-between group"
    >
      <div className="flex items-center gap-3">
        {icon}
        {label}
      </div>
      <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0" />
    </button>
  );
}

function LogEntry({ time, text, status }: { time: string, text: string, status: 'success' | 'failed' }) {
  return (
    <div className="flex justify-between items-center group">
      <div className="flex flex-col">
        <span className="text-xs text-[#e6edf3] font-bold group-hover:text-[#3884ff] transition-colors">{text}</span>
        <span className="text-[10px] text-[#484f58] font-mono tracking-tighter uppercase">{time}</span>
      </div>
      <div className={`p-1 rounded-lg ${status === 'success' ? 'bg-[#3fb950]/10 text-[#3fb950]' : 'bg-[#f85149]/10 text-[#f85149]'}`}>
        <CheckCircle2 size={12} />
      </div>
    </div>
  );
}
