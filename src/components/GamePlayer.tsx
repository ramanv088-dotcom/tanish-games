import React, { useState, useRef, useEffect } from 'react';
import { Game } from '../types';
import { 
  ArrowLeft, 
  Maximize2, 
  Minimize2, 
  RotateCw, 
  ExternalLink, 
  Gamepad2, 
  ShieldAlert, 
  Sparkles,
  Info
} from 'lucide-react';

interface GamePlayerProps {
  game: Game;
  allGames: Game[];
  onBackToGames: () => void;
  onSelectOtherGame: (gameId: string) => void;
}

export const GamePlayer: React.FC<GamePlayerProps> = ({
  game,
  allGames,
  onBackToGames,
  onSelectOtherGame
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [iframeError, setIframeError] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Reset states when active game changes
  useEffect(() => {
    setIsLoading(true);
    setIframeError(false);
    setIframeKey(prev => prev + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [game.id]);

  // Fullscreen change listener
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const toggleFullscreen = () => {
    if (!containerRef.current) return;

    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => {
        setIsFullscreen(true);
      }).catch((err) => {
        console.error("Fullscreen error:", err);
        // Fallback to CSS full overlay if HTML5 fullscreen is blocked in iframe container
        setIsFullscreen(true);
      });
    } else {
      document.exitFullscreen().then(() => {
        setIsFullscreen(false);
      }).catch(err => console.error("Exit fullscreen error:", err));
    }
  };

  const handleReload = () => {
    setIsLoading(true);
    setIframeError(false);
    setIframeKey(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white pb-16">
      
      {/* Top Header Bar */}
      <div className="sticky top-0 z-30 bg-zinc-950/95 border-b border-zinc-800/90 backdrop-blur-md px-4 sm:px-6 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          
          {/* Back Button & Title */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              id="game-player-back-btn"
              onClick={onBackToGames}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-extrabold text-zinc-100 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 hover:border-cyan-500/50 rounded-xl transition-all shadow-md group"
            >
              <ArrowLeft className="w-4 h-4 text-cyan-400 group-hover:-translate-x-1 transition-transform" />
              <span>Back to Games</span>
            </button>

            <div className="h-6 w-px bg-zinc-800 hidden sm:block" />

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-bold font-mono text-white tracking-wide">
                  {game.title}
                </h1>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                  {game.category}
                </span>
              </div>
            </div>
          </div>

          {/* Action Tools */}
          <div className="flex items-center gap-2">
            <button
              id="game-player-reload-btn"
              onClick={handleReload}
              title="Reload Game Frame"
              className="p-2 text-zinc-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl transition-colors"
            >
              <RotateCw className="w-4 h-4" />
            </button>

            <button
              id="game-player-fullscreen-btn"
              onClick={toggleFullscreen}
              title="Toggle Fullscreen Mode"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-zinc-100 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 hover:border-cyan-500/50 rounded-xl transition-colors"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="w-4 h-4 text-amber-400" />
                  <span className="hidden sm:inline">Exit Fullscreen</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-4 h-4 text-cyan-400" />
                  <span className="hidden sm:inline">Fullscreen</span>
                </>
              )}
            </button>

            <a
              id="game-player-open-tab-btn"
              href={game.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-zinc-950 bg-gradient-to-r from-cyan-400 to-teal-400 hover:from-cyan-300 hover:to-teal-300 rounded-xl transition-all shadow-md shadow-cyan-500/20"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Open Game in New Tab</span>
            </a>
          </div>

        </div>
      </div>

      {/* Main Game Frame Workspace */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        
        {/* Frame Outer Container */}
        <div
          ref={containerRef}
          className={`relative w-full rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 shadow-2xl transition-all ${
            isFullscreen ? 'fixed inset-0 z-50 rounded-none border-none max-w-none h-screen bg-black' : 'aspect-[16/10] sm:aspect-[16/9] min-h-[480px] max-h-[85vh]'
          }`}
        >
          
          {/* Loading Overlay */}
          {isLoading && (
            <div className="absolute inset-0 z-20 bg-zinc-950/95 flex flex-col items-center justify-center p-6 text-center">
              <div className="relative mb-4">
                <div className="w-16 h-16 rounded-full border-4 border-zinc-800 border-t-cyan-400 animate-spin" />
                <Gamepad2 className="w-8 h-8 text-cyan-400 absolute inset-0 m-auto" />
              </div>
              <h3 className="text-xl font-bold font-mono text-white mb-1">
                LAUNCHING {game.title.toUpperCase()}...
              </h3>
              <p className="text-xs text-zinc-400 max-w-sm">
                Preparing instant HTML5 game canvas inside Tanish Games.
              </p>
            </div>
          )}

          {/* Embedded Game Iframe */}
          <iframe
            key={iframeKey}
            src={game.url}
            title={game.title}
            className="w-full h-full border-0 bg-black"
            allow="fullscreen; autoplay; gamepad; keyboard; accelerometer; gyroscope"
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-downloads"
            onLoad={() => setIsLoading(false)}
            onError={() => {
              setIsLoading(false);
              setIframeError(true);
            }}
          />

          {/* Fallback Banner for iframe restrictions */}
          {iframeError && (
            <div className="absolute inset-0 z-20 bg-zinc-950/95 flex flex-col items-center justify-center p-6 text-center">
              <ShieldAlert className="w-12 h-12 text-amber-400 mb-3" />
              <h3 className="text-xl font-bold text-white font-mono mb-2">
                Embedding Restricted
              </h3>
              <p className="text-sm text-zinc-400 max-w-md mb-6">
                This game's security settings do not permit direct iframe embedding on third-party domains. Click below to open and play directly!
              </p>
              <a
                id="iframe-fallback-open-game-btn"
                href={game.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 text-sm font-extrabold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 rounded-xl shadow-lg shadow-cyan-500/30"
              >
                Open Game in New Tab
              </a>
            </div>
          )}

        </div>

        {/* Embedded Player Notice Banner */}
        <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 text-xs text-zinc-400">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>
              If game controls feel unresponsive, click inside the game canvas to activate keyboard focus. If a game fails to load due to host security policies, click <strong>Open Game in New Tab</strong>.
            </span>
          </div>

          <a
            id="notice-direct-open-btn"
            href={game.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 hover:underline font-semibold whitespace-nowrap"
          >
            Open Game
          </a>
        </div>

        {/* Game Specs & Instructions */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="md:col-span-2 p-6 rounded-2xl bg-zinc-900/80 border border-zinc-800">
            <h3 className="text-lg font-bold font-mono text-white mb-2">
              About {game.title}
            </h3>
            <p className="text-sm text-zinc-300 leading-relaxed mb-4">
              {game.detailedDescription}
            </p>

            <div className="flex flex-wrap gap-2">
              {game.tags.map(tag => (
                <span key={tag} className="px-2.5 py-1 rounded-md bg-zinc-950 text-xs font-semibold text-zinc-400 border border-zinc-800">
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Controls Box */}
          <div className="p-6 rounded-2xl bg-zinc-900/80 border border-zinc-800">
            <h3 className="text-sm font-bold uppercase font-mono text-cyan-400 mb-3 flex items-center gap-2">
              <Gamepad2 className="w-4 h-4" />
              Game Controls
            </h3>
            <ul className="space-y-2 text-xs text-zinc-300">
              {game.controls.map((ctrl, i) => (
                <li key={i} className="flex items-start gap-2 bg-zinc-950 p-2.5 rounded-lg border border-zinc-800/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1 shrink-0" />
                  <span>{ctrl}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* More Games Strip */}
        <div className="mt-12 pt-8 border-t border-zinc-800">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold font-mono text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              MORE GAMES ON TANISH
            </h3>
            <button
              id="switch-games-back-btn"
              onClick={onBackToGames}
              className="text-xs font-bold text-cyan-400 hover:underline"
            >
              View Full Library →
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {allGames.filter(g => g.id !== game.id).slice(0, 4).map(otherGame => (
              <button
                key={otherGame.id}
                id={`quick-switch-${otherGame.id}`}
                onClick={() => onSelectOtherGame(otherGame.id)}
                className="group p-3 rounded-xl bg-zinc-900 hover:bg-zinc-800/80 border border-zinc-800 hover:border-cyan-500/50 text-left transition-all"
              >
                <div className="text-xs font-bold text-white group-hover:text-cyan-400 truncate mb-1">
                  {otherGame.title}
                </div>
                <div className="text-[10px] text-zinc-400 uppercase font-mono">
                  {otherGame.category}
                </div>
              </button>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
