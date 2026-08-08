import React from 'react';
import { Game } from '../types';
import { motion } from 'motion/react';
import { 
  Play, 
  ExternalLink, 
  Compass, 
  Utensils, 
  Zap, 
  EyeOff, 
  Grid, 
  Car, 
  Droplets, 
  Sparkles,
  Gamepad2
} from 'lucide-react';

interface GameCardProps {
  game: Game;
  onPlay: (gameId: string) => void;
}

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Compass,
  Utensils,
  Zap,
  EyeOff,
  Grid,
  Car,
  Droplets,
  Sparkles
};

export const GameCard: React.FC<GameCardProps> = ({ game, onPlay }) => {
  const IconComponent = ICON_MAP[game.iconName] || Gamepad2;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group relative flex flex-col justify-between rounded-xl bg-zinc-900/90 border border-zinc-800/90 hover:border-cyan-500/50 p-3.5 sm:p-4 shadow-md hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-300"
    >
      <div>
        {/* Top Header & Badge */}
        <div className="flex items-center justify-between mb-2.5">
          <span className="px-2 py-0.5 rounded text-[10px] sm:text-[11px] font-bold tracking-wider uppercase bg-zinc-950 border border-zinc-800 text-cyan-400">
            {game.category}
          </span>
          {game.badge && (
            <span className="px-2 py-0.5 rounded text-[10px] sm:text-[11px] font-extrabold uppercase bg-cyan-950/80 text-cyan-300 border border-cyan-500/30">
              {game.badge}
            </span>
          )}
        </div>

        {/* Visual Thumbnail Area */}
        <div className={`relative aspect-[2/1] rounded-lg overflow-hidden bg-gradient-to-br ${game.accentColor} p-0.5 mb-3 shadow-inner`}>
          <div className="w-full h-full bg-zinc-950 rounded-[6px] flex items-center justify-center gap-2.5 p-2 relative overflow-hidden group-hover:bg-zinc-900/90 transition-colors">
            
            {/* Ambient Background Grid Pattern */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:10px_10px]" />

            <div className="p-2 rounded-xl bg-zinc-900/90 border border-zinc-800 group-hover:scale-110 transition-transform duration-300 shadow-sm shrink-0">
              <IconComponent className="w-6 h-6 text-cyan-400" />
            </div>

            <div className="text-left truncate">
              <div className="text-xs font-bold text-white truncate font-mono">
                {game.title}
              </div>
              <span className="text-[10px] text-zinc-400">
                Instant HTML5 Play
              </span>
            </div>
          </div>
        </div>

        {/* Title & Description */}
        <h3 className="text-base sm:text-lg font-extrabold text-white font-mono tracking-tight group-hover:text-cyan-300 transition-colors mb-1">
          {game.title}
        </h3>

        <p className="text-xs text-zinc-400 line-clamp-2 mb-3 leading-snug font-sans">
          {game.shortDescription}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-3">
          {game.tags.slice(0, 3).map(tag => (
            <span key={tag} className="text-[9px] sm:text-[10px] font-medium px-1.5 py-0.5 rounded bg-zinc-950/80 text-zinc-400 border border-zinc-800">
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex items-center gap-2 pt-2 border-t border-zinc-800/80">
        <button
          id={`play-game-btn-${game.id}`}
          onClick={() => onPlay(game.id)}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-extrabold tracking-wider uppercase text-zinc-950 bg-gradient-to-r from-cyan-400 to-teal-400 hover:from-cyan-300 hover:to-teal-300 rounded-lg shadow-sm shadow-cyan-500/20 transition-all duration-200 active:scale-95"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          PLAY
        </button>

        <a
          id={`open-tab-btn-${game.id}`}
          href={game.url}
          target="_blank"
          rel="noopener noreferrer"
          title="Open game directly in new tab"
          className="p-2 text-zinc-400 hover:text-white bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 rounded-lg transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

    </motion.div>
  );
};
