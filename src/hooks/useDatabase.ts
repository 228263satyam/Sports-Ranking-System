import { useState, useEffect } from 'react';
import { supabase, DatabasePlayer, DatabaseMatch } from '../lib/supabase';
import { Player, MatchResult, FitnessScores, PerformanceStats } from '../types';

export function useDatabase() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Convert database player to app player format
  const convertDatabasePlayer = (dbPlayer: DatabasePlayer, matches: DatabaseMatch[]): Player => {
    const playerMatches: MatchResult[] = matches
      .filter(match => match.player_id === dbPlayer.id)
      .map(match => ({
        id: match.id,
        date: new Date(match.match_date),
        performance: match.performance,
        fitness: match.fitness
      }))
      .sort((a, b) => a.date.getTime() - b.date.getTime());

    return {
      id: dbPlayer.id,
      name: dbPlayer.name,
      sport: dbPlayer.sport,
      performanceStats: dbPlayer.performance_stats,
      fitnessScores: dbPlayer.fitness_scores,
      matches: playerMatches,
      joinedDate: new Date(dbPlayer.joined_date)
    };
  };

  // Load players and matches from database
  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch players
      const { data: playersData, error: playersError } = await supabase
        .from('players')
        .select('*')
        .order('created_at', { ascending: true });

      if (playersError) throw playersError;

      // Fetch all matches
      const { data: matchesData, error: matchesError } = await supabase
        .from('matches')
        .select('*')
        .order('match_date', { ascending: true });

      if (matchesError) throw matchesError;

      // Convert and combine data
      const convertedPlayers = (playersData || []).map(dbPlayer => 
        convertDatabasePlayer(dbPlayer, matchesData || [])
      );

      setPlayers(convertedPlayers);
    } catch (err) {
      console.error('Error loading data:', err);
      setError(err instanceof Error ? err.message : 'Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  // Add new player
  const addPlayer = async (playerData: Omit<Player, 'id' | 'joinedDate' | 'matches'>) => {
    try {
      const { data, error } = await supabase
        .from('players')
        .insert({
          name: playerData.name,
          sport: playerData.sport,
          performance_stats: playerData.performanceStats,
          fitness_scores: playerData.fitnessScores
        })
        .select()
        .single();

      if (error) throw error;

      // Reload data to get the new player
      await loadData();
      return data;
    } catch (err) {
      console.error('Error adding player:', err);
      setError(err instanceof Error ? err.message : 'Failed to add player');
      throw err;
    }
  };

  // Add match result
  const addMatch = async (playerId: string, matchData: Omit<MatchResult, 'id' | 'date'>) => {
    try {
      // Insert the match
      const { data: matchResult, error: matchError } = await supabase
        .from('matches')
        .insert({
          player_id: playerId,
          performance: matchData.performance,
          fitness: matchData.fitness
        })
        .select()
        .single();

      if (matchError) throw matchError;

      // Find the current player
      const currentPlayer = players.find(p => p.id === playerId);
      if (!currentPlayer) throw new Error('Player not found');

      // Calculate updated performance stats
      let updatedPerformanceStats: PerformanceStats;
      if (currentPlayer.sport === 'cricket') {
        const currentStats = currentPlayer.performanceStats as any;
        const matchPerf = matchData.performance as any;
        updatedPerformanceStats = {
          runs: currentStats.runs + matchPerf.runs,
          strikeRate: ((currentStats.strikeRate * currentPlayer.matches.length) + matchPerf.strikeRate) / (currentPlayer.matches.length + 1)
        };
      } else {
        const currentStats = currentPlayer.performanceStats as any;
        const matchPerf = matchData.performance as any;
        updatedPerformanceStats = {
          goals: currentStats.goals + matchPerf.goals,
          assists: currentStats.assists + matchPerf.assists
        };
      }

      // Calculate updated fitness scores (weighted average)
      const weight = 0.2; // 20% weight for new fitness data
      const updatedFitnessScores: FitnessScores = {
        strength: Math.round((currentPlayer.fitnessScores.strength * (1 - weight)) + (matchData.fitness.strength * weight)),
        stamina: Math.round((currentPlayer.fitnessScores.stamina * (1 - weight)) + (matchData.fitness.stamina * weight)),
        agility: Math.round((currentPlayer.fitnessScores.agility * (1 - weight)) + (matchData.fitness.agility * weight)),
        speed: Math.round((currentPlayer.fitnessScores.speed * (1 - weight)) + (matchData.fitness.speed * weight)),
        endurance: Math.round((currentPlayer.fitnessScores.endurance * (1 - weight)) + (matchData.fitness.endurance * weight)),
        flexibility: Math.round((currentPlayer.fitnessScores.flexibility * (1 - weight)) + (matchData.fitness.flexibility * weight))
      };

      // Update player's cumulative stats
      const { error: updateError } = await supabase
        .from('players')
        .update({
          performance_stats: updatedPerformanceStats,
          fitness_scores: updatedFitnessScores
        })
        .eq('id', playerId);

      if (updateError) throw updateError;

      // Reload data to get updated information
      await loadData();
      return matchResult;
    } catch (err) {
      console.error('Error adding match:', err);
      setError(err instanceof Error ? err.message : 'Failed to add match');
      throw err;
    }
  };

  // Load data on mount
  useEffect(() => {
    loadData();
  }, []);

  return {
    players,
    loading,
    error,
    addPlayer,
    addMatch,
    refreshData: loadData
  };
}