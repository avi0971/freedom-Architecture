import React, { useEffect } from 'react';
import { ChevronLeft, Calendar, Compass, Play, ExternalLink, ArrowUpRight } from 'lucide-react';
import CalendarEmbed from './CalendarEmbed';

interface VslSectionProps {
  onBack: () => void;
  firstName: string;
  lastName: string;
  totalScore: number;
}

export default function VslSection({ onBack, firstName, lastName, totalScore }: VslSectionProps) {
  // Load Wistia scripts
  useEffect(() => {
    // 1. Wistia Player Script
    const wistiaPlayer = document.createElement('script');
    wistiaPlayer.src = 'https://fast.wistia.com/player.js';
    wistiaPlayer.async = true;
    document.body.appendChild(wistiaPlayer);

    // 2. Wistia Embed Module Script
    const wistiaEmbed = document.createElement('script');
    wistiaEmbed.src = 'https://fast.wistia.com/embed/by46z58hk0.js';
    wistiaEmbed.async = true;
    wistiaEmbed.type = 'module';
    document.body.appendChild(wistiaEmbed);

    return () => {
      // Clean up scripts on unmount to prevent leaks
      try {
        document.body.removeChild(wistiaPlayer);
        document.body.removeChild(wistiaEmbed);
      } catch (e) {
        console.warn('Script cleanup warning:', e);
      }
    };
  }, []);

  return (
    <div id="vsl-interactive-section" className="max-w-4xl mx-auto space-y-12">
      
      {/* HEADER SECTION & RETURN */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-6 gap-4">
        <button 
          onClick={onBack}
          className="inline-flex items-center text-slate-500 hover:text-slate-900 text-sm font-semibold transition group cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 mr-1 group-hover:-translate-x-0.5 transition-transform" />
          Return to Audit Dashboard
        </button>

        <div className="text-right sm:text-left font-mono text-[10px] text-[#f2a113] bg-amber-50 border border-amber-200/50 px-3 py-1 rounded-full self-start">
          FA-INDEX: {totalScore}/100 • {firstName.toUpperCase()}&apos;S DOSSIER
        </div>
      </div>

      {/* VIDEO BRIEFING INTRO */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-[10px] bg-slate-950 text-[#f2a113] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded border border-slate-900">
          PRIVATE ARCHITECT BRIEFING
        </span>
        <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight leading-tight">
          The 5 Moves to Shift Your Asset &amp; Income Posture from Exposed to Sovereign
        </h2>
        <p className="text-slate-500 text-xs sm:text-sm leading-normal max-w-xl mx-auto">
          Strictly prepared for <span className="font-black text-slate-800">{firstName} {lastName}</span> based on their final {totalScore}/100 diagnostic index. Do not distribute.
        </p>
      </div>

      {/* VIDEO SECTION - EXACT EMBED COMPLYING TO SPECIFIED CLASSES AND ATTRIBUTES */}
      <div className="bg-slate-950 overflow-hidden shadow-2xl relative" style={{ borderRadius: '0px', border: 'none', boxShadow: 'none' }}>
        <div 
          className="video-builder-element hl-el-video"
          dangerouslySetInnerHTML={{
            __html: `
              <style>
                wistia-player[media-id='by46z58hk0']:not(:defined) { 
                  background: center / contain no-repeat url('https://fast.wistia.com/embed/medias/by46z58hk0/swatch'); 
                  display: block; 
                  filter: blur(5px); 
                  padding-top: 56.25%; 
                }
              </style>
              <wistia-player media-id="by46z58hk0" aspect="1.7777777777777777"></wistia-player>
            `
          }}
        />
      </div>

      {/* MINIMAL TWO-PATH SECTION BELOW VIDEO */}
      <div className="border-t border-slate-200/80 pt-12 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h3 className="text-2xl font-black text-slate-950 tracking-tight">Select Your Next Architectural Move</h3>
          <p className="text-slate-500 text-xs sm:text-sm">We provide two distinct paths below based on your desired level of speed and engagement.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* OPTION 1: APPLY FOR SESSION (CALENDAR EMBED - EXACT) */}
          <div className="md:col-span-8 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex items-start space-x-4 border-b border-slate-100 pb-4">
              <div className="bg-amber-50 text-[#f2a113] p-2.5 rounded-xl border border-amber-200/50">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-[#f2a113] font-bold tracking-widest uppercase">OPTION 1</span>
                <h4 className="text-lg font-black text-slate-950 tracking-tight">Apply for Private Architecture Session</h4>
                <p className="text-slate-500 text-xs mt-0.5">Secure a spot on the calendar to design your personalized redundancy roadmap.</p>
              </div>
            </div>

            {/* EXACT CALENDAR IFRAME EMBED WRAPPED IN COMPONENT */}
            <CalendarEmbed />
          </div>

          {/* OPTION 2: EXPLORE MORE FIRST */}
          <div className="md:col-span-4 bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-start space-x-4 border-b border-slate-200 pb-4">
                <div className="bg-slate-200 text-slate-800 p-2.5 rounded-xl border border-slate-300">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-slate-500 font-bold tracking-widest uppercase">OPTION 2</span>
                  <h4 className="text-base font-bold text-slate-950 tracking-tight">Explore More First</h4>
                  <p className="text-slate-500 text-xs mt-0.5">Learn more about the core frameworks of Freedom Architecture.</p>
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed font-mono">
                Not ready to sync on a personal calendar block yet? Read the baseline literature to understand our sovereign asset setups, offshore routing, and workflow leverage options.
              </p>
            </div>

            <div className="pt-6">
              <a 
                href="https://loriencameron.com/thefreedomarchitecture"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center bg-slate-950 hover:bg-slate-800 text-white font-bold py-3.5 px-4 rounded-xl shadow-xs transition-all text-xs group"
              >
                <span>Read Full Framework</span>
                <ArrowUpRight className="w-4 h-4 ml-1.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
