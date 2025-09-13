import React, { useState } from 'react';
import { Player, Sport, FitnessScores } from '../types';
import { X, User, Trophy } from 'lucide-react';

interface AddPlayerFormProps {
  onSubmit: (player: Omit<Player, 'id' | 'joinedDate' | 'matches'>) => void;
  onClose: () => void;
}

export function AddPlayerForm({ onSubmit, onClose }: AddPlayerFormProps) {
  const [name, setName] = useState('');
  const [sport, setSport] = useState<Sport>('cricket');
  const [performance, setPerformance] = useState({
    cricket: { runs: 0, strikeRate: 0 },
    football: { goals: 0, assists: 0 }
  });
  const [fitness, setFitness] = useState<FitnessScores>({
    strength: 5,
    stamina: 5,
    agility: 5,
    speed: 5,
    endurance: 5,
    flexibility: 5
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const playerData = {
      name: name.trim(),
      sport,
      performanceStats: performance[sport],
      fitnessScores: fitness
    };

    onSubmit(playerData);
  };

  const updateFitness = (key: keyof FitnessScores, value: number) => {
    setFitness(prev => ({ ...prev, [key]: Math.max(1, Math.min(10, value)) }));
  };

  const updatePerformance = (field: string, value: number) => {
    setPerformance(prev => ({
      ...prev,
      [sport]: { ...prev[sport], [field]: Math.max(0, value) }
    }));
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-600 rounded-lg">
              <User className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white">Add New Player</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Player Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                placeholder="Enter player name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Sport *
              </label>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setSport('cricket')}
                  className={`flex-1 p-3 rounded-lg border text-center transition-all ${
                    sport === 'cricket'
                      ? 'bg-emerald-600 border-emerald-500 text-white'
                      : 'bg-gray-700 border-gray-600 text-gray-300 hover:border-gray-500'
                  }`}
                >
                  🏏 Cricket
                </button>
                <button
                  type="button"
                  onClick={() => setSport('football')}
                  className={`flex-1 p-3 rounded-lg border text-center transition-all ${
                    sport === 'football'
                      ? 'bg-emerald-600 border-emerald-500 text-white'
                      : 'bg-gray-700 border-gray-600 text-gray-300 hover:border-gray-500'
                  }`}
                >
                  ⚽ Football
                </button>
              </div>
            </div>
          </div>

          {/* Performance Stats */}
          <div className="bg-gray-700/50 rounded-lg p-4">
            <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-400" />
              Career Performance Stats
            </h3>
            
            {sport === 'cricket' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Total Runs
                  </label>
                  <input
                    type="number"
                    value={performance.cricket.runs}
                    onChange={(e) => updatePerformance('runs', parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Strike Rate
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={performance.cricket.strikeRate}
                    onChange={(e) => updatePerformance('strikeRate', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                    min="0"
                  />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Total Goals
                  </label>
                  <input
                    type="number"
                    value={performance.football.goals}
                    onChange={(e) => updatePerformance('goals', parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Total Assists
                  </label>
                  <input
                    type="number"
                    value={performance.football.assists}
                    onChange={(e) => updatePerformance('assists', parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                    min="0"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Fitness Scores */}
          <div className="bg-gray-700/50 rounded-lg p-4">
            <h3 className="text-lg font-medium text-white mb-4">Fitness Scores (1-10)</h3>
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
                      className="flex-1 px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                      min="1"
                      max="10"
                    />
                    <div className="w-16 bg-gray-600 rounded-full h-2">
                      <div 
                        className="bg-emerald-400 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${value * 10}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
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
              className="flex-1 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium transition-colors"
            >
              Add Player
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}