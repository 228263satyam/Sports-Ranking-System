import { Player, RankingBreakdown, CricketStats, FootballStats, MatchResult, TrendData } from '../types';

export class RankingEngine {
  // Weights for ranking components
  private readonly PERFORMANCE_WEIGHT = 0.40;
  private readonly FITNESS_WEIGHT = 0.30;
  private readonly CONSISTENCY_WEIGHT = 0.20;
  private readonly IMPROVEMENT_WEIGHT = 0.10;

  calculateRankings(players: Player[]): Player[] {
    return players.map(player => {
      const breakdown = this.calculatePlayerBreakdown(player, players);
      const rankingScore = this.calculateFinalScore(breakdown);
      
      return {
        ...player,
        rankingScore,
        breakdown
      };
    }).sort((a, b) => (b.rankingScore || 0) - (a.rankingScore || 0));
  }

  private calculatePlayerBreakdown(player: Player, allPlayers: Player[]): RankingBreakdown {
    const performanceScore = this.calculatePerformanceScore(player, allPlayers);
    const fitnessScore = this.calculateFitnessScore(player);
    const consistencyScore = this.calculateConsistencyScore(player);
    const improvementScore = this.calculateImprovementScore(player);
    const confidenceScore = this.calculateConfidenceScore(player);

    return {
      performanceScore,
      fitnessScore,
      consistencyScore,
      improvementScore,
      confidenceScore
    };
  }

  private calculatePerformanceScore(player: Player, allPlayers: Player[]): number {
    const sportPlayers = allPlayers.filter(p => p.sport === player.sport);
    
    if (player.sport === 'cricket') {
      const cricketStats = player.performanceStats as CricketStats;
      const avgRuns = this.calculateSportAverage(sportPlayers, 'runs');
      const avgStrikeRate = this.calculateSportAverage(sportPlayers, 'strikeRate');
      
      const runsScore = this.normalizeScore(cricketStats.runs, avgRuns, 0.6);
      const strikeRateScore = this.normalizeScore(cricketStats.strikeRate, avgStrikeRate, 0.4);
      
      return runsScore + strikeRateScore;
    } else {
      const footballStats = player.performanceStats as FootballStats;
      const avgGoals = this.calculateSportAverage(sportPlayers, 'goals');
      const avgAssists = this.calculateSportAverage(sportPlayers, 'assists');
      
      const goalsScore = this.normalizeScore(footballStats.goals, avgGoals, 0.7);
      const assistsScore = this.normalizeScore(footballStats.assists, avgAssists, 0.3);
      
      return goalsScore + assistsScore;
    }
  }

  private calculateFitnessScore(player: Player): number {
    const fitness = player.fitnessScores;
    const totalFitness = fitness.strength + fitness.stamina + fitness.agility + 
                        fitness.speed + fitness.endurance + fitness.flexibility;
    return (totalFitness / 60) * 100; // Normalize to 100
  }

  private calculateConsistencyScore(player: Player): number {
    if (player.matches.length < 2) return 50; // Default for new players

    // Calculate performance variance across matches
    const performances = player.matches.map(match => {
      if (player.sport === 'cricket') {
        const perf = match.performance as CricketStats;
        return perf.runs + (perf.strikeRate * 0.5); // Combined metric
      } else {
        const perf = match.performance as FootballStats;
        return perf.goals * 2 + perf.assists; // Combined metric
      }
    });

    const mean = performances.reduce((a, b) => a + b, 0) / performances.length;
    const variance = performances.reduce((sum, perf) => sum + Math.pow(perf - mean, 2), 0) / performances.length;
    const standardDeviation = Math.sqrt(variance);
    
    // Lower standard deviation = higher consistency
    const consistencyRatio = mean > 0 ? standardDeviation / mean : 1;
    return Math.max(0, (1 - consistencyRatio) * 100);
  }

  private calculateImprovementScore(player: Player): number {
    if (player.matches.length < 3) return 50; // Default for new players

    // Compare recent performance (last 3 matches) with earlier performance
    const recentMatches = player.matches.slice(-3);
    const earlierMatches = player.matches.slice(0, -3);
    
    if (earlierMatches.length === 0) return 50;

    const recentAvg = this.getAveragePerformance(recentMatches, player.sport);
    const earlierAvg = this.getAveragePerformance(earlierMatches, player.sport);
    
    const improvementRatio = earlierAvg > 0 ? (recentAvg - earlierAvg) / earlierAvg : 0;
    
    // Convert to 0-100 scale, with 50 being no improvement
    return Math.max(0, Math.min(100, 50 + (improvementRatio * 25)));
  }

  private calculateConfidenceScore(player: Player): number {
    // Confidence based on number of matches played
    const matchCount = player.matches.length;
    if (matchCount === 0) return 0.3;
    if (matchCount < 5) return 0.5 + (matchCount * 0.1);
    return 1.0; // Full confidence after 5+ matches
  }

  private calculateFinalScore(breakdown: RankingBreakdown): number {
    const weightedScore = 
      breakdown.performanceScore * this.PERFORMANCE_WEIGHT +
      breakdown.fitnessScore * this.FITNESS_WEIGHT +
      breakdown.consistencyScore * this.CONSISTENCY_WEIGHT +
      breakdown.improvementScore * this.IMPROVEMENT_WEIGHT;
    
    // Apply confidence multiplier
    return weightedScore * breakdown.confidenceScore;
  }

  private normalizeScore(value: number, average: number, weight: number): number {
    if (average === 0) return 50 * weight;
    
    const ratio = value / average;
    // Cap the ratio to prevent extreme scores
    const cappedRatio = Math.min(2, Math.max(0.1, ratio));
    return (cappedRatio / 2) * 100 * weight;
  }

  private calculateSportAverage(players: Player[], stat: string): number {
    if (players.length === 0) return 1;
    
    const total = players.reduce((sum, player) => {
      return sum + (player.performanceStats as any)[stat];
    }, 0);
    
    return total / players.length;
  }

  private getAveragePerformance(matches: MatchResult[], sport: string): number {
    if (matches.length === 0) return 0;
    
    const total = matches.reduce((sum, match) => {
      if (sport === 'cricket') {
        const perf = match.performance as CricketStats;
        return sum + perf.runs + (perf.strikeRate * 0.5);
      } else {
        const perf = match.performance as FootballStats;
        return sum + perf.goals * 2 + perf.assists;
      }
    }, 0);
    
    return total / matches.length;
  }

  calculateTrends(players: Player[]): TrendData[] {
    return players
      .filter(player => player.matches.length >= 3)
      .map(player => {
        const recent = player.matches.slice(-3);
        const earlier = player.matches.slice(0, -3);
        
        if (earlier.length === 0) {
          return {
            playerId: player.id,
            trend: 'stable' as const,
            changePercentage: 0
          };
        }

        const recentAvg = this.getAveragePerformance(recent, player.sport);
        const earlierAvg = this.getAveragePerformance(earlier, player.sport);
        
        const changePercentage = earlierAvg > 0 ? ((recentAvg - earlierAvg) / earlierAvg) * 100 : 0;
        
        let trend: 'improving' | 'declining' | 'stable';
        if (changePercentage > 5) trend = 'improving';
        else if (changePercentage < -5) trend = 'declining';
        else trend = 'stable';

        return {
          playerId: player.id,
          trend,
          changePercentage: Math.round(changePercentage)
        };
      });
  }
}