-- SakhiChakra: Phone OTP Auth profile columns & strict auth.uid() RLS policies
-- Run this migration in your Supabase SQL Editor.

-- 1. Add life_stage column to user_profiles for onboarding
alter table public.user_profiles
  add column if not exists life_stage text;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'user_profiles_life_stage_check'
      and conrelid = 'public.user_profiles'::regclass
  ) then
    alter table public.user_profiles
      add constraint user_profiles_life_stage_check
      check (
        life_stage is null or life_stage in (
          'Menstruating',
          'Trying to Conceive',
          'Pregnant',
          'Postpartum',
          'Perimenopause/Menopause'
        )
      );
  end if;
end $$;

-- 2. Enable RLS on all SakhiChakra tables
alter table public.user_profiles enable row level security;
alter table public.cycle_logs enable row level security;
alter table public.symptom_logs enable row level security;
alter table public.chat_messages enable row level security;
alter table public.community_posts enable row level security;
alter table public.community_comments enable row level security;
alter table public.sakhi_circles enable row level security;
alter table public.sakhi_circle_members enable row level security;
alter table public.doctors enable row level security;
alter table public.menstrual_products enable row level security;

-- 3. Drop any existing policies on these tables so old permissive/guest policies cannot remain active
do $$
declare
  pol record;
begin
  for pol in
    select schemaname, tablename, policyname
    from pg_policies
    where schemaname = 'public'
      and tablename in (
        'user_profiles',
        'cycle_logs',
        'symptom_logs',
        'chat_messages',
        'community_posts',
        'community_comments',
        'sakhi_circles',
        'sakhi_circle_members',
        'doctors',
        'menstrual_products'
      )
  loop
    execute format('drop policy if exists %I on %I.%I', pol.policyname, pol.schemaname, pol.tablename);
  end loop;
end $$;

-- 4. Personal data tables: strictly scoped to auth.uid()

-- user_profiles
create policy "Users can view own profile"
  on public.user_profiles for select
  to authenticated
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.user_profiles for insert
  to authenticated
  with check (auth.uid() = id);

create policy "Users can update own profile"
  on public.user_profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "Users can delete own profile"
  on public.user_profiles for delete
  to authenticated
  using (auth.uid() = id);

-- cycle_logs
create policy "Users can view own cycle logs"
  on public.cycle_logs for select
  to authenticated
  using (auth.uid() = user_id);

create policy "Users can insert own cycle logs"
  on public.cycle_logs for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Users can update own cycle logs"
  on public.cycle_logs for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete own cycle logs"
  on public.cycle_logs for delete
  to authenticated
  using (auth.uid() = user_id);

-- symptom_logs
create policy "Users can view own symptom logs"
  on public.symptom_logs for select
  to authenticated
  using (auth.uid() = user_id);

create policy "Users can insert own symptom logs"
  on public.symptom_logs for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Users can update own symptom logs"
  on public.symptom_logs for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete own symptom logs"
  on public.symptom_logs for delete
  to authenticated
  using (auth.uid() = user_id);

-- chat_messages (MIRA)
create policy "Users can view own chat messages"
  on public.chat_messages for select
  to authenticated
  using (auth.uid() = user_id);

create policy "Users can insert own chat messages"
  on public.chat_messages for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Users can update own chat messages"
  on public.chat_messages for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete own chat messages"
  on public.chat_messages for delete
  to authenticated
  using (auth.uid() = user_id);

-- 5. Community tables: authenticated users can read; write/delete restricted to auth.uid()

create policy "Authenticated users can read community posts"
  on public.community_posts for select
  to authenticated
  using (true);

create policy "Users can create own community posts"
  on public.community_posts for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Users can update own community posts"
  on public.community_posts for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete own community posts"
  on public.community_posts for delete
  to authenticated
  using (auth.uid() = user_id);

create policy "Authenticated users can read community comments"
  on public.community_comments for select
  to authenticated
  using (true);

create policy "Users can create own community comments"
  on public.community_comments for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Users can update own community comments"
  on public.community_comments for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete own community comments"
  on public.community_comments for delete
  to authenticated
  using (auth.uid() = user_id);

-- 6. Sakhi Circles: authenticated users can browse/join circles; creators manage their circles

create policy "Authenticated users can view sakhi circles"
  on public.sakhi_circles for select
  to authenticated
  using (true);

create policy "Authenticated users can create sakhi circles"
  on public.sakhi_circles for insert
  to authenticated
  with check (auth.uid() = created_by);

create policy "Circle creators can update sakhi circles"
  on public.sakhi_circles for update
  to authenticated
  using (auth.uid() = created_by)
  with check (auth.uid() = created_by);

create policy "Circle creators can delete sakhi circles"
  on public.sakhi_circles for delete
  to authenticated
  using (auth.uid() = created_by);

create policy "Authenticated users can view sakhi circle members"
  on public.sakhi_circle_members for select
  to authenticated
  using (true);

create policy "Users can join or creators can add circle members"
  on public.sakhi_circle_members for insert
  to authenticated
  with check (
    auth.uid() = user_id
    or exists (
      select 1 from public.sakhi_circles c
      where c.id = circle_id and c.created_by = auth.uid()
    )
  );

create policy "Users or circle creators can update circle members"
  on public.sakhi_circle_members for update
  to authenticated
  using (
    auth.uid() = user_id
    or exists (
      select 1 from public.sakhi_circles c
      where c.id = circle_id and c.created_by = auth.uid()
    )
  )
  with check (
    auth.uid() = user_id
    or exists (
      select 1 from public.sakhi_circles c
      where c.id = circle_id and c.created_by = auth.uid()
    )
  );

create policy "Users or circle creators can remove circle members"
  on public.sakhi_circle_members for delete
  to authenticated
  using (
    auth.uid() = user_id
    or exists (
      select 1 from public.sakhi_circles c
      where c.id = circle_id and c.created_by = auth.uid()
    )
  );

-- 7. Catalog / directory tables: read-only for authenticated users

create policy "Authenticated users can view doctors"
  on public.doctors for select
  to authenticated
  using (true);

create policy "Authenticated users can view menstrual products"
  on public.menstrual_products for select
  to authenticated
  using (true);

-- 8. Ensure cycle_summaries view respects RLS on underlying cycle_logs
do $$
begin
  if exists (
    select 1
    from pg_views
    where schemaname = 'public' and viewname = 'cycle_summaries'
  ) then
    execute 'alter view public.cycle_summaries set (security_invoker = true)';
  end if;
end $$;
