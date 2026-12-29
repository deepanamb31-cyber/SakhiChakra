-- SakhiChakra: Switch to Firebase Phone Auth (Third-Party Auth) with Supabase RLS
-- Uses (auth.jwt() ->> 'sub') to identify the authenticated Firebase user.uid.
-- Run this migration in your Supabase SQL Editor AFTER configuring Firebase as a
-- Third-Party Auth provider in Supabase Dashboard (Authentication -> Third-Party Auth).

-- 1. Ensure life_stage column exists on user_profiles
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

-- 2. Drop existing RLS policies before altering column types from uuid -> text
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

-- 3. Temporarily drop dependent view so cycle_logs.user_id can be converted to text
drop view if exists public.cycle_summaries;

-- 4. Drop FK constraints pointing to auth.users or public.user_profiles(id)
alter table public.user_profiles drop constraint if exists user_profiles_id_fkey;
alter table public.cycle_logs drop constraint if exists cycle_logs_user_id_fkey;
alter table public.symptom_logs drop constraint if exists symptom_logs_user_id_fkey;
alter table public.chat_messages drop constraint if exists chat_messages_user_id_fkey;
alter table public.community_posts drop constraint if exists community_posts_user_id_fkey;
alter table public.community_comments drop constraint if exists community_comments_user_id_fkey;
alter table public.sakhi_circles drop constraint if exists sakhi_circles_created_by_fkey;
alter table public.sakhi_circle_members drop constraint if exists sakhi_circle_members_user_id_fkey;

-- 5. Convert user ID columns from uuid to text to store Firebase UID strings
alter table public.user_profiles
  alter column id type text using id::text;

alter table public.cycle_logs
  alter column user_id type text using user_id::text;

alter table public.symptom_logs
  alter column user_id type text using user_id::text;

alter table public.chat_messages
  alter column user_id type text using user_id::text;

alter table public.community_posts
  alter column user_id type text using user_id::text;

alter table public.community_comments
  alter column user_id type text using user_id::text;

alter table public.sakhi_circles
  alter column created_by type text using created_by::text;

alter table public.sakhi_circle_members
  alter column user_id type text using user_id::text;

-- 6. Re-add foreign key constraints referencing public.user_profiles(id)
alter table public.cycle_logs
  add constraint cycle_logs_user_id_fkey
  foreign key (user_id) references public.user_profiles(id) on delete cascade;

alter table public.symptom_logs
  add constraint symptom_logs_user_id_fkey
  foreign key (user_id) references public.user_profiles(id) on delete cascade;

alter table public.chat_messages
  add constraint chat_messages_user_id_fkey
  foreign key (user_id) references public.user_profiles(id) on delete cascade;

alter table public.community_posts
  add constraint community_posts_user_id_fkey
  foreign key (user_id) references public.user_profiles(id) on delete cascade;

alter table public.community_comments
  add constraint community_comments_user_id_fkey
  foreign key (user_id) references public.user_profiles(id) on delete cascade;

-- 7. Recreate cycle_summaries view with security_invoker = true
create or replace view public.cycle_summaries
  with (security_invoker = true) as
select
  user_id,
  count(*)::bigint as total_logged_cycles,
  round(avg(cycle_length_days))::integer as avg_cycle_length_days
from (
  select
    user_id,
    start_date,
    (lead(start_date) over (partition by user_id order by start_date) - start_date) as cycle_length_days
  from public.cycle_logs
) ranked
group by user_id;

-- 8. Enable RLS on all SakhiChakra tables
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

-- 9. Personal data tables: strictly scoped to Firebase UID (auth.jwt() ->> 'sub')

-- user_profiles
create policy "Users can view own profile"
  on public.user_profiles for select
  to authenticated
  using ((auth.jwt() ->> 'sub') = id);

create policy "Users can insert own profile"
  on public.user_profiles for insert
  to authenticated
  with check ((auth.jwt() ->> 'sub') = id);

create policy "Users can update own profile"
  on public.user_profiles for update
  to authenticated
  using ((auth.jwt() ->> 'sub') = id)
  with check ((auth.jwt() ->> 'sub') = id);

create policy "Users can delete own profile"
  on public.user_profiles for delete
  to authenticated
  using ((auth.jwt() ->> 'sub') = id);

-- cycle_logs
create policy "Users can view own cycle logs"
  on public.cycle_logs for select
  to authenticated
  using ((auth.jwt() ->> 'sub') = user_id);

create policy "Users can insert own cycle logs"
  on public.cycle_logs for insert
  to authenticated
  with check ((auth.jwt() ->> 'sub') = user_id);

create policy "Users can update own cycle logs"
  on public.cycle_logs for update
  to authenticated
  using ((auth.jwt() ->> 'sub') = user_id)
  with check ((auth.jwt() ->> 'sub') = user_id);

create policy "Users can delete own cycle logs"
  on public.cycle_logs for delete
  to authenticated
  using ((auth.jwt() ->> 'sub') = user_id);

