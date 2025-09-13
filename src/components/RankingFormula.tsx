import React from 'react';
import { X, Calculator, TrendingUp, Activity, Target, Zap } from 'lucide-react';

interface RankingFormulaProps {
  onClose: () => void;
}

export function RankingFormula({ onClose }: RankingFormulaProps) {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Calculator className="w-6 h-6 text-blue-400" />
          <h2 className="text-2xl font-bold text-white">Ranking Formula Explained</h2>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
        >
          <X className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      <div className="space-y-6">
        {/* Formula Overview */}
        <div className="bg-gray-700/50 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-white mb-3">Overall Formula</h3>
          <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm text-gray-300">
            <div className="text-emerald-400">Final Score = (</div>
            <div className="ml-4">
              <span className="text-blue-400">Performance × 40%</span> +<br />
              <span className="text-purple-400">Fitness × 30%</span> +<br />
              <span className="text-orange-400">Consistency × 20%</span> +<br />
              <span className="text-yellow-400">Improvement × 10%</span>
            </div>
            <div className="text-emerald-400">) × Confidence Factor</div>
          </div>
        </div>

        {/* Component Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Performance Score */}
          <div className="bg-gray-700/30 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <Target className="w-5 h-5 text-blue-400" />
              <h4 className="font-semibold text-white">Performance Score (40%)</h4>
            </div>
            <div className="space-y-2 text-sm text-gray-300">
              <p><strong>Cricket:</strong> Runs (60%) + Strike Rate (40%)</p>
              <p><strong>Football:</strong> Goals (70%) + Assists (30%)</p>
              <p className="text-xs text-gray-400 mt-2">
                Normalized against sport averages using z-score methodology
              </p>
            </div>
          </div>

          {/* Fitness Score */}
          <div className="bg-gray-700/30 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-5 h-5 text-purple-400" />
              <h4 className="font-semibold text-white">Fitness Score (30%)</h4>
            </div>
            <div className="space-y-2 text-sm text-gray-300">
              <p>Average of 6 fitness attributes:</p>
              <div className="grid grid-cols-2 gap-1 text-xs">
                <span>• Strength</span>
                <span>• Stamina</span>
                <span>• Agility</span>
                <span>• Speed</span>
                <span>• Endurance</span>
                <span>• Flexibility</span>
              </div>
              <p className="text-xs text-gray-400 mt-2">
                Updated with weighted average from match results
              </p>
            </div>
          </div>

          {/* Consistency Score */}
          <div className="bg-gray-700/30 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <Activity className="w-5 h-5 text-orange-400" />
              <h4 className="font-semibold text-white">Consistency Score (20%)</h4>
            </div>
            <div className="space-y-2 text-sm text-gray-300">
              <p>Measures performance stability across matches</p>
              <p>Lower standard deviation = higher score</p>
              <p className="text-xs text-gray-400 mt-2">
                New players (≤2 matches) get default 50% score
              </p>
            </div>
          </div>

          {/* Improvement Score */}
          <div className="bg-gray-700/30 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-5 h-5 text-yellow-400" />
              <h4 className="font-semibold text-white">Improvement Score (10%)</h4>
            </div>
            <div className="space-y-2 text-sm text-gray-300">
              <p>Compares recent 3 matches vs earlier matches</p>
              <p>50% = no change, {'>'}50% = improvement</p>
              <p className="text-xs text-gray-400 mt-2">
                Encourages continued growth and rewards upward trends
              </p>
            </div>
          </div>
        </div>

        {/* Edge Cases */}
        <div className="bg-gray-700/50 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-white mb-3">Edge Case Handling</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-300">
            <div>
              <h5 className="font-medium text-emerald-400 mb-2">New Players</h5>
              <p>Confidence factor starts at 30% and increases with each match (max 100% after 5 matches)</p>
            </div>
            <div>
              <h5 className="font-medium text-blue-400 mb-2">Fitness Drops</h5>
              <p>Gradual adjustment using weighted averages (20% new data weight) prevents sudden ranking crashes</p>
            </div>
            <div>
              <h5 className="font-medium text-purple-400 mb-2">Tie Breaking</h5>
              <p>Same ranking scores are broken by: 1) Consistency, 2) Recent performance, 3) Total matches</p>
            </div>
          </div>
        </div>

        {/* Normalization Strategy */}
        <div className="bg-blue-900/20 border border-blue-700/50 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-blue-300 mb-3">Cross-Sport Fairness</h3>
          <p className="text-gray-300 text-sm">
            All metrics are normalized within each sport using statistical methods, then converted to a 0-100 scale. 
            This ensures cricketers and footballers can be fairly compared despite having completely different performance metrics.
            The formula accounts for sport-specific distributions and prevents any single metric from dominating the rankings.
          </p>
        </div>
      </div>
    </div>
  );
}