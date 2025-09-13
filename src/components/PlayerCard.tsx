import React from 'react';
import { Player } from '../types';
import { Trophy, TrendingUp, TrendingDown, Minus, Plus, Activity, Zap } from 'lucide-react';

interface PlayerCardProps {
  player: Player;
  rank: number;
  onAddMatch: () => void;
}

export function PlayerCard({ player, rank, onAddMatch }: PlayerCardProps) {
  const getRankColor = (rank: number) => {
    if (rank === 1) return 'text-yellow-400 bg-yellow-400/10';
    if (rank === 2) return 'text-gray-300 bg-gray-300/10';
    if (rank === 3) return 'text-amber-600 bg-amber-600/10';
    return 'text-gray-400 bg-gray-400/10';
  };

  const getRankIcon = (rank: number) => {
    if (rank <= 3) return <Trophy className="w-5 h-5" />;
    return null;
  };

  const getSportEmoji = (sport: string) => {
    return sport === 'cricket' ? '🏏' : '⚽';
  };

  const formatPerformanceStats = (stats: any, sport: string) => {
    if (sport === 'cricket') {
      return `${stats.runs.toLocaleString()} runs • ${stats.strikeRate.toFixed(1)} SR`;
    }
    return `${stats.goals} goals • ${stats.assists} assists`;
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-400';
    if (score >= 60) return 'text-blue-400';
    if (score >= 40) return 'text-orange-400';
    return 'text-red-400';
  };

  const breakdown = player.breakdown;
  const averageFitness = (
    player.fitnessScores.strength +
    player.fitnessScores.stamina +
    player.fitnessScores.agility +
    player.fitnessScores.speed +
    player.fitnessScores.endurance +
    player.fitnessScores.flexibility
  ) / 6;

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 hover:border-emerald-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className={`${getRankColor(rank)} rounded-full w-12 h-12 flex items-center justify-center font-bold text-lg`}>
            {getRankIcon(rank) || `#${rank}`}
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">{player.name}</h3>
            <p className="text-gray-400 flex items-center gap-2">
              {getSportEmoji(player.sport)}
              <span className="capitalize">{player.sport}</span>
              <span className="text-gray-500">•</span>
              <span>{player.matches.length} matches</span>
            </p>
          </div>
        </div>
        
        <div className="text-right">
          <div className={`text-2xl font-bold ${getScoreColor(player.rankingScore || 0)}`}>
            {(player.rankingScore || 0).toFixed(1)}
          </div>
          <div className="text-sm text-gray-400">Ranking Score</div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gray-700/50 rounded-lg p-3">
          <div className="text-emerald-400 text-sm font-medium mb-1">Performance</div>
          <div className="text-white font-bold">{breakdown?.performanceScore.toFixed(1) || 0}</div>
          <div className="w-full bg-gray-600 rounded-full h-2 mt-2">
            <div 
              className="bg-emerald-400 h-2 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, breakdown?.performanceScore || 0)}%` }}
            />
          </div>
        </div>

        <div className="bg-gray-700/50 rounded-lg p-3">
          <div className="text-blue-400 text-sm font-medium mb-1">Fitness</div>
          <div className="text-white font-bold">{breakdown?.fitnessScore.toFixed(1) || 0}</div>
          <div className="w-full bg-gray-600 rounded-full h-2 mt-2">
            <div 
              className="bg-blue-400 h-2 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, breakdown?.fitnessScore || 0)}%` }}
            />
          </div>
        </div>

        <div className="bg-gray-700/50 rounded-lg p-3">
          <div className="text-purple-400 text-sm font-medium mb-1">Consistency</div>
          <div className="text-white font-bold">{breakdown?.consistencyScore.toFixed(1) || 0}</div>
          <div className="w-full bg-gray-600 rounded-full h-2 mt-2">
            <div 
              className="bg-purple-400 h-2 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, breakdown?.consistencyScore || 0)}%` }}
            />
          </div>
        </div>

        <div className="bg-gray-700/50 rounded-lg p-3">
          <div className="text-orange-400 text-sm font-medium mb-1">Improvement</div>
          <div className="text-white font-bold">{breakdown?.improvementScore.toFixed(1) || 0}</div>
          <div className="w-full bg-gray-600 rounded-full h-2 mt-2">
            <div 
              className="bg-orange-400 h-2 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, breakdown?.improvementScore || 0)}%` }}
            />
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Career Stats:</span>
          <span className="text-white font-medium">
            {formatPerformanceStats(player.performanceStats, player.sport)}
          </span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Avg Fitness:</span>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-yellow-400" />
            <span className="text-white font-medium">{averageFitness.toFixed(1)}/10</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Confidence:</span>
          <span className="text-white font-medium">
            {((breakdown?.confidenceScore || 0) * 100).toFixed(0)}%
          </span>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-gray-700">
        <button
          onClick={onAddMatch}
          className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:scale-105"
        >
          <Plus className="w-4 h-4" />
          Add Match Result
        </button>
      </div>
    </div>
  );
}