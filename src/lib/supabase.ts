import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface DatabasePlayer {
  id: string;
  name: string;
  sport: 'cricket' | 'football';
  performance_stats: any;
  fitness_scores: any;
  joined_date: string;
  created_at: string;
  updated_at: string;
}

export interface DatabaseMatch {
  id: string;
  player_id: string;
  match_date: string;
  performance: any;
  fitness: any;
  created_at: string;
}