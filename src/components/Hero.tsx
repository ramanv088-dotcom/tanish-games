import React from 'react';
import { motion } from 'motion/react';
import { Play, Sparkles, Flame, ShieldCheck, Zap, Smartphone } from 'lucide-react';
import heroBgImage from '../assets/images/tanish_games_hero_1786160229169.jpg';

interface HeroProps {
  onPlayNow: () => void;
  onExploreLibrary: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onPlayNow, onExploreLibrary }) => {
  return (
    <section className="relative overflow-hidden bg-zinc-950 py-6 sm:py-10 lg:py-12 border-b border-zinc-800/80">
      
      {/* Background Image with Dark Vignette & Neon Glow Filters */}
      <div className="absolute inset-0 z-0 opacity-35">
        <img
          src={heroBgImage}
          alt="Tanish Games Cyber Background"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center filter contrast-125 saturate-150"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-zinc-950/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/20 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Decorative Neon Lighting Orbs */}
      <div className="absolute top-1/4 left-10 w-48 h-48 sm:w-72 sm:h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-10 right-10 w-60 h-60 sm:w-96 sm:h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Top Gaming Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900/90 border border-cyan-500/30 text-cyan-400 text-[10px] sm:text-xs font-semibold tracking-wider uppercase mb-3 sm:mb-4 shadow-md shadow-cyan-500/10"
        >
          <Flame className="w-3.5 h-3.5 text-amber-400 animate-bounce" />
          <span>INSTANT BROWSER GAMING PORTAL</span>
          <span className="w-1 h-1 rounded-full bg-cyan-400"></span>
          <span className="text-zinc-400 font-normal">8 EXCLUSIVE GAMES</span>
        </motion.div>

        {/* Hero Headline */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white uppercase font-mono drop-shadow-2xl"
        >
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-purple-400 drop-shadow-[0_0_20px_rgba(34,211,238,0.3)]">
            TANISH GAMES
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-1 sm:mt-2 text-sm sm:text-lg lg:text-xl font-bold tracking-widest text-zinc-200 uppercase font-sans"
        >
          PLAY. COMPETE. HAVE FUN.
        </motion.p>

        {/* Supporting description */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-1.5 max-w-xl mx-auto text-xs sm:text-sm text-zinc-400 font-medium leading-normal"
        >
          Jump straight into action with 8 curated HTML5 games. No downloads or installs required.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-4 sm:mt-5 flex flex-row items-center justify-center gap-3 sm:gap-4"
        >
          <button
            id="hero-play-now-btn"
            onClick={onPlayNow}
            className="flex-1 sm:flex-initial min-w-[140px] sm:min-w-[180px] inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-extrabold tracking-wider uppercase text-zinc-950 bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 rounded-xl hover:from-cyan-300 hover:to-emerald-300 shadow-lg shadow-cyan-500/20 transition-all duration-200 active:scale-95"
          >
            <Play className="w-4 h-4 fill-current" />
            PLAY NOW
          </button>

          <button
            id="hero-explore-library-btn"
            onClick={onExploreLibrary}
            className="flex-1 sm:flex-initial min-w-[140px] sm:min-w-[170px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-bold tracking-wider uppercase text-zinc-200 bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-700 hover:border-cyan-500/50 rounded-xl transition-all duration-200 shadow-md"
          >
            SEE 8 GAMES
          </button>
        </motion.div>

        {/* Platform Feature Pills */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-5 pt-3.5 border-t border-zinc-800/60 grid grid-cols-2 sm:grid-cols-4 gap-2 max-w-3xl mx-auto"
        >
          <div className="p-1.5 sm:p-2 rounded-lg bg-zinc-900/60 border border-zinc-800/80 flex items-center justify-center gap-1.5 text-[10px] sm:text-xs font-semibold text-zinc-300">
            <Zap className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span>Zero Install Time</span>
          </div>
          <div className="p-1.5 sm:p-2 rounded-lg bg-zinc-900/60 border border-zinc-800/80 flex items-center justify-center gap-1.5 text-[10px] sm:text-xs font-semibold text-zinc-300">
            <Smartphone className="w-3.5 h-3.5 text-purple-400 shrink-0" />
            <span>Mobile & Desktop</span>
          </div>
          <div className="p-1.5 sm:p-2 rounded-lg bg-zinc-900/60 border border-zinc-800/80 flex items-center justify-center gap-1.5 text-[10px] sm:text-xs font-semibold text-zinc-300">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Fullscreen Mode</span>
          </div>
          <div className="p-1.5 sm:p-2 rounded-lg bg-zinc-900/60 border border-zinc-800/80 flex items-center justify-center gap-1.5 text-[10px] sm:text-xs font-semibold text-zinc-300">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>100% Free HTML5</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
