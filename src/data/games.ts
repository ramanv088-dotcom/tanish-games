import { Game } from '../types';

export const GAMES_DATA: Game[] = [
  {
    id: 'maze-escape',
    title: 'Maze Escape',
    url: 'https://maze-escape-chi.vercel.app/',
    category: 'Puzzle',
    shortDescription: 'Navigate intricate labyrinths, unlock pathways, and escape before time runs out.',
    detailedDescription: 'Challenge your spatial awareness in Maze Escape! Navigate winding corridors, gather key items, avoid dead ends, and find the exit portal in increasingly complex maze environments.',
    controls: ['Arrow Keys / WASD to Move', 'Touch Swipe on Mobile', 'Space to Sprint/Action'],
    tags: ['Maze', '3D', 'Strategy', 'Escape'],
    isFeatured: true,
    badge: 'Featured #1',
    accentColor: 'from-cyan-500 via-teal-400 to-emerald-500',
    iconName: 'Compass'
  },
  {
    id: 'restaurant-rush',
    title: 'Restaurant Rush',
    url: 'https://restaurant-rush.vercel.app/',
    category: 'Casual',
    shortDescription: 'Serve hungry guests rapidly, cook delicious orders, and manage kitchen workflow.',
    detailedDescription: 'Test your multi-tasking and speed in Restaurant Rush! Take customer orders, cook meals with precision, deliver dishes hot, and keep your restaurant line moving without delay.',
    controls: ['Click / Tap Ingredients', 'Drag Dishes to Customers', 'Tap Station to Upgrade'],
    tags: ['Cooking', 'Time Management', 'Casual', 'Fast-Paced'],
    badge: 'Hot Game',
    accentColor: 'from-amber-500 via-orange-500 to-red-500',
    iconName: 'Utensils'
  },
  {
    id: 'connect-blast',
    title: 'Connect Blast',
    url: 'https://connect-blast.vercel.app/',
    category: 'Puzzle',
    shortDescription: 'Link identical energetic blocks to unleash explosive high-scoring chain reactions.',
    detailedDescription: 'Match, drag, and blast your way through dynamic puzzle grids! Connect blocks of matching colors to clear rows, trigger powerful cascade explosions, and hit top scores.',
    controls: ['Click & Drag to Connect', 'Touch Drag on Mobile', 'Double Tap to Bomb'],
    tags: ['Match 3', 'Blast', 'Puzzle', 'Logic'],
    badge: 'Popular',
    accentColor: 'from-purple-500 via-fuchsia-500 to-pink-500',
    iconName: 'Zap'
  },
  {
    id: 'shadow-escape',
    title: 'Shadow Escape',
    url: 'https://shadow-escape-inky.vercel.app/',
    category: 'Action',
    shortDescription: 'Sneak through dark obstacle courses, evade security patrols, and slip away.',
    detailedDescription: 'Immerse yourself in stealth and agility! Maneuver through shadowy chambers, stay out of spotlight sightlines, disable security lasers, and make a clean getaway.',
    controls: ['WASD / Arrow Keys', 'Shift to Crouch/Sneak', 'Space to Jump'],
    tags: ['Stealth', 'Action', 'Platformer', 'Dark'],
    badge: 'Action Pick',
    accentColor: 'from-indigo-600 via-purple-600 to-slate-900',
    iconName: 'EyeOff'
  },
  {
    id: 'tic-tac-toe-royale',
    title: 'Tic Tac Toe Royale',
    url: 'https://tic-tac-toe-royale-five.vercel.app/',
    category: 'Strategy',
    shortDescription: 'Elevated grid battle with modern neon graphics and fast tactical turns.',
    detailedDescription: 'Experience Tic Tac Toe like never before! Battle smart AI or play locally with friends on sleek glowing board setups featuring multi-size grids and tactical power-ups.',
    controls: ['Click / Tap Cell', 'Select Game Mode from Menu'],
    tags: ['Board', 'Strategy', 'Classic', 'Quick Play'],
    badge: 'Classic',
    accentColor: 'from-cyan-400 via-blue-500 to-indigo-600',
    iconName: 'Grid'
  },
  {
    id: 'parking-puzzle',
    title: 'Parking Puzzle',
    url: 'https://parking-puzzle-game.vercel.app/',
    category: 'Puzzle',
    shortDescription: 'Slide cars strategically out of congested parking lots to clear the exit path.',
    detailedDescription: 'Solve spatial traffic jams in Parking Puzzle! Slide blocking sedans, trucks, and sports cars back and forth to clear a straight exit route for your yellow vehicle.',
    controls: ['Click & Drag Vehicle', 'Touch Drag on Mobile Screen'],
    tags: ['Car', 'Unblock', 'Logic', 'Brain Teaser'],
    badge: 'Brain Teaser',
    accentColor: 'from-emerald-400 via-teal-500 to-cyan-600',
    iconName: 'Car'
  },
  {
    id: 'sort-liquid-puzzle',
    title: 'Sort Liquid Puzzle',
    url: 'https://sort-liquid-puzzle.vercel.app/',
    category: 'Puzzle',
    shortDescription: 'Pour colored liquids between glass tubes until every tube holds a single color.',
    detailedDescription: 'A satisfying logic challenge! Tap tubes to pour top water layers into matching colors until all test tubes are neatly sorted into monochrome columns.',
    controls: ['Tap Tube to Select', 'Tap Target Tube to Pour', 'Undo Button for Backtrack'],
    tags: ['Liquid Sort', 'Color Puzzle', 'Relaxing', 'Mind'],
    badge: 'Relaxing',
    accentColor: 'from-sky-400 via-indigo-500 to-purple-500',
    iconName: 'Droplets'
  },
  {
    id: 'color-rush',
    title: 'Color Rush',
    url: 'https://color-rush-idsf.vercel.app/',
    category: 'Arcade',
    shortDescription: 'Test your reflexes in a high-speed sprint matching incoming color barriers.',
    detailedDescription: 'Speed up your reaction time! Dash through high-octane color shifts where you must match your runner color with incoming gates before impact.',
    controls: ['Click / Tap to Change Color', 'Spacebar to Swap Color'],
    tags: ['Reflex', 'Arcade', 'High Speed', 'Colors'],
    badge: 'Reflex Test',
    accentColor: 'from-rose-500 via-pink-500 to-yellow-400',
    iconName: 'Sparkles'
  }
];
