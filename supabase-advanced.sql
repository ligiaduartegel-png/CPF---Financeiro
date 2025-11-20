-- Create accounts table
create table accounts (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users not null,
  name text not null,
  type text not null check (type in ('checking', 'savings', 'investment', 'cash')),
  balance decimal(12,2) default 0,
  color text default '#3b82f6',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create credit_cards table
create table credit_cards (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users not null,
  name text not null,
  limit_amount decimal(12,2) not null,
  current_bill decimal(12,2) default 0,
  closing_day integer not null check (closing_day between 1 and 31),
  due_day integer not null check (due_day between 1 and 31),
  color text default '#8b5cf6',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Add foreign keys to transactions table
alter table transactions 
add column account_id uuid references accounts(id),
add column card_id uuid references credit_cards(id);

-- Enable RLS
alter table accounts enable row level security;
alter table credit_cards enable row level security;

-- Create policies for accounts
create policy "Users can view their own accounts"
  on accounts for select
  using (auth.uid() = user_id);

create policy "Users can insert their own accounts"
  on accounts for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own accounts"
  on accounts for update
  using (auth.uid() = user_id);

create policy "Users can delete their own accounts"
  on accounts for delete
  using (auth.uid() = user_id);

-- Create policies for credit_cards
create policy "Users can view their own credit cards"
  on credit_cards for select
  using (auth.uid() = user_id);

create policy "Users can insert their own credit cards"
  on credit_cards for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own credit cards"
  on credit_cards for update
  using (auth.uid() = user_id);

create policy "Users can delete their own credit cards"
  on credit_cards for delete
  using (auth.uid() = user_id);

-- Create indexes
create index accounts_user_id_idx on accounts(user_id);
create index credit_cards_user_id_idx on credit_cards(user_id);
