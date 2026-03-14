"use client";

import React, { useState } from 'react';
import { 
  FileSearch, 
  FlaskConical, 
  Copy, 
  Zap,
  CheckCheck,
  FileCheck,
  Code2,
  ShieldCheck,
  Dna,
  Terminal
} from 'lucide-react';

export default function TestGenerator() {
  const [code, setCode] = useState('');
  const [status, setStatus] = useState<'idle' | 'analyzing' | 'scaffolding' | 'ready'>('idle');
  const [tests, setTests] = useState<string>('');

  const handleGenerate = () => {
    setStatus('analyzing');
    setTimeout(() => {
      setStatus('scaffolding');
      setTimeout(() => {
        setTests(`import { describe, it, expect, vi } from 'vitest';\nimport { useAuth } from './hooks/useAuth';\n\ndescribe('useAuth Hook', () => {\n  it('should initialize with null user and loading true', () => {\n    const { result } = renderHook(() => useAuth());\n    expect(result.current.user).toBeNull();\n    expect(result.current.loading).toBe(true);\n  });\n\n  it('should update user state after successful login', async () => {\n    const mockUser = { id: '1', name: 'John Doe' };\n    const { result } = renderHook(() => useAuth());\n    \n    await act(async () => {\n      await result.current.login('test@example.com', 'password');\n    });\n\n    expect(result.current.user).toEqual(mockUser);\n    expect(result.current.isAuthenticated).toBe(true);\n  });\n});`);
        setStatus('ready');
      }, 1500);
    }, 1200);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-6 duration-700">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h3 className="text-3xl font-extrabold flex items-center gap-3">
            <div className="p-2 rounded-xl bg-[#79c0ff]/10 text-[#79c0ff]">
              <FlaskConical size={28} />
            </div>
            Quality Assurance
          </h3>
          <p className="text-[#8b949e] mt-1 text-sm">Automated unit & integration test generation</p>
        </div>
        <button 
          onClick={handleGenerate}
          disabled={!code || status !== 'idle'}
          className={`${status !== 'idle' ? 'bg-[#161b22]' : 'bg-transparent border-2 border-[#79c0ff] text-[#79c0ff] hover:bg-[#79c0ff]/10 shadow-[0_0_20px_rgba(121,192,255,0.1)]'} px-6 py-2.5 rounded-xl font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 active:scale-[0.98]`}
        >
          {status === 'analyzing' ? (
            <><div className="w-4 h-4 border-2 border-[#79c0ff]/30 border-t-[#79c0ff] rounded-full animate-spin"></div> Vectorizing Scope...</>
          ) : status === 'scaffolding' ? (
            <><div className="w-4 h-4 border-2 border-[#79c0ff]/30 border-t-[#79c0ff] rounded-full animate-spin"></div> Generating Suite...</>
          ) : (
            <><Zap size={18} /> Scaffolding Tests</>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="premium-card p-0 flex flex-col h-[550px] overflow-hidden">
          <div className="bg-[#161b22]/80 backdrop-blur-md px-5 py-3 border-b border-[#30363d] flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#79c0ff]/20 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[#79c0ff]"></div>
              </div>
              <span className="text-xs font-semibold tracking-wide uppercase text-[#8b949e]">Buffer: Target Component</span>
            </div>
            <Code2 size={14} className="text-[#8b949e]" />
          </div>
          <textarea 
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="// Paste a function, hook or class to generate comprehensive tests..."
            className="flex-1 bg-transparent p-6 text-sm font-mono focus:outline-none resize-none text-[#d1d5da] leading-relaxed"
          />
        </div>

        <div className="premium-card p-0 flex flex-col h-[550px] overflow-hidden border-[#79c0ff]/20">
          <div className="bg-[#161b22]/80 backdrop-blur-md px-5 py-3 border-b border-[#30363d] flex justify-between items-center">
             <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#3fb950]/20 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[#3fb950]"></div>
              </div>
              <span className="text-xs font-semibold tracking-wide uppercase text-[#8b949e]">Unit_Tests.spec.ts</span>
            </div>
            {tests && (
              <button 
                onClick={() => navigator.clipboard.writeText(tests)} 
                className="p-1.5 rounded-lg bg-[#161b22] text-[#8b949e] hover:text-[#e6edf3] hover:border-[#79c0ff] border border-[#30363d] transition-all"
              >
                <Copy size={12} />
              </button>
            )}
          </div>
          <div className="flex-1 p-6 overflow-auto bg-[#06080a]">
            {!tests && status === 'idle' ? (
              <div className="h-full flex flex-col items-center justify-center text-[#8b949e] text-center space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-[#161b22] flex items-center justify-center mb-2 border border-[#30363d]">
                  <Dna size={32} className="opacity-20 text-[#79c0ff]" />
                </div>
                <div>
                  <p className="font-bold text-[#e6edf3]">Scaffolding Required</p>
                  <p className="text-xs mt-1 max-w-[200px]">Input source code to synthesize unit tests with high path coverage.</p>
                </div>
              </div>
            ) : status === 'analyzing' || status === 'scaffolding' ? (
              <div className="space-y-6">
                {[1, 2, 3, 4, 5, 6, 7].map((_, i) => (
                  <div key={i} className="space-y-2">
                    <div className="h-3 bg-[#161b22] rounded-full animate-pulse" style={{ width: `${Math.random() * 40 + 40}%` }}></div>
                    <div className="h-2 bg-[#161b22]/50 rounded-full animate-pulse" style={{ width: `${Math.random() * 20 + 20}%` }}></div>
                   </div>
                ))}
              </div>
            ) : (
              <pre className="text-xs font-mono text-[#79c0ff] leading-relaxed animate-in fade-in duration-500">
                {tests}
              </pre>
            )}
          </div>
          <div className="bg-[#161b22]/80 backdrop-blur-md p-5 border-t border-[#30363d]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-1.5 text-[#3fb950] font-bold">
                  <ShieldCheck size={14} /> 94% Coverage
                </div>
                <div className="flex items-center gap-1.5 text-[#8b949e]">
                  <Terminal size={14} /> Pattern: Vitest / RTL
                </div>
              </div>
              <div className="px-3 py-1 bg-[#3fb950]/10 text-[#3fb950] text-[10px] font-bold rounded-full border border-[#3fb950]/20 uppercase tracking-widest">
                Optimized
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
