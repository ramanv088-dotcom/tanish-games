import React from 'react';
import { Game } from '../types';
import { Compass, ExternalLink, Play, Sparkles, Shield, Trophy, ArrowRight } from 'lucide-react';

interface FeaturedSectionProps {
  game: Game;
  onPlayGame: (gameId: string) => void;
}

export const FeaturedSection: React.FC<FeaturedSectionProps> = ({ game, onPlayGame }) => {
  return (
    <section id="featured-section" className="py-4 sm:py-6 bg-zinc-950 border-b border-zinc-800/80 relative overflow-hidden">
      
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <h2 className="text-lg sm:text-xl font-extrabold text-white font-mono tracking-tight uppercase">
              FEATURED GAME
            </h2>
            <span className="hidden xs:inline-block px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[10px] font-bold">
              #1 SPOTLIGHT
            </span>
          </div>
          <span className="text-xs text-zinc-400 hidden sm:inline">
            Top Rated Maze Challenge
          </span>
        </div>

        {/* Featured Card Banner Container */}
        <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-zinc-900 via-zinc-900/90 to-zinc-950 border border-cyan-500/30 p-4 sm:p-5 shadow-xl">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            {/* Visual Thumbnail Block */}
            <div className="md:col-span-4 relative group">
              <div className="aspect-[21/9] md:aspect-[16/10] rounded-lg overflow-hidden bg-gradient-to-br from-cyan-600 via-teal-600 to-emerald-700 p-0.5 relative shadow-md">
                <div className="w-full h-full bg-zinc-950 rounded-[6px] flex items-center justify-center gap-3 p-3 relative overflow-hidden">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-400 flex items-center justify-center shrink-0 shadow-md">
                    <Compass className="w-6 h-6 text-zinc-950 stroke-[2.5]" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-base font-bold text-white font-mono tracking-wide">
                      {game.title}
                    </h3>
                    <span className="text-[10px] font-semibold text-cyan-400">
                      3D Labyrinth Escape
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Game Info Details */}
            <div className="md:col-span-8 flex flex-col justify-between">
              <div>
                <p className="text-xs sm:text-sm text-zinc-300 leading-normal mb-3 font-sans line-clamp-2">
                  {game.shortDescription} {game.detailedDescription}
                </p>

                {/* Controls Tags */}
                <div className="flex flex-wrap items-center gap-1.5 mb-3">
                  <span className="px-2 py-0.5 rounded bg-zinc-800 text-[10px] font-semibold text-cyan-400">
                    Controls: WASD / Arrow Keys / Touch Swipe
                  </span>
                  <span className="px-2 py-0.5 rounded bg-zinc-900 text-[10px] text-zinc-400 border border-zinc-800">
                    3D Maze
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-1">
                <button
                  id="featured-play-btn"
                  onClick={() => onPlayGame(game.id)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2 text-xs sm:text-sm font-extrabold text-zinc-950 bg-gradient-to-r from-cyan-400 to-teal-400 hover:from-cyan-300 hover:to-teal-300 rounded-lg shadow-md shadow-cyan-500/20 transition-all active:scale-95"
                >
                  <Play className="w-4 h-4 fill-current" />
                  PLAY MAZE ESCAPE
                </button>

                <a
                  id="featured-open-tab-btn"
                  href={game.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-zinc-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  New Tab
                </a>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
