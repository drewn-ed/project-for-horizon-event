# MVP Data Model

Start small. Do not create every future table on day one.

Supabase already has `auth.users`, so the app should usually create a `profiles` table linked to `auth.users`, not a separate standalone `users` table.

## Phase 1 Tables

```sql
profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text,
  timezone text default 'Europe/Prague',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
)
```

## Phase 2 Tables

```sql
daily_tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  notes text,
  status text not null default 'todo',
  priority text not null default 'medium',
  task_date date not null default current_date,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
)

projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  slug text not null,
  description text,
  status text not null default 'active',
  category text,
  color text,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(user_id, slug)
)

project_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid not null references projects(id) on delete cascade,
  content text not null,
  log_type text not null default 'note',
  created_at timestamptz default now()
)
```

## Phase 3 Tables

```sql
habits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  frequency text not null default 'daily',
  color text,
  active boolean not null default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
)

habit_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  habit_id uuid not null references habits(id) on delete cascade,
  log_date date not null default current_date,
  completed boolean not null default true,
  notes text,
  created_at timestamptz default now(),
  unique(habit_id, log_date)
)

sleep_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  sleep_date date not null default current_date,
  duration_hours numeric,
  quality int,
  notes text,
  created_at timestamptz default now()
)
```

## Phase 4 Tables

```sql
finance_accounts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  account_type text not null default 'cash',
  currency text not null default 'CZK',
  balance numeric not null default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
)

transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  account_id uuid references finance_accounts(id) on delete set null,
  amount numeric not null,
  transaction_type text not null,
  category text,
  description text,
  transaction_date date not null default current_date,
  created_at timestamptz default now()
)
```

## RLS Rule Pattern

Every user-owned table should have Row Level Security enabled.

Policy pattern:

```sql
create policy "Users can manage own rows"
on table_name
for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);
```

For `profiles`, use `auth.uid() = id`.

## Later Tables

Add these only when building the feature:

- workout_sets
- nutrition_entries
- supplements
- learning_topics
- learning_entries
- goals
- subscriptions
- ai_conversations
- ai_messages
- ai_insights
- user_context

