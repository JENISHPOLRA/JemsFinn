-- Run once in the NEW Supabase project, before creating the user.
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  type text not null check (type in ('income','expense')),
  color text default '#7BA7E8',
  icon text,
  created_at timestamptz default now(),
  unique (user_id, name, type)
);

create table public.payment_accounts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  bank_name text,
  account_type text default 'bank',
  opening_balance numeric(14,2) default 0,
  is_active boolean default true,
  created_at timestamptz default now()
);

create table public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  transaction_date timestamptz not null,
  merchant text not null,
  amount numeric(14,2) not null check (amount > 0),
  type text not null check (type in ('income','expense')),
  category_id uuid references public.categories(id) on delete set null,
  payment_account_id uuid references public.payment_accounts(id) on delete set null,
  payment_method text,
  bank text,
  reference text,
  source text not null default 'manual' check (source in ('manual','gmail','csv')),
  status text not null default 'confirmed' check (status in ('confirmed','review')),
  external_id text,
  notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create unique index transactions_external_id_unique
  on public.transactions (user_id, source, external_id) where external_id is not null;
create index transactions_user_date_idx on public.transactions (user_id, transaction_date desc);
create index transactions_user_category_idx on public.transactions (user_id, category_id);

create table public.import_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  source text not null,
  file_name text,
  total_records integer default 0,
  successful_records integer default 0,
  failed_records integer default 0,
  status text default 'completed',
  created_at timestamptz default now()
);

create table public.initial_balance_settings (
  user_id uuid primary key references auth.users(id) on delete cascade,
  starting_balance numeric(12,2) not null default 0,
  created_at timestamptz not null default now()
);

create table public.monthly_balances (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  month_start date not null,
  opening_balance numeric(12,2) not null default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  monthly_saving numeric(12,2),
  finalized_at timestamptz,
  unique (user_id, month_start)
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  currency text not null default 'INR',
  timezone text not null default 'Asia/Kolkata',
  created_at timestamptz default now()
);

-- Row level security
alter table public.categories enable row level security;
alter table public.payment_accounts enable row level security;
alter table public.transactions enable row level security;
alter table public.import_logs enable row level security;
alter table public.initial_balance_settings enable row level security;
alter table public.monthly_balances enable row level security;
alter table public.profiles enable row level security;

create policy "Users manage own categories" on public.categories for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "Users manage own accounts" on public.payment_accounts for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "Users manage own transactions" on public.transactions for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "Users manage own import logs" on public.import_logs for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "Users manage own profile" on public.profiles for all to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy "View own initial balance" on public.initial_balance_settings for select to authenticated
  using (user_id = (select auth.uid()));
create policy "Insert own initial balance" on public.initial_balance_settings for insert to authenticated
  with check (user_id = (select auth.uid()));
create policy "View own monthly balances" on public.monthly_balances for select to authenticated
  using (user_id = (select auth.uid()));
create policy "Insert own monthly balances" on public.monthly_balances for insert to authenticated
  with check (user_id = (select auth.uid()) and finalized_at is null);
create policy "Update own unfinalized monthly balances" on public.monthly_balances for update to authenticated
  using (user_id = (select auth.uid()) and finalized_at is null)
  with check (user_id = (select auth.uid()) and finalized_at is null);

grant usage on schema public to authenticated, service_role;
grant select, insert, update, delete on all tables in schema public to authenticated, service_role;

-- Functions and triggers
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path to '' as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data ->> 'full_name');
  return new;
end; $$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.lock_category() returns trigger language plpgsql as $$
begin
  if old.category_id is not null
     and new.category_id is distinct from old.category_id
     and exists (select 1 from public.categories where id = old.category_id)
  then
    raise exception 'Category is already set and cannot be changed';
  end if;
  return new;
end $$;

create trigger lock_category before update of category_id on public.transactions
  for each row execute function public.lock_category();

create or replace function public.protect_monthly_balance() returns trigger language plpgsql as $$
begin
  if tg_op = 'DELETE' then
    raise exception 'Saved monthly balances cannot be deleted.';
  end if;
  if old.user_id is distinct from new.user_id
     or old.month_start is distinct from new.month_start
     or old.opening_balance is distinct from new.opening_balance then
    raise exception 'A saved monthly balance cannot be changed.';
  end if;
  if old.finalized_at is not null then
    raise exception 'A finalized monthly balance cannot be changed.';
  end if;
  return new;
end; $$;

create trigger protect_monthly_balance_trigger before delete or update on public.monthly_balances
  for each row execute function public.protect_monthly_balance();

create or replace function public.finalize_monthly_savings() returns void
language plpgsql security definer set search_path to 'public' as $$
declare
  v_today date := (now() at time zone 'Asia/Kolkata')::date;
  v_current_month date := date_trunc('month', (now() at time zone 'Asia/Kolkata')::date)::date;
begin
  update public.monthly_balances mb
  set monthly_saving = mb.opening_balance - (
        coalesce((select sum(t.amount) from public.transactions t
          where t.user_id = mb.user_id and t.status = 'confirmed' and t.type = 'expense'
            and t.transaction_date >= (mb.month_start::timestamp at time zone 'Asia/Kolkata')
            and t.transaction_date < ((mb.month_start + interval '1 month') at time zone 'Asia/Kolkata')), 0)
        - coalesce((select sum(t.amount) from public.transactions t
          where t.user_id = mb.user_id and t.status = 'confirmed' and t.type = 'income'
            and t.transaction_date >= (mb.month_start::timestamp at time zone 'Asia/Kolkata')
            and t.transaction_date < ((mb.month_start + interval '1 month') at time zone 'Asia/Kolkata')), 0)
      ),
      finalized_at = now()
  where mb.finalized_at is null
    and (mb.month_start < v_current_month
      or (mb.month_start = v_current_month
          and (v_today + 1) = (v_current_month + interval '1 month')::date));
end; $$;

-- Only the database itself may run this.
revoke execute on function public.finalize_monthly_savings() from public, anon, authenticated;
