import React from 'react';
import { Player } from '../types';
import { RankingEngine } from '../utils/RankingEngine';
import { TrendingUp, TrendingDown, Minus, BarChart3 } from 'lucide-react';

interface TrendAnalysisProps {
  players: Player[];
}

export function TrendAnalysis({ players }: TrendAnalysisProps) {
  const rankingEngine = new RankingEngine();
  const trends = rankingEngine.calculateTrends(players);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'improving':
        return <TrendingUp className="w-4 h-4 text-emerald-400" />;
      case 'declining':
        return <TrendingDown className="w-4 h-4 text-red-400" />;
      default:
        return <Minus className="w-4 h-4 text-gray-400" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'improving':
        return 'text-emerald-400 bg-emerald-400/10';
      case 'declining':
        return 'text-red-400 bg-red-400/10';
      default:
        return 'text-gray-400 bg-gray-400/10';
    }
  };

  const improvingPlayers = trends.filter(t => t.trend === 'improving').length;
  const decliningPlayers = trends.filter(t => t.trend === 'declining').length;
  const stablePlayers = trends.filter(t => t.trend === 'stable').length;

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <BarChart3 className="w-6 h-6 text-orange-400" />
        <h2 className="text-2xl font-bold text-white">Trend Analysis</h2>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-emerald-900/20 border border-emerald-700/50 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-emerald-400">{improvingPlayers}</div>
          <div className="text-sm text-emerald-300">Improving</div>
        </div>
        <div className="bg-gray-700/30 border border-gray-600 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-gray-300">{stablePlayers}</div>
          <div className="text-sm text-gray-400">Stable</div>
        </div>
        <div className="bg-red-900/20 border border-red-700/50 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-red-400">{decliningPlayers}</div>
          <div className="text-sm text-red-300">Declining</div>
        </div>
      </div>

      {/* Player Trends */}
      {trends.length > 0 ? (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-300 mb-3">Individual Trends</h3>
          <div className="grid gap-3">
            {trends
              .sort((a, b) => Math.abs(b.changePercentage) - Math.abs(a.changePercentage))
              .slice(0, 6)
              .map(trendData => {
                const player = players.find(p => p.id === trendData.playerId);
                if (!player) return null;

                return (
                  <div
                    key={trendData.playerId}
                    className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg border border-gray-600"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-full ${getTrendColor(trendData.trend)}`}>
                        {getTrendIcon(trendData.trend)}
                      </div>
                      <div>
                        <div className="font-medium text-white">{player.name}</div>
                        <div className="text-sm text-gray-400 capitalize">
                          {player.sport} • {trendData.trend}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`font-bold ${getTrendColor(trendData.trend).split(' ')[0]}`}>
                        {trendData.changePercentage > 0 ? '+' : ''}{trendData.changePercentage}%
                      </div>
                      <div className="text-xs text-gray-400">Change</div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      ) : (
        <div className="text-center py-8 text-gray-400">
          <BarChart3 className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>Not enough match data to show trends. Players need at least 3 matches.</p>
        </div>
      )}
    </div>
  );
}