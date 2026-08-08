import React from 'react';
import { Gamepad2, ArrowUp, Compass } from 'lucide-react';

interface FooterProps {
  onNavigateHome: () => void;
  onScrollToSection: (sectionId: string) => void;
  onPlayFeatured: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateHome,
  onScrollToSection,
  onPlayFeatured
}) => {

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 text-zinc-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-zinc-800/80">
          
          {/* Brand Column */}
          <div className="md:col-span-5">
            <button
              id="footer-logo-btn"
              onClick={onNavigateHome}
              className="flex items-center gap-3 group text-left focus:outline-none mb-4"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 p-[2px]">
                <div className="w-full h-full bg-zinc-950 rounded-[10px] flex items-center justify-center">
                  <Gamepad2 className="w-5 h-5 text-cyan-400" />
                </div>
              </div>
              <span className="font-extrabold text-2xl tracking-wider text-white font-mono">
                TANISH <span className="text-cyan-400">GAMES</span>
              </span>
            </button>

            <p className="text-xs sm:text-sm text-zinc-400 max-w-sm mb-4 leading-relaxed">
              Your premier HTML5 gaming hub. Play, compete, and enjoy instant browser games anywhere on any device.
            </p>

            <div className="text-xs text-zinc-500">
              <span className="text-cyan-400 font-bold">8 Games</span> • 100% Free • No Downloads
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold font-mono text-zinc-200 uppercase tracking-wider mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs font-medium">
              <li>
                <button id="footer-link-home" onClick={onNavigateHome} className="hover:text-cyan-400 transition-colors">
                  Homepage
                </button>
              </li>
              <li>
                <button id="footer-link-library" onClick={() => onScrollToSection('game-library')} className="hover:text-cyan-400 transition-colors">
                  Game Library (8 Games)
                </button>
              </li>
              <li>
                <button id="footer-link-featured" onClick={onPlayFeatured} className="hover:text-cyan-400 transition-colors flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-amber-400" />
                  Featured: Maze Escape
                </button>
              </li>
              <li>
                <button id="footer-link-creator" onClick={() => onScrollToSection('creator-section')} className="hover:text-cyan-400 transition-colors">
                  The Creator
                </button>
              </li>
              <li>
                <button id="footer-link-about" onClick={() => onScrollToSection('about-section')} className="hover:text-cyan-400 transition-colors">
                  About Tanish Games
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Categories */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-bold font-mono text-zinc-200 uppercase tracking-wider mb-4">
              Popular Categories
            </h4>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300">
                Puzzle & Maze
              </span>
              <span className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300">
                Reflex & Arcade
              </span>
              <span className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300">
                Time Management
              </span>
              <span className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300">
                Strategy & Logic
              </span>
            </div>
          </div>

        </div>

        {/* Bottom Bar & Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div>
            <p>© {new Date().getFullYear()} Tanish Games. All rights reserved.</p>
            <p className="text-[11px] text-zinc-600 mt-1">
              All games hosted via iframe remain the intellectual property and copyright of their respective creators and owners.
            </p>
          </div>

          <button
            id="footer-back-to-top-btn"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-cyan-400" />
          </button>
        </div>

      </div>
    </footer>
  );
};
