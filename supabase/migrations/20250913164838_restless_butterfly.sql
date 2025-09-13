/*
  # Sports Ranking System Database Schema

  1. New Tables
    - `players`
      - `id` (uuid, primary key)
      - `name` (text, not null)
      - `sport` (text, not null - cricket or football)
      - `performance_stats` (jsonb, not null - runs/strikeRate or goals/assists)
      - `fitness_scores` (jsonb, not null - strength, stamina, agility, speed, endurance, flexibility)
      - `joined_date` (timestamptz, default now())
      - `created_at` (timestamptz, default now())
      - `updated_at` (timestamptz, default now())
    
    - `matches`
      - `id` (uuid, primary key)
      - `player_id` (uuid, foreign key to players)
      - `match_date` (timestamptz, default now())
      - `performance` (jsonb, not null - match-specific performance stats)
      - `fitness` (jsonb, not null - post-match fitness scores)
      - `created_at` (timestamptz, default now())

  2. Security
    - Enable RLS on both tables
    - Add policies for public read access (since this is a demo app)
    - Add policies for public write access (for adding players and matches)

  3. Indexes
    - Index on player_id for matches table
    - Index on sport for players table
    - Index on match_date for matches table
*/

-- Create players table
CREATE TABLE IF NOT EXISTS players (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  sport text NOT NULL CHECK (sport IN ('cricket', 'football')),
  performance_stats jsonb NOT NULL DEFAULT '{}',
  fitness_scores jsonb NOT NULL DEFAULT '{}',
  joined_date timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create matches table
CREATE TABLE IF NOT EXISTS matches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  player_id uuid NOT NULL REFERENCES players(id) ON DELETE CASCADE,
  match_date timestamptz DEFAULT now(),
  performance jsonb NOT NULL DEFAULT '{}',
  fitness jsonb NOT NULL DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE players ENABLE ROW LEVEL SECURITY;
ALTER TABLE matches ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (demo app)
CREATE POLICY "Allow public read access on players"
  ON players
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public insert on players"
  ON players
  FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Allow public update on players"
  ON players
  FOR UPDATE
  TO public
  USING (true);

CREATE POLICY "Allow public read access on matches"
  ON matches
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public insert on matches"
  ON matches
  FOR INSERT
  TO public
  WITH CHECK (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_matches_player_id ON matches(player_id);
CREATE INDEX IF NOT EXISTS idx_players_sport ON players(sport);
CREATE INDEX IF NOT EXISTS idx_matches_date ON matches(match_date DESC);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_players_updated_at
  BEFORE UPDATE ON players
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data
INSERT INTO players (name, sport, performance_stats, fitness_scores, joined_date) VALUES
(
  'Virat Kohli',
  'cricket',
  '{"runs": 12000, "strikeRate": 93.17}',
  '{"strength": 9, "stamina": 10, "agility": 8, "speed": 7, "endurance": 9, "flexibility": 6}',
  '2023-01-01'
),
(
  'Lionel Messi',
  'football',
  '{"goals": 800, "assists": 350}',
  '{"strength": 7, "stamina": 9, "agility": 10, "speed": 8, "endurance": 9, "flexibility": 8}',
  '2023-01-01'
),
(
  'MS Dhoni',
  'cricket',
  '{"runs": 10773, "strikeRate": 87.56}',
  '{"strength": 8, "stamina": 9, "agility": 7, "speed": 6, "endurance": 10, "flexibility": 7}',
  '2023-01-01'
),
(
  'Cristiano Ronaldo',
  'football',
  '{"goals": 850, "assists": 230}',
  '{"strength": 10, "stamina": 9, "agility": 8, "speed": 9, "endurance": 10, "flexibility": 7}',
  '2023-01-01'
),
(
  'Rohit Sharma',
  'cricket',
  '{"runs": 9205, "strikeRate": 88.90}',
  '{"strength": 7, "stamina": 8, "agility": 7, "speed": 6, "endurance": 8, "flexibility": 6}',
  '2023-01-01'
),
(
  'Neymar Jr',
  'football',
  '{"goals": 400, "assists": 250}',
  '{"strength": 6, "stamina": 8, "agility": 10, "speed": 9, "endurance": 7, "flexibility": 9}',
  '2023-01-01'
);

-- Insert sample matches for some players
DO $$
DECLARE
  virat_id uuid;
  messi_id uuid;
  dhoni_id uuid;
  ronaldo_id uuid;
  rohit_id uuid;
  neymar_id uuid;
BEGIN
  -- Get player IDs
  SELECT id INTO virat_id FROM players WHERE name = 'Virat Kohli';
  SELECT id INTO messi_id FROM players WHERE name = 'Lionel Messi';
  SELECT id INTO dhoni_id FROM players WHERE name = 'MS Dhoni';
  SELECT id INTO ronaldo_id FROM players WHERE name = 'Cristiano Ronaldo';
  SELECT id INTO rohit_id FROM players WHERE name = 'Rohit Sharma';
  SELECT id INTO neymar_id FROM players WHERE name = 'Neymar Jr';

  -- Insert sample matches
  INSERT INTO matches (player_id, match_date, performance, fitness) VALUES
  (virat_id, '2024-01-15', '{"runs": 89, "strikeRate": 95.7}', '{"strength": 9, "stamina": 10, "agility": 8, "speed": 7, "endurance": 9, "flexibility": 6}'),
  (virat_id, '2024-01-20', '{"runs": 67, "strikeRate": 91.8}', '{"strength": 9, "stamina": 10, "agility": 8, "speed": 7, "endurance": 9, "flexibility": 6}'),
  (messi_id, '2024-01-12', '{"goals": 2, "assists": 1}', '{"strength": 7, "stamina": 9, "agility": 10, "speed": 8, "endurance": 9, "flexibility": 8}'),
  (dhoni_id, '2024-01-10', '{"runs": 45, "strikeRate": 88.2}', '{"strength": 8, "stamina": 9, "agility": 7, "speed": 6, "endurance": 10, "flexibility": 7}'),
  (ronaldo_id, '2024-01-14', '{"goals": 1, "assists": 0}', '{"strength": 10, "stamina": 9, "agility": 8, "speed": 9, "endurance": 10, "flexibility": 7}'),
  (rohit_id, '2024-01-16', '{"runs": 78, "strikeRate": 92.1}', '{"strength": 7, "stamina": 8, "agility": 7, "speed": 6, "endurance": 8, "flexibility": 6}'),
  (neymar_id, '2024-01-13', '{"goals": 1, "assists": 2}', '{"strength": 6, "stamina": 8, "agility": 10, "speed": 9, "endurance": 7, "flexibility": 9}');
END $$;