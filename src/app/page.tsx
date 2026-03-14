"use client";

import React, { useState } from 'react';
import { 
  Terminal, 
  Code2, 
  Bug, 
  FileSearch, 
  Settings, 
  LayoutDashboard, 
  Zap,
  ChevronRight,
  MessageSquare,
  Activity,
  Cpu,
  Sparkles
} from 'lucide-react';

import DashboardContent from '@/components/DashboardContent';
import CodeAnalyst from '@/components/Analyst';
import Debugger from '@/components/Debugger';
import TestGenerator from '@/components/Tester';
import Automator from '@/components/Automator';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardContent />;
      case 'analyst': return <CodeAnalyst />;
      case 'debugger': return <Debugger />;
      case 'tester': return <TestGenerator />;
      case 'automator': return <Automator />;
      default: return <DashboardContent />;
    }
  };

  return (
    <div className="flex h-screen bg-[#06080a] text-[#f0f6fc] font-['Outfit'] overflow-hidden selection:bg-[#3884ff]/30">
      {/* Sidebar */}
      <aside className="w-72 border-r border-[#30363d]/40 bg-[#0d1117] flex flex-col p-6 z-20">
        <div className="flex items-center gap-4 mb-10 px-2 group cursor-pointer">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#3884ff] to-[#79c0ff] flex items-center justify-center shadow-2xl shadow-[#3884ff]/30 group-hover:scale-110 transition-transform duration-500">
            <Sparkles className="text-white w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tighter uppercase italic">Aether<span className="text-[#3884ff]">AI</span></h1>
            <p className="text-[10px] text-[#484f58] font-bold tracking-[0.3em] -mt-1">PRECISION v2.4</p>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          <div className="text-[10px] font-black text-[#484f58] uppercase tracking-[0.2em] mb-4 px-3">Primary Core</div>
          <SidebarItem 
            icon={<LayoutDashboard size={20} />} 
            label="Command Center" 
            active={activeTab === 'dashboard'} 
            onClick={() => setActiveTab('dashboard')} 
          />
          <SidebarItem 
            icon={<Code2 size={20} />} 
            label="Intelligence" 
            active={activeTab === 'analyst'} 
            onClick={() => setActiveTab('analyst')} 
          />
          <SidebarItem 
            icon={<Bug size={20} />} 
            label="Debugger" 
            active={activeTab === 'debugger'} 
            onClick={() => setActiveTab('debugger')} 
          />
          <SidebarItem 
            icon={<FileSearch size={20} />} 
            label="QA Scanner" 
            active={activeTab === 'tester'} 
            onClick={() => setActiveTab('tester')} 
          />
          <SidebarItem 
            icon={<Terminal size={20} />} 
            label="Automator" 
            active={activeTab === 'automator'} 
            onClick={() => setActiveTab('automator')} 
          />
        </nav>

        <div className="mt-auto pt-6 border-t border-[#30363d]/40">
           <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#161b22]/50 border border-[#30363d]/50 group hover:border-[#3884ff]/30 transition-all cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#161b22] to-[#30363d] border border-[#30363d] flex items-center justify-center overflow-hidden">
               <div className="w-full h-full bg-[#3884ff]/10 animate-pulse"></div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold truncate">Lead Developer</p>
              <p className="text-[10px] text-[#484f58] font-mono">ID: 88492-X</p>
            </div>
            <Settings size={16} className="text-[#484f58] group-hover:text-[#3884ff] transition-colors" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-10 relative scroll-smooth bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]">
        <div className="max-w-6xl mx-auto h-full relative z-10">
          <header className="flex justify-between items-start mb-12">
            <div>
              <div className="flex items-center gap-2 text-[10px] font-black text-[#3884ff] uppercase tracking-[0.3em] mb-3">
                 <div className="w-8 h-[1px] bg-[#3884ff]"></div> INTERNAL SYSTEM ACCESS
              </div>
              <h2 className="text-4xl font-black mb-2 tracking-tighter">
                {activeTab === 'dashboard' ? <>Developer <span className="text-[#3884ff]">Matrix</span></> : 
                 activeTab === 'analyst' ? <>Vector <span className="text-[#3884ff]">Intelligence</span></> :
                 activeTab === 'debugger' ? <>Smart <span className="text-[#f85149]">Sentinel</span></> :
                 activeTab === 'tester' ? <>Quality <span className="text-[#79c0ff]">Fusion</span></> :
                 <>Logic <span className="text-[#3fb950]">Automata</span></>}
              </h2>
              <p className="text-[#8b949e] font-medium max-w-lg leading-relaxed">
                {activeTab === 'dashboard' ? "Aggregated neural insights across local and remote repositories." :
                 "Global workspace analysis active. Processing semantic vectors for optimized insights."}
              </p>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex flex-col items-end">
                 <span className="text-[10px] font-black text-[#484f58] uppercase tracking-widest">System Latency</span>
                 <span className="text-sm font-bold text-[#3fb950]">12ms <span className="text-[10px] text-[#484f58] ml-1">OPT</span></span>
              </div>
              <button className="bg-[#161b22]/80 backdrop-blur-md border border-[#30363d]/50 px-5 py-2.5 rounded-xl text-xs font-bold text-[#e6edf3] hover:border-[#3884ff]/50 transition-all flex items-center gap-3 shadow-2xl">
                <div className="w-2 h-2 rounded-full bg-[#3fb950] animate-ping"></div>
                Secure Node Active
              </button>
            </div>
          </header>

          <div className="min-h-[calc(100vh-250px)]">
            {renderContent()}
          </div>
        </div>
        
        {/* Background Gradients */}
        <div className="fixed top-[-10%] right-[-5%] w-[600px] h-[600px] bg-[#3884ff]/5 blur-[120px] rounded-full pointer-events-none -z-10 rotate-12"></div>
        <div className="fixed bottom-[-10%] left-[20%] w-[400px] h-[400px] bg-[#f85149]/5 blur-[100px] rounded-full pointer-events-none -z-10"></div>
      </main>
    </div>
  );
}

