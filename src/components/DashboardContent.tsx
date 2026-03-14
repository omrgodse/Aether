"use client";

import React from 'react';
import { 
  Activity, 
  Cpu, 
  Zap, 
  MessageSquare, 
  Bug,
  LayoutDashboard,
  ShieldCheck,
  TrendingUp,
  ArrowUpRight
} from 'lucide-react';

export default function DashboardContent() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-6 duration-700">
      <StatsCard 
        icon={<Cpu size={20} className="text-[#79c0ff]" />} 
        title="Intelligence Core" 
        value="Aether v2.4" 
        status="ACTIVE"
        description="Low latency, neural optimization enabled."
      />
      <StatsCard 
        icon={<Zap size={20} className="text-[#d29922]" />} 
        title="Sync Workflows" 
        value="14 Active" 
        status="STABLE"
        description="Monitoring production-ready branches."
      />
      <StatsCard 
        icon={<TrendingUp size={20} className="text-[#3fb950]" />} 
        title="Quality Index" 
        value="98.2%" 
        status="OPTIMAL"
        description="Aggregated code health and test coverage."
      />

      <div className="lg:col-span-2 premium-card">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Activity size={20} className="text-[#3884ff]" />
            Architecture Health Matrix
          </h3>
          <div className="flex gap-2">
            <div className="px-2 py-1 rounded bg-[#3884ff]/10 text-[#3884ff] text-[10px] font-bold">LIVE</div>
          </div>
        </div>
        <div className="h-56 flex items-end justify-between gap-3 px-2">
          {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 50, 70].map((h, i) => (
            <div key={i} className="flex-1 group relative">
              <div 
                className="w-full bg-gradient-to-t from-[#3884ff]/10 to-[#3884ff]/40 rounded-t-lg transition-all duration-700 group-hover:to-[#3884ff]/80" 
                style={{ height: `${h}%` }}
              ></div>
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[#0d1117] text-[10px] font-bold text-[#e6edf3] px-2 py-1 rounded-lg border border-[#30363d] opacity-0 group-hover:opacity-100 pointer-events-none transition-all scale-75 group-hover:scale-100 shadow-2xl">
                {h}%
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 flex justify-between text-[10px] font-mono font-bold text-[#484f58] px-2 uppercase tracking-tighter">
          <span>Mar 01</span>
          <span>Mar 03</span>
          <span>Mar 05</span>
          <span>Mar 07</span>
          <span>Mar 09</span>
          <span>Mar 11</span>
          <span>CURRENT</span>
        </div>
      </div>

      <div className="premium-card flex flex-col">
        <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
          <Bug size={20} className="text-[#f85149]" />
          Vulnerability Feed
        </h3>
        <div className="space-y-5 flex-1">
          <IssueEntry 
            title="Hydration Mismatch" 
            time="5m ago" 
            severity="CRITICAL" 
            color="#f85149"
          />
          <IssueEntry 
            title="Memory Leak: Hook" 
            time="2h ago" 
            severity="HIGH" 
            color="#d29922"
          />
          <IssueEntry 
            title="Type Inconsistency" 
            time="4h ago" 
            severity="LOW" 
            color="#3884ff"
          />
           <IssueEntry 
            title="Coverage Gap" 
            time="8h ago" 
            severity="MODERATE" 
            color="#3fb950"
          />
        </div>
        <button className="mt-6 w-full py-2.5 bg-[#161b22] border border-[#30363d] rounded-xl text-xs font-bold text-[#8b949e] hover:text-[#e6edf3] hover:border-[#3884ff] transition-all">
          View All Diagnostics
        </button>
      </div>
    </div>
  );
}

function StatsCard({ icon, title, value, status, description }: { icon: any, title: string, value: string, status: string, description: string }) {
  return (
    <div className="premium-card group">
      <div className="flex justify-between items-start mb-5">
        <div className="p-2.5 rounded-xl bg-[#06080a] border border-[#30363d] group-hover:border-[#3884ff]/30 transition-colors shadow-inner">
          {icon}
        </div>
        <span className="text-[10px] font-black tracking-[0.2em] text-[#3884ff] bg-[#3884ff]/5 px-2 py-1 rounded">{status}</span>
      </div>
      <p className="text-xs text-[#8b949e] font-bold uppercase tracking-widest mb-1">{title}</p>
      <div className="text-3xl font-black tracking-tight mb-2 text-[#e6edf3]">{value}</div>
      <p className="text-xs text-[#484f58] leading-relaxed">{description}</p>
    </div>
  );
}

function IssueEntry({ title, time, severity, color }: { title: string, time: string, severity: string, color: string }) {
  return (
    <div className="flex items-center justify-between group cursor-pointer">
      <div className="flex items-center gap-3">
        <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }}></div>
        <div>
          <p className="text-sm font-bold text-[#e6edf3] group-hover:text-[#3884ff] transition-colors">{title}</p>
          <p className="text-[10px] text-[#484f58] font-mono">{time}</p>
        </div>
      </div>
      <ArrowUpRight size={14} className="text-[#484f58] group-hover:text-[#e6edf3] transition-colors" />
    </div>
  );
}
