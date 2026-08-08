import React from 'react';
import { motion } from 'motion/react';
import { Code2, Sparkles, Terminal, Flame, Rocket } from 'lucide-react';

export const CreatorSection: React.FC = () => {
  return (
    <section id="creator-section" className="py-10 sm:py-16 bg-zinc-950 border-b border-zinc-800/80 relative overflow-hidden">
      
      {/* Background Cinematic Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-gradient-to-r from-cyan-500/10 via-purple-600/10 to-teal-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#22d3ee_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Founder Profile Card */}
        <div className="relative rounded-2xl bg-gradient-to-b from-zinc-900/90 via-zinc-900/80 to-zinc-950 border border-cyan-500/30 p-6 sm:p-10 shadow-2xl shadow-cyan-950/50 backdrop-blur-md overflow-hidden">
          
          {/* Subtle Corner Accent Lines */}
          <div className="absolute top-0 left-0 w-24 h-[2px] bg-gradient-to-r from-cyan-400 to-transparent" />
          <div className="absolute top-0 left-0 w-[2px] h-24 bg-gradient-to-b from-cyan-400 to-transparent" />
          <div className="absolute bottom-0 right-0 w-24 h-[2px] bg-gradient-to-l from-purple-500 to-transparent" />
          <div className="absolute bottom-0 right-0 w-[2px] h-24 bg-gradient-to-t from-purple-500 to-transparent" />

          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
            
            {/* Founder Avatar / Code Badge */}
            <div className="relative shrink-0">
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-600 p-[2px] shadow-xl shadow-cyan-500/20">
                <div className="w-full h-full bg-zinc-950 rounded-[14px] flex flex-col items-center justify-center p-3 relative overflow-hidden">
                  <Terminal className="w-10 h-10 sm:w-12 sm:h-12 text-cyan-400 mb-1" />
                  <span className="text-[10px] font-extrabold text-cyan-300 font-mono tracking-wider uppercase">
                    DEV // TANISH
                  </span>
                </div>
              </div>

              <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-amber-500 to-orange-500 text-zinc-950 text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-md flex items-center gap-1 font-mono uppercase">
                <Flame className="w-3 h-3 fill-current" />
                AGE 13
              </div>
            </div>

            {/* Content Details */}
            <div className="flex-1 text-center md:text-left">
              
              {/* Category Eyebrow */}
              <div className="inline-flex items-center gap-2 text-xs font-extrabold text-cyan-400 tracking-widest uppercase mb-2">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                FOUNDER PROFILE
              </div>

              {/* Main Headline */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-mono tracking-tight uppercase mb-3">
                THE CREATOR
              </h2>

              {/* High Energy Bold Highlight */}
              <div className="inline-block px-3.5 py-1.5 rounded-lg bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 font-mono font-black text-xs sm:text-sm tracking-wider uppercase mb-4 shadow-sm">
                13 YEARS OLD. 8 GAMES. ONE VISION.
              </div>

              {/* Main Founder Narrative */}
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-sans max-w-2xl mb-5">
                Built by Tanish — a 13-year-old developer turning ideas into interactive experiences. What started with curiosity became Tanish Games: a growing universe of games designed, built, and launched for players around the world.
              </p>

              {/* Founder Tagline & Badges */}
              <div className="pt-4 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 text-zinc-400 font-mono font-semibold">
                  <Rocket className="w-4 h-4 text-purple-400" />
                  <span>Started young. Building for what's next.</span>
                </div>

                <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-400">
                  <span className="px-2.5 py-1 rounded-md bg-zinc-950 border border-zinc-800">HTML5</span>
                  <span className="px-2.5 py-1 rounded-md bg-zinc-950 border border-zinc-800">Canvas</span>
                  <span className="px-2.5 py-1 rounded-md bg-zinc-950 border border-zinc-800">React</span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
