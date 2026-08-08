export interface Game {
  id: string;
  title: string;
  url: string;
  category: 'Puzzle' | 'Action' | 'Casual' | 'Strategy' | 'Arcade';
  shortDescription: string;
  detailedDescription: string;
  controls: string[];
  tags: string[];
  isFeatured?: boolean;
  accentColor: string; // e.g. 'from-cyan-500 to-blue-600'
  badge?: string;
  iconName: string;
}

export type CategoryFilter = 'All' | 'Puzzle' | 'Action' | 'Casual' | 'Strategy' | 'Arcade';
