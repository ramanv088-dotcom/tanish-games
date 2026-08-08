import React from 'react';
import { Gamepad2, ShieldCheck, Zap, Smartphone, Sparkles, Cpu } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about-section" className="py-8 sm:py-12 bg-zinc-950 border-b border-zinc-800/80 relative overflow-hidden">
      
      {/* Background Orbs */}
      <div className="absolute top-1/3 right-10 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-cyan-400 tracking-widest uppercase mb-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            ABOUT TANISH GAMES
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-mono tracking-tight mb-4">
            INSTANT WEB GAMING PLATFORM
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed font-sans">
            Tanish Games is a modern, responsive web gaming destination designed for seamless HTML5 browser gameplay across desktop and mobile devices.
          </p>
        </div>

        {/* Core Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="p-6 rounded-2xl bg-zinc-900/80 border border-zinc-800 hover:border-cyan-500/40 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-cyan-950 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-4">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-mono text-white mb-2">
              Zero Installation
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Play immediately in your browser without app downloads, extra plugins, or account setups.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900/80 border border-zinc-800 hover:border-cyan-500/40 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-purple-950 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-4">
              <Smartphone className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-mono text-white mb-2">
              Responsive Controls
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Optimized for keyboard, mouse, and touch displays. Enjoy fluid arcade and puzzle action on mobile or desktop.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900/80 border border-zinc-800 hover:border-cyan-500/40 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-emerald-950 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-mono text-white mb-2">
              Curated Selection
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Handpicked HTML5 puzzle, arcade, strategy, and casual titles carefully tuned for smooth performance.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
