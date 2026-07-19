create table players (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  handle text not null,
  created_at timestamptz default now()
);

create table sessions (
  id uuid primary key default gen_random_uuid(),
  player_id uuid references players(id),
  scenario_id text not null,
  status text default 'active',  -- active | resigned | impeached | term_complete
  started_at timestamptz default now(),
  ended_at timestamptz
);

create table game_states (
  id uuid primary key default gen_random_uuid(),
  session_id uuid references sessions(id),
  turn_number integer not null,
  state jsonb not null,
  created_at timestamptz default now()
);

create table messages (
  id uuid primary key default gen_random_uuid(),
  session_id uuid references sessions(id),
  role text not null,
  content text not null,
  turn_number integer not null,
  created_at timestamptz default now()
);
