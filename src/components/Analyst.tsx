"use client";

import React, { useState } from 'react';
import { 
  FileCode, 
  Search, 
  FileText, 
  Share2, 
  CheckCircle2,
  Clock,
  ArrowRight,
  FileSearch,
  Sparkles,
  Zap,
  ShieldCheck,
  TrendingUp,
  Cpu
} from 'lucide-react';

export default function CodeAnalyst() {
  const [code, setCode] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setResult({
        score: 92,
        complexity: "Optimal",
        maintainability: "High",
        security: "Secured",
        suggestions: [
          { type: 'optimization', text: "Memoize the `pricingEngine` results to prevent redundant recalculations during re-renders." },
          { type: 'documentation', text: "Add comprehensive JSDoc for the `calculateProratedValue` function including edge case descriptions." },
          { type: 'style', text: "Replace nested ternary operators with a descriptive switch statement or object mapping for better readability." }
        ],
        documentation: "## Module: SubscriptionPricingEngine\n\nThis high-performance module orchestrates the subscription lifecycle logic. It implements the standard prorated calculation algorithm with 10-decimal precision.\n\n### Key Features\n- Real-time proration calculation\n- Support for multi-currency scaling\n- Automatic daylight savings adjustment"
      });
      setIsAnalyzing(false);
    }, 2500);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-6 duration-700">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h3 className="text-3xl font-extrabold flex items-center gap-3">
            <div className="p-2 rounded-xl bg-[#3884ff]/10 text-[#3884ff]">
              <FileCode size={28} />
            </div>
            Code Intelligence
          </h3>
          <p className="text-[#8b949e] mt-1 text-sm">Semantic analysis and architectural documentation</p>
        </div>
        <button 
          onClick={handleAnalyze}
          disabled={!code || isAnalyzing}
          className="btn-primary"
        >
          {isAnalyzing ? (
            <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Vectorizing...</>
          ) : (
            <><Search size={18} /> Deep Analysis</>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-4">
          <div className="premium-card p-0 flex flex-col h-[550px]">
            <div className="bg-[#161b22]/80 backdrop-blur-md px-5 py-3 border-b border-[#30363d] flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#3884ff]/20 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#3884ff]"></div>
                </div>
                <span className="text-xs font-semibold tracking-wide uppercase text-[#8b949e]">Buffer Input</span>
              </div>
              <Sparkles size={14} className="text-[#3884ff]" />
            </div>
            <textarea 
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="// Paste your complex source code here..."
              className="flex-1 bg-transparent p-6 text-sm font-mono focus:outline-none resize-none text-[#d1d5da] leading-relaxed selection:bg-[#3884ff]/30"
            />
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          {!result && !isAnalyzing ? (
            <div className="premium-card border-dashed border-2 border-[#30363d] bg-transparent flex flex-col items-center justify-center h-[550px] text-[#8b949e]">
              <div className="w-20 h-20 rounded-full bg-[#161b22] border border-[#30363d] flex items-center justify-center mb-6 shadow-2xl">
                <FileSearch size={36} className="text-[#3884ff]/50" />
              </div>
              <p className="font-bold text-[#e6edf3]">Ready for Analysis</p>
              <p className="text-xs mt-2 px-12 text-center">Our AI models are standing by to provide architectural insights and optimization paths.</p>
            </div>
          ) : isAnalyzing ? (
            <div className="premium-card flex flex-col items-center justify-center h-[550px]">
              <div className="relative mb-8">
                <div className="w-24 h-24 rounded-full border-4 border-[#3884ff]/10 border-t-[#3884ff] animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Cpu size={32} className="text-[#3884ff] animate-pulse" />
                </div>
              </div>
              <p className="font-bold text-xl mb-3 tracking-tight">Processing Syntax Tree</p>
              <p className="text-sm text-[#8b949e] mb-6">Identifying patterns & anti-patterns</p>
              <div className="w-64 bg-[#0a0c10] h-2 rounded-full overflow-hidden border border-[#30363d]">
                <div className="bg-gradient-to-r from-[#3884ff] to-[#79c0ff] h-full animate-progress"></div>
              </div>
            </div>
          ) : (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="grid grid-cols-2 gap-4">
                <MetricCard icon={<CheckCircle2 size={16} className="text-[#3fb950]" />} label="Consistency" value={`${result.score}%`} />
                <MetricCard icon={<TrendingUp size={16} className="text-[#3884ff]" />} label="Maintainability" value={result.maintainability} />
                <MetricCard icon={<Zap size={16} className="text-[#d29922]" />} label="Performance" value={result.complexity} />
                <MetricCard icon={<ShieldCheck size={16} className="text-[#3fb950]" />} label="Security" value={result.security} />
              </div>

              <div className="premium-card">
                <h4 className="text-sm font-bold mb-5 flex items-center gap-2">
                  <ArrowRight size={16} className="text-[#3884ff]" />
                  Optimization Radar
                </h4>
                <div className="space-y-4">
                  {result.suggestions.map((s: any, i: number) => (
                    <div key={i} className="flex gap-4 group p-3 rounded-lg hover:bg-[#161b22] transition-colors">
                      <div className="mt-1 w-2 h-2 rounded-full bg-[#3884ff] group-hover:scale-125 transition-transform flex-shrink-0"></div>
                      <p className="text-sm text-[#8b949e] leading-snug group-hover:text-[#e6edf3] transition-colors">
                        <span className="font-bold text-[#3884ff] mr-2 uppercase text-[10px] tracking-widest">{s.type}</span>
                        {s.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="premium-card">
                <div className="flex justify-between items-center mb-5">
                  <h4 className="text-sm font-bold flex items-center gap-2">
                    <FileText size={16} className="text-[#3884ff]" />
                    Documentation Engine
                  </h4>
                  <button className="text-[10px] font-bold tracking-widest uppercase bg-[#161b22] px-3 py-1.5 rounded-lg border border-[#30363d] hover:border-[#3884ff] transition-all flex items-center gap-2">
                    <Share2 size={12} /> Sync
                  </button>
                </div>
                <div className="p-4 bg-[#0a0c10] rounded-xl border border-[#30363d] text-xs font-mono text-[#8b949e] leading-relaxed relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-[#3884ff]/5 blur-2xl group-hover:bg-[#3884ff]/10 transition-colors"></div>
                  {result.documentation.split('\n').map((line: string, i: number) => (
                    <p key={i} className={line.startsWith('#') ? 'text-[#e6edf3] font-bold mb-2' : 'mb-1'}>{line}</p>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function MetricCard({ icon, label, value }: { icon: any, label: string, value: string }) {
  return (
    <div className="premium-card p-4 flex flex-col items-center text-center">
      <div className="mb-2 p-1.5 rounded-lg bg-[#161b22] border border-[#30363d]">
        {icon}
      </div>
      <p className="text-[10px] text-[#8b949e] uppercase font-bold tracking-widest mb-1">{label}</p>
      <p className="text-xl font-extrabold tracking-tight">{value}</p>
    </div>
  );
}
