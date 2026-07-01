import React, { useState } from 'react';
import { Shield, Zap, Target, HelpCircle, ArrowUpRight } from 'lucide-react';

interface Scores {
  income: number;
  asset: number;
  leverage: number;
  platform: number;
  options: number;
  total: number;
}

interface Tier {
  id: number;
  name: string;
  title: string;
  range: string;
  description: string;
  ctaSubtext: string;
}

interface SovereigntyChartProps {
  scores: Scores;
  currentTier: Tier;
  firstName: string;
}

export default function SovereigntyChart({ scores, currentTier, firstName }: SovereigntyChartProps) {
  const [hoveredPillar, setHoveredPillar] = useState<string | null>(null);

  const pillarsData = [
    {
      id: 'income',
      name: 'Income Resilience',
      score: scores.income,
      description: 'Evaluating income streams, redundancy, and passive stability.',
      color: 'bg-[#f2a113]',
      borderColor: 'border-[#f2a113]/20',
      hoverColor: 'group-hover:bg-[#f2a113]/90',
      textColor: 'text-[#f2a113]',
      iconColor: 'text-[#f2a113]'
    },
    {
      id: 'asset',
      name: 'Asset Sovereignty',
      score: scores.asset,
      description: 'Wealth custody, systemic banking exposure, and hard reserves.',
      color: 'bg-amber-500',
      borderColor: 'border-amber-600/20',
      hoverColor: 'group-hover:bg-amber-400',
      textColor: 'text-amber-700',
      iconColor: 'text-amber-600'
    },
    {
      id: 'leverage',
      name: 'System Leverage',
      score: scores.leverage,
      description: 'Efficiency of time-to-income coupling, AI deployment, and systems.',
      color: 'bg-indigo-500',
      borderColor: 'border-indigo-600/20',
      hoverColor: 'group-hover:bg-indigo-400',
      textColor: 'text-indigo-700',
      iconColor: 'text-indigo-600'
    },
    {
      id: 'platform',
      name: 'Platform Redundancy',
      score: scores.platform,
      description: 'Concentration risk on merchant systems, pay processors, and tech channels.',
      color: 'bg-slate-800',
      borderColor: 'border-slate-900/20',
      hoverColor: 'group-hover:bg-slate-700',
      textColor: 'text-slate-700',
      iconColor: 'text-slate-800'
    },
    {
      id: 'options',
      name: 'Strategic Options',
      score: scores.options,
      description: 'Crisis preparation, alternative jurisdiction access, and backup blueprints.',
      color: 'bg-amber-500',
      borderColor: 'border-amber-600/20',
      hoverColor: 'group-hover:bg-amber-400',
      textColor: 'text-amber-700',
      iconColor: 'text-amber-600'
    }
  ];

  const benchmarkTarget = 7.5;

  return (
    <div id="visual-dashboard-root" className="space-y-8">
      {/* SCORE HEADER FIRST */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm relative overflow-hidden">
        {/* Decorative Grid Lines */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]"></div>
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Circular/Gauge Score Visualizer */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center text-center">
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 flex items-center justify-center">
              {/* Pulsing Backlight for high score vs critical */}
              <div className={`absolute inset-4 rounded-full filter blur-xl opacity-10 animate-pulse transition-all ${
                scores.total >= 70 ? 'bg-[#f2a113]' : 'bg-amber-500'
              }`} />
              
              <svg className="w-full h-full -rotate-90">
                {/* Background Ring */}
                <circle 
                  cx="50%" 
                  cy="50%" 
                  r="42%" 
                  fill="transparent" 
                  stroke="#f1f5f9" 
                  strokeWidth="10" 
                />
                {/* Score Indicator Ring */}
                <circle 
                  cx="50%" 
                  cy="50%" 
                  r="42%" 
                  fill="transparent" 
                  stroke={scores.total >= 75 ? '#f2a113' : scores.total >= 50 ? '#f2a113' : '#f59e0b'} 
                  strokeWidth="12" 
                  strokeDasharray={2 * Math.PI * 80} 
                  strokeDashoffset={(2 * Math.PI * 80) * (1 - scores.total / 100)}
                  strokeLinecap="round" 
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              
              {/* Inner score read-out */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-5xl sm:text-6xl font-black text-slate-950 font-mono tracking-tighter select-none">
                  {scores.total}
                </span>
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold mt-1">
                  SOVEREIGNTY INDEX
                </span>
              </div>
            </div>
          </div>

          {/* Core Personalization and Position */}
          <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#f2a113] bg-amber-50 border border-amber-200/50 px-3 py-1 rounded-full">
                DIAGNOSTIC baseline • {firstName.toUpperCase()}
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight leading-none mt-3">
                {currentTier.title}
              </h2>
            </div>
            
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl">
              {firstName}, your personal setup score is <strong className="text-slate-950">{scores.total}/100</strong>. This places you in the <strong className="text-slate-950">&ldquo;{currentTier.name}&rdquo;</strong> tier. {currentTier.description}
            </p>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-3 border-t border-slate-100 pt-5 text-left">
              <div>
                <span className="block text-[10px] text-slate-400 font-mono uppercase font-bold">STATUS</span>
                <span className={`text-xs font-bold font-mono ${scores.total >= 69 ? 'text-[#f2a113]' : 'text-amber-600'}`}>
                  {scores.total >= 69 ? 'SECURE' : 'ACTION REQUIRED'}
                </span>
              </div>
              <div>
                <span className="block text-[10px] text-slate-400 font-mono uppercase font-bold">TARGET INDEX</span>
                <span className="text-xs font-bold font-mono text-slate-800">75+ / 100</span>
              </div>
              <div>
                <span className="block text-[10px] text-slate-400 font-mono uppercase font-bold">GAP TO BUFFER</span>
                <span className="text-xs font-bold font-mono text-[#f2a113]">
                  {Math.max(0, 75 - scores.total)} pts
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* GRAPH VISUALIZATION: INTERACTIVE 5-PILLAR BAR CHARTS */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h3 className="text-xl font-black text-slate-950 tracking-tight">Sovereignty Pillar Graph</h3>
            <p className="text-slate-500 text-xs sm:text-sm mt-0.5">Hover or tap on each bar to view custom systemic benchmark insights.</p>
          </div>
          <div className="flex items-center space-x-4 text-xs font-mono">
            <div className="flex items-center space-x-1.5 text-slate-500">
              <span className="w-3 h-3 bg-slate-100 border border-slate-300 rounded"></span>
              <span>Baseline</span>
            </div>
            <div className="flex items-center space-x-1.5 text-slate-950">
              <span className="w-3 h-3 bg-[#f2a113] rounded"></span>
              <span>Your Posture</span>
            </div>
            <div className="flex items-center space-x-1.5 text-rose-500">
              <span className="w-1.5 h-3 border-l-2 border-dashed border-rose-400"></span>
              <span>Benchmark Target (7.5)</span>
            </div>
          </div>
        </div>

        {/* 3D-feeling Responsive Interactive Bars */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-end min-h-[320px] pt-4 px-2 sm:px-4">
          {pillarsData.map((p) => {
            const isHovered = hoveredPillar === p.id;
            const percentage = p.score * 10; // 0 to 100
            const meetTarget = p.score >= benchmarkTarget;

            return (
              <div 
                key={p.id}
                onMouseEnter={() => setHoveredPillar(p.id)}
                onMouseLeave={() => setHoveredPillar(null)}
                className="group relative flex flex-col items-center cursor-pointer transition-all duration-300 transform"
              >
                {/* Score popover on hover */}
                <div className={`absolute -top-12 z-20 bg-slate-950 text-white text-[10px] font-mono font-bold px-2.5 py-1 rounded shadow-lg flex flex-col items-center pointer-events-none transition-all duration-200 ${
                  isHovered ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-2 scale-95 md:group-hover:opacity-100 md:group-hover:translate-y-0 md:group-hover:scale-100'
                }`}>
                  <span>{p.score} / 10</span>
                  <span className={`text-[8px] font-semibold tracking-wider uppercase mt-0.5 ${meetTarget ? 'text-amber-400' : 'text-amber-400'}`}>
                    {meetTarget ? 'TARGET MET' : 'VULNERABLE'}
                  </span>
                  {/* Small arrow */}
                  <div className="w-1.5 h-1.5 bg-slate-950 rotate-45 mt-0.5 -mb-1"></div>
                </div>

                {/* The vertical bar viewport */}
                <div className="w-full h-52 sm:h-60 bg-slate-50 border border-slate-200/60 rounded-2xl relative flex items-end overflow-hidden shadow-xs transition-all duration-300 md:group-hover:shadow-md md:group-hover:border-slate-300">
                  
                  {/* Interactive horizontal benchmark dashed line */}
                  <div 
                    className="absolute left-0 right-0 border-t-2 border-dashed border-rose-400/40 z-10 pointer-events-none"
                    style={{ bottom: `${benchmarkTarget * 10}%` }}
                  >
                    <span className="absolute right-1 -top-2 text-[8px] font-bold font-mono text-rose-500 bg-white px-1 rounded shadow-2xs">
                      7.5
                    </span>
                  </div>

                  {/* Filled core bar with animated level heights */}
                  <div 
                    className={`w-full ${p.color} transition-all duration-500 ease-out origin-bottom relative flex flex-col justify-between p-3`}
                    style={{ height: `${percentage}%` }}
                  >
                    {/* Inner glowing highlight layer */}
                    <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-white/10"></div>
                    
                    {/* Top inner white shine/highlight line */}
                    <div className="absolute top-0 left-0 right-0 h-0.5 bg-white/20"></div>

                    {/* Score written inside the bar if tall enough, otherwise on top */}
                    <div className="relative z-10 w-full flex justify-between items-center text-white text-[10px] font-mono font-bold opacity-80 md:group-hover:opacity-100">
                      <span>{p.score >= 3 ? p.score : ''}</span>
                    </div>
                  </div>
                </div>

                {/* Pillar Label and Badge */}
                <div className="mt-4 text-center w-full">
                  <h4 className="text-xs font-bold text-slate-900 group-hover:text-[#f2a113] transition-colors truncate">
                    {p.name}
                  </h4>
                  <div className="mt-1 flex items-center justify-center space-x-1">
                    <span className={`w-2 h-2 rounded-full ${p.color}`}></span>
                    <span className="text-[10px] font-mono text-slate-500 font-medium">
                      Pillar {pillarsData.indexOf(p) + 1}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Tooltip/Insights Drawer below graph based on hovered/selected pillar */}
        <div className="mt-8 border-t border-slate-100 pt-6 transition-all duration-300">
          {(() => {
            const activePillar = pillarsData.find(p => p.id === hoveredPillar) || pillarsData[0];
            const activeLevel = activePillar.score >= benchmarkTarget ? 'Sovereign / Resilient' : 'Exposed / Critical';
            return (
              <div className="bg-slate-50 border border-slate-150 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-1 max-w-xl">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">
                      ACTIVE AUDIT FOCUS:
                    </span>
                    <span className={`text-xs font-black ${activePillar.textColor}`}>
                      {activePillar.name}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 leading-snug">
                    {activePillar.description}
                  </h4>
                  <p className="text-xs text-slate-500 leading-normal">
                    This pillar represents a core structural block of {firstName}&apos;s overall Freedom Architecture setup. A score below {benchmarkTarget} introduces fragile single-point bottlenecks.
                  </p>
                </div>
                
                <div className="sm:text-right shrink-0">
                  <span className="block text-[9px] text-slate-400 font-mono uppercase font-bold">CURRENT LEVEL</span>
                  <span className={`inline-block text-xs font-bold font-mono px-2.5 py-0.5 rounded-full mt-1 border ${
                    activePillar.score >= benchmarkTarget 
                      ? 'bg-amber-50 text-[#f2a113] border-amber-200/50' 
                      : 'bg-amber-50 text-amber-800 border-amber-100'
                  }`}>
                    {activePillar.score >= 8.75 ? 'Sovereign' : activePillar.score >= 7.5 ? 'Resilient' : activePillar.score >= 5.0 ? 'Exposed' : 'Critical'} ({activePillar.score}/10)
                  </span>
                </div>
              </div>
            );
          })()}
        </div>

      </div>
    </div>
  );
}
