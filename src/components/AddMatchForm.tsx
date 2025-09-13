import React, { useState } from 'react';
import { Player, MatchResult, FitnessScores, CricketStats, FootballStats } from '../types';
import { X, Activity, Trophy } from 'lucide-react';

interface AddMatchFormProps {
  playerId: string;
  player: Player;
  onSubmit: (playerId: string, match: Omit<MatchResult, 'id' | 'date'>) => void;
  onClose: () => void;
}

export function AddMatchForm({ playerId, player, onSubmit, onClose }: AddMatchFormProps) {
  const [performance, setPerformance] = useState(() => {
    if (player.sport === 'cricket') {
      return { runs: 0, strikeRate: 0 };
    } else {
      return { goals: 0, assists: 0 };
    }
  });
  
  const [fitness, setFitness] = useState<FitnessScores>({
    strength: player.fitnessScores.strength,
    stamina: player.fitnessScores.stamina,
    agility: player.fitnessScores.agility,
    speed: player.fitnessScores.speed,
    endurance: player.fitnessScores.endurance,
    flexibility: player.fitnessScores.flexibility
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(playerId, {
      performance,
      fitness
    });
  };

  const updateFitness = (key: keyof FitnessScores, value: number) => {
    setFitness(prev => ({ ...prev, [key]: Math.max(1, Math.min(10, value)) }));
  };

  const updatePerformance = (field: string, value: number) => {
    setPerformance(prev => ({ ...prev, [field]: Math.max(0, value) }));
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">Add Match Result</h2>
              <p className="text-gray-400">{player.name} - {player.sport}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Performance Stats */}
          <div className="bg-gray-700/50 rounded-lg p-4">
            <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-400" />
              Match Performance
            </h3>
            
            {player.sport === 'cricket' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Runs Scored
                  </label>
                  <input
                    type="number"
                    value={(performance as CricketStats).runs}
                    onChange={(e) => updatePerformance('runs', parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg text-white focus:outline-none focus:border-blue-500"
                    min="0"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Strike Rate
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={(performance as CricketStats).strikeRate}
                    onChange={(e) => updatePerformance('strikeRate', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg text-white focus:outline-none focus:border-blue-500"
                    min="0"
                    placeholder="0.00"
                  />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Goals Scored
                  </label>
                  <input
                    type="number"
                    value={(performance as FootballStats).goals}
                    onChange={(e) => updatePerformance('goals', parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg text-white focus:outline-none focus:border-blue-500"
                    min="0"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Assists
                  </label>
                  <input
                    type="number"
                    value={(performance as FootballStats).assists}
                    onChange={(e) => updatePerformance('assists', parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg text-white focus:outline-none focus:border-blue-500"
                    min="0"
                    placeholder="0"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Fitness Scores */}
          <div className="bg-gray-700/50 rounded-lg p-4">
            <h3 className="text-lg font-medium text-white mb-4">Post-Match Fitness Assessment (1-10)</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {Object.entries(fitness).map(([key, value]) => (
                <div key={key}>
                  <label className="block text-sm font-medium text-gray-300 mb-2 capitalize">
                    {key}
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={value}
                      onChange={(e) => updateFitness(key as keyof FitnessScores, parseInt(e.target.value) || 1)}
                      className="flex-1 px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg text-white focus:outline-none focus:border-blue-500"
                      min="1"
                      max="10"
                    />
                    <div className="w-16 bg-gray-600 rounded-full h-2">
                      <div 
                        className="bg-blue-400 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${value * 10}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Current vs Previous Comparison */}
          <div className="bg-gray-700/30 rounded-lg p-4">
            <h4 className="text-md font-medium text-gray-300 mb-3">Fitness Changes</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
              {Object.entries(fitness).map(([key, newValue]) => {
                const oldValue = player.fitnessScores[key as keyof FitnessScores];
                const change = newValue - oldValue;
                return (
                  <div key={key} className="flex justify-between">
                    <span className="text-gray-400 capitalize">{key}:</span>
                    <span className={`${change > 0 ? 'text-emerald-400' : change < 0 ? 'text-red-400' : 'text-gray-300'}`}>
                      {change > 0 ? '+' : ''}{change}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Submit */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
            >
              Add Match Result
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}