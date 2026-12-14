-- Create accounts table first (for users without projects yet)
create table accounts (
  id uuid primary key default uuid_generate_v4(),
  clerk_user_id text not null unique,
  plan text not null default 'free' check (plan in ('free', 'pro')),
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Create projects table
create table projects (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  owner_id uuid references accounts(id) not null,
  public_key text not null unique,
  config jsonb not null default '{"primary_color": "#3b82f6", "position": "bottom-right", "theme": "light"}',
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Create conversations table
create table conversations (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid references projects(id) not null,
  visitor_id text not null,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Create knowledge table
create table knowledge (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid references projects(id) not null,
  name text not null,
  type text not null check (type in ('text', 'pdf', 'md', 'txt')),
  url text not null,
  size bigint not null,
  created_at timestamp with time zone default now()
);

-- Create indexes for better query performance
create index idx_projects_owner_id on projects(owner_id);
create index idx_projects_private_key on projects(public_key);
create index idx_conversations_project_id on conversations(project_id);
create index idx_conversations_visitor_id on conversations(visitor_id);
create index idx_knowledge_project_id on knowledge(project_id);

-- Row Level Security policies
alter table accounts enable row level security;
alter table projects enable row level security;
alter table conversations enable row level security;
alter table knowledge enable row level security;

-- Accounts RLS policies
create policy "Allow owner to read own account" on accounts
  for select using (auth.uid() = clerk_user_id);

create policy "Allow owner to update own account" on accounts
  for update using (auth.uid() = clerk_user_id);

-- Projects RLS policies
create policy "Allow owner to read project" on projects
  for select using (auth.uid() = owner_id);

create policy "Allow owner to insert project" on projects
  for insert with check (auth.uid() = owner_id);

create policy "Allow owner to update project" on projects
  for update using (auth.uid() = owner_id);

create policy "Allow owner to delete project" on projects
  for delete using (auth.uid() = owner_id);

-- Public key lookup policy (for widget to find projects)
create policy "Allow public key lookup" on projects
  for select using (true);

-- Conversations RLS policies
create policy "Allow owner to read conversation through project" on conversations
  for select using (
    auth.uid() is not null and
    (select owner_id from projects where id = project_id) = auth.uid()
  );

create policy "Allow owner to insert conversation through project" on conversations
  for insert with check (
    auth.uid() is not null and
    (select owner_id from projects where id = project_id) = auth.uid()
  );

-- Knowledge RLS policies
create policy "Allow owner to read knowledge through project" on knowledge
  for select using (
    auth.uid() is not null and
    (select owner_id from projects where id = project_id) = auth.uid()
  );

create policy "Allow owner to insert knowledge through project" on knowledge
  for insert with check (
    auth.uid() is not null and
    (select owner_id from projects where id = project_id) = auth.uid()
  );

-- Grants
grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage, select on sequence accounts_id_seq to authenticated;
grant usage, select on sequence projects_id_seq to authenticated;
grant usage, select on sequence conversations_id_seq to authenticated;
grant usage, select on sequence knowledge_id_seq to authenticated;