function SidebarItem({ icon, label, active, onClick }: { icon: any, label: string, active?: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all duration-300 relative group overflow-hidden ${
        active 
          ? 'bg-[#3884ff]/10 text-[#3884ff] shadow-inner' 
          : 'text-[#484f58] hover:text-[#e6edf3] hover:bg-[#161b22]/50'
      }`}
    >
      {active && (
        <div className="absolute left-0 top-0 w-1 h-full bg-[#3884ff] rounded-full shadow-[0_0_15px_rgba(56,132,255,1)]"></div>
      )}
      <div className={`${active ? 'text-[#3884ff] scale-110' : 'text-[#8b949e] group-hover:scale-110 group-hover:rotate-6'} transition-all duration-300`}>
        {icon}
      </div>
      <span className="tracking-tight">{label}</span>
      {active && (
        <ChevronRight size={14} className="ml-auto opacity-50" />
      )}
    </button>
  );
}

function DashboardGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <StatsCard 
        icon={<Cpu className="text-[#79c0ff]" />} 
        title="Model Status" 
        value="Aether v2.4 (Active)" 
        description="Low latency, high precision mode enabled."
      />
      <StatsCard 
        icon={<Zap className="text-[#d29922]" />} 
        title="Active Sessions" 
        value="12 Workflows" 
        description="Monitoring current development branch."
      />
      <StatsCard 
        icon={<MessageSquare className="text-[#3fb950]" />} 
        title="Recent Suggestions" 
        value="48 Optimizations" 
        description="Code quality and performance improvements."
      />

      <div className="lg:col-span-2 card bg-[#161b22]/50 border-[#30363d] backdrop-blur-sm">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Activity size={20} className="text-[#3884ff]" />
          Project Health Overview
        </h3>
        <div className="h-48 flex items-end justify-between gap-2 px-2">
          {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75].map((h, i) => (
            <div key={i} className="flex-1 group relative">
              <div 
                className="w-full bg-[#3884ff]/30 rounded-t-sm transition-all duration-500 group-hover:bg-[#3884ff]/60" 
                style={{ height: `${h}%` }}
              ></div>
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#21262d] text-xs px-2 py-1 rounded border border-[#30363d] opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity">
                {h}%
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-between text-xs text-[#8b949e] px-2 text-center">
          <span>Mon</span>
          <span>Tue</span>
          <span>Wed</span>
          <span>Thu</span>
          <span>Fri</span>
          <span>Sat</span>
          <span>Sun</span>
          <span>Mon</span>
          <span>Tue</span>
          <span>Wed</span>
        </div>
      </div>

      <div className="card bg-[#161b22]/50 border-[#30363d] backdrop-blur-sm">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Bug size={20} className="text-[#f85149]" />
          Recent Issues
        </h3>
        <div className="space-y-4">
          <div className="border-l-2 border-[#f85149] pl-3 py-1">
            <p className="text-sm font-medium">Undefined variable in auth.ts</p>
            <p className="text-xs text-[#8b949e]">Detected 5 mins ago</p>
          </div>
          <div className="border-l-2 border-[#d29922] pl-3 py-1">
            <p className="text-sm font-medium">Memory leak in data-processor</p>
            <p className="text-xs text-[#8b949e]">Detected 2 hours ago</p>
          </div>
          <div className="border-l-2 border-[#3fb950] pl-3 py-1">
            <p className="text-sm font-medium">Test coverage below target</p>
            <p className="text-xs text-[#8b949e]">Resolved recently</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatsCard({ icon, title, value, description }: { icon: any, title: string, value: string, description: string }) {
  return (
    <div className="card bg-[#161b22]/50 border-[#30363d] p-5 backdrop-blur-sm">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-[#0d1117] border border-[#30363d]">
          {icon}
        </div>
        <span className="text-sm text-[#8b949e] font-medium">{title}</span>
      </div>
      <div className="text-2xl font-bold mb-1">{value}</div>
      <p className="text-xs text-[#8b949e]">{description}</p>
    </div>
  );
}
