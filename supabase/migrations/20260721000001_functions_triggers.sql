-- 1. Sync auth.users to public.profiles on Signup
create or replace function public.handle_new_user()
returns trigger as $$
declare
  default_role user_role := 'candidate';
  user_full_name text;
begin
  -- Extract role from user raw_user_meta_data if present, else use default 'candidate'
  if new.raw_user_meta_data ? 'role' then
    default_role := (new.raw_user_meta_data->>'role')::user_role;
  end if;

  -- Extract full_name
  if new.raw_user_meta_data ? 'full_name' then
    user_full_name := new.raw_user_meta_data->>'full_name';
  else
    user_full_name := split_part(new.email, '@', 1);
  end if;

  insert into public.profiles (id, role, email, full_name, avatar_url, profile_completed_percentage)
  values (
    new.id,
    default_role,
    new.email,
    user_full_name,
    new.raw_user_meta_data->>'avatar_url',
    10 -- Start with 10% for basic registration
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();


-- 2. Audit Application Stage History on Stage Changes
create or replace function public.audit_application_stage()
returns trigger as $$
begin
  if (tg_op = 'INSERT') or (old.status is distinct from new.status) then
    insert into public.application_stages (application_id, stage, updated_by)
    values (new.id, new.status, auth.uid());
  end if;
  return new;
end;
$$ language plpgsql security definer;

create trigger on_application_stage_changed
  after insert or update on public.applications
  for each row execute procedure public.audit_application_stage();


-- 3. Calculate Profile Completion Percentage
create or replace function public.update_profile_completion_percentage()
returns trigger as $$
declare
  target_user_id uuid;
  score integer := 10; -- 10% base for registration
  has_bio boolean := false;
  has_avatar boolean := false;
  has_education boolean := false;
  has_experience boolean := false;
  has_projects boolean := false;
  has_resumes boolean := false;
begin
  -- Resolve user_id from context table
  if tg_table_name = 'profiles' then
    target_user_id := new.id;
  else
    target_user_id := new.profile_id;
  end if;

  -- 1. Check bio, avatar
  select (bio is not null and length(bio) > 0), (avatar_url is not null and length(avatar_url) > 0)
  into has_bio, has_avatar
  from public.profiles
  where id = target_user_id;

  if has_bio then score := score + 15; end if;
  if has_avatar then score := score + 10; end if;

  -- 2. Check education
  select exists(select 1 from public.education where profile_id = target_user_id) into has_education;
  if has_education then score := score + 20; end if;

  -- 3. Check experience
  select exists(select 1 from public.work_experience where profile_id = target_user_id) into has_experience;
  if has_experience then score := score + 20; end if;

  -- 4. Check projects
  select exists(select 1 from public.projects where profile_id = target_user_id) into has_projects;
  if has_projects then score := score + 15; end if;

  -- 5. Check resumes
  select exists(select 1 from public.resumes where profile_id = target_user_id) into has_resumes;
  if has_resumes then score := score + 10; end if;

  -- Update target profile
  update public.profiles
  set profile_completed_percentage = least(score, 100),
      updated_at = now()
  where id = target_user_id;

  return new;
end;
$$ language plpgsql security definer;

-- Apply Triggers on relevant tables to dynamically update profile scores
create trigger on_profile_fields_changed
  after update of bio, avatar_url on public.profiles
  for each row execute procedure public.update_profile_completion_percentage();

create trigger on_education_changed
  after insert or delete or update on public.education
  for each row execute procedure public.update_profile_completion_percentage();

create trigger on_experience_changed
  after insert or delete or update on public.work_experience
  for each row execute procedure public.update_profile_completion_percentage();

create trigger on_projects_changed
  after insert or delete or update on public.projects
  for each row execute procedure public.update_profile_completion_percentage();

create trigger on_resume_changed
  after insert or delete or update on public.resumes
  for each row execute procedure public.update_profile_completion_percentage();


-- 4. pgvector Semantic Search Functions
-- Match Jobs using cosine similarity of embeddings (vector search)
create or replace function match_jobs(
  query_embedding vector(384),
  match_threshold float,
  match_count int
)
returns table (
  id uuid,
  company_id uuid,
  company_name text,
  company_logo text,
  title text,
  description text,
  requirements text,
  location text,
  type job_type,
  salary_min integer,
  salary_max integer,
  tags text[],
  similarity float
)
language plpgsql as $$
begin
  return query
  select 
    j.id,
    j.company_id,
    c.name as company_name,
    c.logo_url as company_logo,
    j.title,
    j.description,
    j.requirements,
    j.location,
    j.type,
    j.salary_min,
    j.salary_max,
    j.tags,
    1 - (j.embedding <=> query_embedding) as similarity
  from public.jobs j
  join public.companies c on j.company_id = c.id
  where j.active = true and 1 - (j.embedding <=> query_embedding) > match_threshold
  order by j.embedding <=> query_embedding
  limit match_count;
end;
$$;

-- Match Internships
create or replace function match_internships(
  query_embedding vector(384),
  match_threshold float,
  match_count int
)
returns table (
  id uuid,
  company_id uuid,
  company_name text,
  company_logo text,
  title text,
  description text,
  requirements text,
  location text,
  duration_months integer,
  stipend_monthly integer,
  ppo_offered boolean,
  tags text[],
  similarity float
)
language plpgsql as $$
begin
  return query
  select 
    i.id,
    i.company_id,
    c.name as company_name,
    c.logo_url as company_logo,
    i.title,
    i.description,
    i.requirements,
    i.location,
    i.duration_months,
    i.stipend_monthly,
    i.ppo_offered,
    i.tags,
    1 - (i.embedding <=> query_embedding) as similarity
  from public.internships i
  join public.companies c on i.company_id = c.id
  where i.active = true and 1 - (i.embedding <=> query_embedding) > match_threshold
  order by i.embedding <=> query_embedding
  limit match_count;
end;
$$;


-- 5. Dashboards Statistics Aggregators
-- Candidate Dashboard Stats
create or replace function get_candidate_dashboard_stats(cand_id uuid)
returns jsonb
language plpgsql security definer as $$
declare
  total_applications bigint;
  interviews_count bigint;
  unread_notifications bigint;
  score integer;
  result jsonb;
begin
  select count(*) into total_applications from public.applications where candidate_id = cand_id;
  
  select count(*) into interviews_count 
  from public.interviews i
  join public.applications a on i.application_id = a.id
  where a.candidate_id = cand_id and i.status = 'scheduled';
  
  select count(*) into unread_notifications from public.notifications where profile_id = cand_id and read = false;
  
  select profile_completed_percentage into score from public.profiles where id = cand_id;

  result := jsonb_build_object(
    'total_applications', total_applications,
    'upcoming_interviews', interviews_count,
    'unread_notifications', unread_notifications,
    'profile_score', coalesce(score, 0)
  );
  
  return result;
end;
$$;

-- Recruiter Dashboard Stats
create or replace function get_recruiter_dashboard_stats(rec_id uuid)
returns jsonb
language plpgsql security definer as $$
declare
  rec_company_id uuid;
  active_jobs_count bigint;
  total_applicants bigint;
  upcoming_interviews bigint;
  result jsonb;
begin
  -- Resolve recruiter's company
  select company_id into rec_company_id from public.recruiters where id = rec_id;

  if rec_company_id is null then
    return jsonb_build_object(
      'active_jobs', 0,
      'total_applicants', 0,
      'upcoming_interviews', 0
    );
  end if;

  select count(*) into active_jobs_count from public.jobs where company_id = rec_company_id and active = true;
  
  select count(*) into total_applicants 
  from public.applications a
  left join public.jobs j on a.job_id = j.id
  left join public.internships i on a.internship_id = i.id
  where j.company_id = rec_company_id or i.company_id = rec_company_id;

  select count(*) into upcoming_interviews 
  from public.interviews 
  where recruiter_id = rec_id and status = 'scheduled';

  result := jsonb_build_object(
    'active_jobs', active_jobs_count,
    'total_applicants', total_applicants,
    'upcoming_interviews', upcoming_interviews
  );
  
  return result;
end;
$$;


-- 6. PostgreSQL Full-Text Search Configuration
-- Combined Text Search for Job Postings
alter table public.jobs add column if not exists fts_doc_tsv tsvector;
create or replace function jobs_tsv_trigger() returns trigger as $$
begin
  new.fts_doc_tsv :=
    to_tsvector('english', coalesce(new.title, '')) ||
    to_tsvector('english', coalesce(new.description, '')) ||
    to_tsvector('english', coalesce(new.requirements, '')) ||
    to_tsvector('english', array_to_string(new.tags, ' '));
  return new;
end
$$ language plpgsql;

create trigger tgr_jobs_tsv_update
  before insert or update on public.jobs
  for each row execute procedure jobs_tsv_trigger();

create index if not exists idx_jobs_fts on public.jobs using gin(fts_doc_tsv);
