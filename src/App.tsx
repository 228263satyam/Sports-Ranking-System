import React, { useState, useEffect } from 'react';
import { useDatabase } from './hooks/useDatabase';
import { PlayerCard } from './components/PlayerCard';
import { AddPlayerForm } from './components/AddPlayerForm';
import { AddMatchForm } from './components/AddMatchForm';
import { SearchFilters } from './components/SearchFilters';
import { RankingFormula } from './components/RankingFormula';
import { TrendAnalysis } from './components/TrendAnalysis';
import { Player, MatchResult, FilterOptions } from './types';
import { RankingEngine } from './utils/RankingEngine';
import { Trophy, Plus, BarChart3, Loader2, AlertCircle } from 'lucide-react';

function App() {
  const { players, loading, error, addPlayer, addMatch } = useDatabase();
  const [showAddPlayer, setShowAddPlayer] = useState(false);
  const [showAddMatch, setShowAddMatch] = useState<string | null>(null);
  const [showFormula, setShowFormula] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({
    sport: 'all',
    search: '',
    sortBy: 'ranking'
  });

  const rankingEngine = new RankingEngine();
  const rankedPlayers = loading ? [] : rankingEngine.calculateRankings(players);

  // Apply filters
  const filteredPlayers = rankedPlayers.filter(player => {
    const matchesSport = filters.sport === 'all' || player.sport === filters.sport;
    const matchesSearch = player.name.toLowerCase().includes(filters.search.toLowerCase());
    return matchesSport && matchesSearch;
  });

  // Sort players
  const sortedPlayers = [...filteredPlayers].sort((a, b) => {
    switch (filters.sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'sport':
        return a.sport.localeCompare(b.sport);
      case 'ranking':
      default:
        return (b.rankingScore || 0) - (a.rankingScore || 0);
    }
  });

  const handleAddPlayer = async (playerData: Omit<Player, 'id' | 'joinedDate' | 'matches'>) => {
    try {
      await addPlayer(playerData);
      setShowAddPlayer(false);
    } catch (err) {
      console.error('Failed to add player:', err);
    }
  };

  const handleAddMatch = async (playerId: string, matchData: Omit<MatchResult, 'id' | 'date'>) => {
    try {
      await addMatch(playerId, matchData);
      setShowAddMatch(null);
    } catch (err) {
      console.error('Failed to add match:', err);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-emerald-400 animate-spin mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Loading Sports Ranking System</h2>
          <p className="text-gray-400">Fetching player data from database...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center max-w-md">
          <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2 text-red-400">Database Error</h2>
          <p className="text-gray-400 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 rounded-lg font-medium transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Trophy className="w-8 h-8 text-yellow-400" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
              Sports Ranking System
            </h1>
            <Trophy className="w-8 h-8 text-yellow-400" />
          </div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Advanced player ranking system with comprehensive performance analysis,
            fitness tracking, and intelligent algorithms for fair cross-sport comparisons.
            <br />
            <span className="text-emerald-400 text-sm">✓ Connected to Supabase Database</span>
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 mb-8 justify-center">
          <button
            onClick={() => setShowAddPlayer(true)}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 px-6 py-3 rounded-lg font-medium transition-all duration-200 hover:scale-105"
          >
            <Plus className="w-5 h-5" />
            Add Player
          </button>
          <button
            onClick={() => setShowFormula(!showFormula)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-medium transition-all duration-200 hover:scale-105"
          >
            <BarChart3 className="w-5 h-5" />
            View Formula
          </button>
        </div>

        {/* Ranking Formula */}
        {showFormula && (
          <div className="mb-8">
            <RankingFormula onClose={() => setShowFormula(false)} />
          </div>
        )}

        {/* Trend Analysis */}
        <div className="mb-8">
          <TrendAnalysis players={rankedPlayers} />
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <SearchFilters filters={filters} onFiltersChange={setFilters} />
        </div>

        {/* Leaderboard */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-center mb-8">
            🏆 Leaderboard ({sortedPlayers.length} players)
          </h2>
          
          <div className="grid gap-6">
            {sortedPlayers.map((player, index) => (
              <PlayerCard
                key={player.id}
                player={player}
                rank={index + 1}
                onAddMatch={() => setShowAddMatch(player.id)}
              />
            ))}
          </div>

          {sortedPlayers.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <Trophy className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-xl">No players found matching your criteria.</p>
            </div>
          )}
        </div>

        {/* Modals */}
        {showAddPlayer && (
          <AddPlayerForm
            onSubmit={handleAddPlayer}
            onClose={() => setShowAddPlayer(false)}
          />
        )}

        {showAddMatch && (
          <AddMatchForm
            playerId={showAddMatch}
            player={players.find(p => p.id === showAddMatch)!}
            onSubmit={handleAddMatch}
            onClose={() => setShowAddMatch(null)}
          />
        )}
      </div>
    </div>
  );
}

export default App;