-- symptom_logs
create policy "Users can view own symptom logs"
  on public.symptom_logs for select
  to authenticated
  using ((auth.jwt() ->> 'sub') = user_id);

create policy "Users can insert own symptom logs"
  on public.symptom_logs for insert
  to authenticated
  with check ((auth.jwt() ->> 'sub') = user_id);

create policy "Users can update own symptom logs"
  on public.symptom_logs for update
  to authenticated
  using ((auth.jwt() ->> 'sub') = user_id)
  with check ((auth.jwt() ->> 'sub') = user_id);

create policy "Users can delete own symptom logs"
  on public.symptom_logs for delete
  to authenticated
  using ((auth.jwt() ->> 'sub') = user_id);

-- chat_messages (MIRA)
create policy "Users can view own chat messages"
  on public.chat_messages for select
  to authenticated
  using ((auth.jwt() ->> 'sub') = user_id);

create policy "Users can insert own chat messages"
  on public.chat_messages for insert
  to authenticated
  with check ((auth.jwt() ->> 'sub') = user_id);

create policy "Users can update own chat messages"
  on public.chat_messages for update
  to authenticated
  using ((auth.jwt() ->> 'sub') = user_id)
  with check ((auth.jwt() ->> 'sub') = user_id);

create policy "Users can delete own chat messages"
  on public.chat_messages for delete
  to authenticated
  using ((auth.jwt() ->> 'sub') = user_id);

-- 10. Community tables: authenticated users can read; writes/deletes scoped to auth.jwt() ->> 'sub'

create policy "Authenticated users can read community posts"
  on public.community_posts for select
  to authenticated
  using (true);

create policy "Users can create own community posts"
  on public.community_posts for insert
  to authenticated
  with check ((auth.jwt() ->> 'sub') = user_id);

create policy "Users can update own community posts"
  on public.community_posts for update
  to authenticated
  using ((auth.jwt() ->> 'sub') = user_id)
  with check ((auth.jwt() ->> 'sub') = user_id);

create policy "Users can delete own community posts"
  on public.community_posts for delete
  to authenticated
  using ((auth.jwt() ->> 'sub') = user_id);

create policy "Authenticated users can read community comments"
  on public.community_comments for select
  to authenticated
  using (true);

create policy "Users can create own community comments"
  on public.community_comments for insert
  to authenticated
  with check ((auth.jwt() ->> 'sub') = user_id);

create policy "Users can update own community comments"
  on public.community_comments for update
  to authenticated
  using ((auth.jwt() ->> 'sub') = user_id)
  with check ((auth.jwt() ->> 'sub') = user_id);

create policy "Users can delete own community comments"
  on public.community_comments for delete
  to authenticated
  using ((auth.jwt() ->> 'sub') = user_id);

-- 11. Sakhi Circles: authenticated users can browse/join; creators manage their circles

create policy "Authenticated users can view sakhi circles"
  on public.sakhi_circles for select
  to authenticated
  using (true);

create policy "Authenticated users can create sakhi circles"
  on public.sakhi_circles for insert
  to authenticated
  with check ((auth.jwt() ->> 'sub') = created_by);

create policy "Circle creators can update sakhi circles"
  on public.sakhi_circles for update
  to authenticated
  using ((auth.jwt() ->> 'sub') = created_by)
  with check ((auth.jwt() ->> 'sub') = created_by);

create policy "Circle creators can delete sakhi circles"
  on public.sakhi_circles for delete
  to authenticated
  using ((auth.jwt() ->> 'sub') = created_by);

create policy "Authenticated users can view sakhi circle members"
  on public.sakhi_circle_members for select
  to authenticated
  using (true);

create policy "Users can join or creators can add circle members"
  on public.sakhi_circle_members for insert
  to authenticated
  with check (
    (auth.jwt() ->> 'sub') = user_id
    or exists (
      select 1 from public.sakhi_circles c
      where c.id = circle_id and c.created_by = (auth.jwt() ->> 'sub')
    )
  );

create policy "Users or circle creators can update circle members"
  on public.sakhi_circle_members for update
  to authenticated
  using (
    (auth.jwt() ->> 'sub') = user_id
    or exists (
      select 1 from public.sakhi_circles c
      where c.id = circle_id and c.created_by = (auth.jwt() ->> 'sub')
    )
  )
  with check (
    (auth.jwt() ->> 'sub') = user_id
    or exists (
      select 1 from public.sakhi_circles c
      where c.id = circle_id and c.created_by = (auth.jwt() ->> 'sub')
    )
  );

create policy "Users or circle creators can remove circle members"
  on public.sakhi_circle_members for delete
  to authenticated
  using (
    (auth.jwt() ->> 'sub') = user_id
    or exists (
      select 1 from public.sakhi_circles c
      where c.id = circle_id and c.created_by = (auth.jwt() ->> 'sub')
    )
  );

-- 12. Catalog / directory tables: read-only for authenticated users

create policy "Authenticated users can view doctors"
  on public.doctors for select
  to authenticated
  using (true);

create policy "Authenticated users can view menstrual products"
  on public.menstrual_products for select
  to authenticated
  using (true);
