import React, { useState } from 'react';
import { GAMES_DATA } from './data/games';
import { CategoryFilter } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedSection } from './components/FeaturedSection';
import { GameGrid } from './components/GameGrid';
import { GamePlayer } from './components/GamePlayer';
import { AboutSection } from './components/AboutSection';
import { CreatorSection } from './components/CreatorSection';
import { Footer } from './components/Footer';

export default function App() {
  const [activeGameId, setActiveGameId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');

  const activeGame = GAMES_DATA.find(g => g.id === activeGameId);
  const featuredGame = GAMES_DATA.find(g => g.id === 'maze-escape') || GAMES_DATA[0];

  const handlePlayGame = (gameId: string) => {
    setActiveGameId(gameId);
  };

  const handleNavigateHome = () => {
    setActiveGameId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToSection = (sectionId: string) => {
    if (activeGameId !== null) {
      setActiveGameId(null);
      setTimeout(() => {
        const elem = document.getElementById(sectionId);
        if (elem) {
          elem.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const elem = document.getElementById(sectionId);
      if (elem) {
        elem.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-cyan-500 selection:text-zinc-950">
      
      {/* Navigation */}
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        onPlayGame={handlePlayGame}
        onNavigateHome={handleNavigateHome}
        onScrollToSection={handleScrollToSection}
      />

      {/* Main Content Area */}
      {activeGame ? (
        /* Game Player View */
        <main id="main-game-player-view">
          <GamePlayer
            game={activeGame}
            allGames={GAMES_DATA}
            onBackToGames={handleNavigateHome}
            onSelectOtherGame={handlePlayGame}
          />
        </main>
      ) : (
        /* Homepage View */
        <main id="main-homepage-view">
          <Hero
            onPlayNow={() => handlePlayGame('maze-escape')}
            onExploreLibrary={() => handleScrollToSection('game-library')}
          />

          <FeaturedSection
            game={featuredGame}
            onPlayGame={handlePlayGame}
          />

          <GameGrid
            games={GAMES_DATA}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            onPlayGame={handlePlayGame}
          />

          <CreatorSection />

          <AboutSection />
        </main>
      )}

      {/* Footer */}
      <Footer
        onNavigateHome={handleNavigateHome}
        onScrollToSection={handleScrollToSection}
        onPlayFeatured={() => handlePlayGame('maze-escape')}
      />

    </div>
  );
}
