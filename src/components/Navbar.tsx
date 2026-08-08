import React, { useState } from 'react';
import { Gamepad2, Search, Menu, X, Sparkles, Compass } from 'lucide-react';

interface NavbarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeCategory: string;
  setActiveCategory: (cat: any) => void;
  onPlayGame: (gameId: string) => void;
  onNavigateHome: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  searchQuery,
  setSearchQuery,
  onPlayGame,
  onNavigateHome,
  onScrollToSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);

  const handleNavClick = (sectionId: string) => {
    onNavigateHome();
    setMobileMenuOpen(false);
    setTimeout(() => {
      onScrollToSection(sectionId);
    }, 50);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          
          {/* Logo */}
          <button 
            id="nav-logo-btn"
            onClick={onNavigateHome}
            className="flex items-center gap-2 sm:gap-3 group text-left focus:outline-none"
          >
            <div className="relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-600 p-[2px] transition-transform duration-300 group-hover:scale-105 shadow-md shadow-cyan-500/20">
              <div className="w-full h-full bg-zinc-950 rounded-[6px] sm:rounded-[10px] flex items-center justify-center">
                <Gamepad2 className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
              </div>
            </div>
            <div>
              <span className="font-extrabold text-lg sm:text-xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-purple-400 font-mono">
                TANISH
              </span>
              <span className="font-bold text-lg sm:text-xl tracking-wider text-white ml-1 font-mono">
                GAMES
              </span>
              <div className="hidden xs:flex items-center gap-1 text-[9px] sm:text-[10px] font-semibold text-cyan-400 tracking-widest uppercase -mt-0.5">
                <span className="inline-block w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                Instant Play Platform
              </div>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              id="nav-home-btn"
              onClick={onNavigateHome}
              className="text-sm font-semibold text-zinc-300 hover:text-cyan-400 transition-colors"
            >
              Home
            </button>
            <button
              id="nav-library-btn"
              onClick={() => handleNavClick('game-library')}
              className="text-sm font-semibold text-zinc-300 hover:text-cyan-400 transition-colors"
            >
              Game Library
            </button>
            <button
              id="nav-featured-btn"
              onClick={() => handleNavClick('featured-section')}
              className="text-sm font-semibold text-zinc-300 hover:text-cyan-400 transition-colors flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              Featured
            </button>
            <button
              id="nav-creator-btn"
              onClick={() => handleNavClick('creator-section')}
              className="text-sm font-semibold text-zinc-300 hover:text-cyan-400 transition-colors"
            >
              The Creator
            </button>
            <button
              id="nav-about-btn"
              onClick={() => handleNavClick('about-section')}
              className="text-sm font-semibold text-zinc-300 hover:text-cyan-400 transition-colors"
            >
              About
            </button>
          </nav>

          {/* Search & Actions */}
          <div className="hidden sm:flex items-center gap-4">
            <div className="relative">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="navbar-search-input"
                type="text"
                placeholder="Search games..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-48 lg:w-64 pl-9 pr-4 py-2 text-sm bg-zinc-900/90 border border-zinc-800 rounded-full text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
              />
              {searchQuery && (
                <button
                  id="navbar-search-clear-btn"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 text-xs"
                >
                  Clear
                </button>
              )}
            </div>

            <button
              id="nav-play-featured-btn"
              onClick={() => onPlayGame('maze-escape')}
              className="relative inline-flex items-center justify-center px-5 py-2 text-sm font-bold text-zinc-950 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full hover:from-cyan-300 hover:to-teal-300 shadow-md shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Compass className="w-4 h-4 mr-1.5" />
              PLAY FEATURED
            </button>
          </div>

          {/* Mobile Menu Controls */}
          <div className="flex sm:hidden items-center gap-3">
            <button
              id="mobile-search-toggle-btn"
              onClick={() => setIsSearchExpanded(!isSearchExpanded)}
              className="p-2 text-zinc-300 hover:text-cyan-400 bg-zinc-900 border border-zinc-800 rounded-lg"
              aria-label="Toggle search"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-zinc-300 hover:text-cyan-400 bg-zinc-900 border border-zinc-800 rounded-lg"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Search Bar Expansion */}
        {isSearchExpanded && (
          <div className="sm:hidden pb-4 pt-1">
            <div className="relative">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="mobile-search-input"
                type="text"
                placeholder="Search 8 HTML5 games..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-8 py-2 text-sm bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-cyan-500"
              />
              {searchQuery && (
                <button
                  id="mobile-search-clear-btn"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="sm:hidden border-t border-zinc-800 py-4 space-y-3">
            <button
              id="mobile-nav-home-btn"
              onClick={() => {
                onNavigateHome();
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left px-3 py-2 text-base font-semibold text-zinc-200 hover:text-cyan-400 hover:bg-zinc-900 rounded-lg"
            >
              Home
            </button>
            <button
              id="mobile-nav-library-btn"
              onClick={() => handleNavClick('game-library')}
              className="block w-full text-left px-3 py-2 text-base font-semibold text-zinc-200 hover:text-cyan-400 hover:bg-zinc-900 rounded-lg"
            >
              Game Library
            </button>
            <button
              id="mobile-nav-featured-btn"
              onClick={() => handleNavClick('featured-section')}
              className="block w-full text-left px-3 py-2 text-base font-semibold text-zinc-200 hover:text-cyan-400 hover:bg-zinc-900 rounded-lg flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                Featured Game (Maze Escape)
              </span>
            </button>
            <button
              id="mobile-nav-creator-btn"
              onClick={() => handleNavClick('creator-section')}
              className="block w-full text-left px-3 py-2 text-base font-semibold text-zinc-200 hover:text-cyan-400 hover:bg-zinc-900 rounded-lg"
            >
              The Creator
            </button>
            <button
              id="mobile-nav-about-btn"
              onClick={() => handleNavClick('about-section')}
              className="block w-full text-left px-3 py-2 text-base font-semibold text-zinc-200 hover:text-cyan-400 hover:bg-zinc-900 rounded-lg"
            >
              About Tanish Games
            </button>

            <div className="pt-2">
              <button
                id="mobile-nav-play-btn"
                onClick={() => {
                  onPlayGame('maze-escape');
                  setMobileMenuOpen(false);
                }}
                className="w-full py-3 text-center font-bold text-zinc-950 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-xl shadow-lg shadow-cyan-500/20"
              >
                PLAY MAZE ESCAPE NOW
              </button>
            </div>
          </div>
        )}

      </div>
    </header>
  );
};
