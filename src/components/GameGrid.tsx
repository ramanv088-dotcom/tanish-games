import React from 'react';
import { Game, CategoryFilter } from '../types';
import { GameCard } from './GameCard';
import { Search, Grid, RotateCcw, Flame } from 'lucide-react';

interface GameGridProps {
  games: Game[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeCategory: CategoryFilter;
  setActiveCategory: (cat: CategoryFilter) => void;
  onPlayGame: (gameId: string) => void;
}

const CATEGORIES: CategoryFilter[] = ['All', 'Puzzle', 'Action', 'Casual', 'Strategy', 'Arcade'];

export const GameGrid: React.FC<GameGridProps> = ({
  games,
  searchQuery,
  setSearchQuery,
  activeCategory,
  setActiveCategory,
  onPlayGame
}) => {

  const filteredGames = games.filter(game => {
    const matchesCategory = activeCategory === 'All' || game.category === activeCategory;
    const matchesSearch = searchQuery.trim() === '' || 
      game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      game.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      game.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="game-library" className="py-5 sm:py-8 bg-zinc-950 border-b border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-4 sm:mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 tracking-widest uppercase mb-0.5">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              FULL COLLECTION
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-mono tracking-tight">
              GAME LIBRARY
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
              Click any game to launch immediately inside Tanish Games.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-zinc-400 bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded-lg self-start md:self-auto">
            <Grid className="w-3.5 h-3.5 text-cyan-400" />
            <span>Showing {filteredGames.length} of {games.length} Games</span>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 mb-4 sm:mb-6 bg-zinc-900/60 p-2.5 sm:p-3 rounded-xl border border-zinc-800/80">
          
          {/* Category Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1.5 md:pb-0 scrollbar-none">
            {CATEGORIES.map(cat => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  id={`category-filter-${cat.toLowerCase()}`}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-zinc-950 shadow-sm shadow-cyan-500/20'
                      : 'bg-zinc-950 text-zinc-400 hover:text-white border border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search Input Box */}
          <div className="relative w-full md:w-64">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="library-search-input"
              type="text"
              placeholder="Filter games..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-8 py-1.5 text-xs sm:text-sm bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-cyan-500"
            />
            {searchQuery && (
              <button
                id="library-search-clear-btn"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

        </div>

        {/* Games Grid */}
        {filteredGames.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-4 lg:gap-5">
            {filteredGames.map(game => (
              <GameCard
                key={game.id}
                game={game}
                onPlay={onPlayGame}
              />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="py-16 text-center bg-zinc-900/40 rounded-2xl border border-zinc-800 p-8">
            <p className="text-xl font-bold text-zinc-300 font-mono mb-2">
              No games found matching "{searchQuery}"
            </p>
            <p className="text-sm text-zinc-500 mb-6 max-w-md mx-auto">
              Try searching for different keywords or select another game category filter.
            </p>
            <button
              id="reset-search-filters-btn"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 rounded-xl transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Reset All Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
