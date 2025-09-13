export type Sport = 'cricket' | 'football';

export interface CricketStats {
  runs: number;
  strikeRate: number;
}

export interface FootballStats {
  goals: number;
  assists: number;
}

export type PerformanceStats = CricketStats | FootballStats;

export interface FitnessScores {
  strength: number;
  stamina: number;
  agility: number;
  speed: number;
  endurance: number;
  flexibility: number;
}

export interface MatchResult {
  id: string;
  date: Date;
  performance: PerformanceStats;
  fitness: FitnessScores;
}

export interface Player {
  id: string;
  name: string;
  sport: Sport;
  performanceStats: PerformanceStats;
  fitnessScores: FitnessScores;
  matches: MatchResult[];
  joinedDate: Date;
  rankingScore?: number;
  breakdown?: RankingBreakdown;
}

export interface RankingBreakdown {
  performanceScore: number;
  fitnessScore: number;
  consistencyScore: number;
  improvementScore: number;
  confidenceScore: number;
}

export interface FilterOptions {
  sport: Sport | 'all';
  search: string;
  sortBy: 'ranking' | 'name' | 'sport';
}

export interface TrendData {
  playerId: string;
  trend: 'improving' | 'declining' | 'stable';
  changePercentage: number;
}