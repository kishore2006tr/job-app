-- Enable Extensions
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";
create extension if not exists "vector";

-- Drop existing tables/types if reset is run
drop table if exists platform_settings cascade;
drop table if exists audit_logs cascade;
drop table if exists notifications cascade;
drop table if exists messages cascade;
drop table if exists conversations cascade;
drop table if exists interviews cascade;
drop table if exists application_stages cascade;
drop table if exists applications cascade;
drop table if exists saved_internships cascade;
drop table if exists saved_jobs cascade;
drop table if exists portfolios cascade;
drop table if exists languages cascade;
drop table if exists research_publications cascade;
drop table if exists achievements cascade;
drop table if exists certifications cascade;
drop table if exists projects cascade;
drop table if exists work_experience cascade;
drop table if exists education cascade;
drop table if exists candidate_skills cascade;
drop table if exists skills cascade;
drop table if exists resume_versions cascade;
drop table if exists resumes cascade;
drop table if exists internships cascade;
drop table if exists jobs cascade;
drop table if exists recruiters cascade;
drop table if exists company_members cascade;
drop table if exists companies cascade;
drop table if exists profiles cascade;

drop type if exists user_role cascade;
drop type if exists application_status cascade;
drop type if exists interview_type cascade;
drop type if exists interview_status cascade;
drop type if exists job_type cascade;

-- Custom types
create type user_role as enum ('candidate', 'recruiter', 'company_admin', 'platform_admin');
create type application_status as enum ('applied', 'screening', 'interview', 'offered', 'rejected');
create type interview_type as enum ('technical', 'hr', 'coding');
create type interview_status as enum ('scheduled', 'completed', 'cancelled');
create type job_type as enum ('full-time', 'part-time', 'remote', 'internship');

-- 1. Profiles Table
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  role user_role not null default 'candidate',
  email text not null unique,
  full_name text,
  avatar_url text,
  phone text,
  bio text,
  location text,
  website_url text,
  github_url text,
  linkedin_url text,
  profile_completed_percentage integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Companies Table
create table companies (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  logo_url text,
  website text,
  description text,
  industry text,
  size text,
  location text,
  verified boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Company Members & Admins
create table company_members (
  id uuid default uuid_generate_v4() primary key,
  company_id uuid references companies on delete cascade not null,
  profile_id uuid references profiles on delete cascade not null,
  is_admin boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(company_id, profile_id)
);

-- 4. Recruiters Table
create table recruiters (
  id uuid references profiles on delete cascade primary key,
  company_id uuid references companies on delete cascade not null,
  job_title text,
  verified_by_admin boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. Jobs Table
create table jobs (
  id uuid default uuid_generate_v4() primary key,
  company_id uuid references companies on delete cascade not null,
  title text not null,
  description text not null,
  requirements text not null,
  responsibilities text,
  location text not null,
  type job_type not null default 'full-time',
  experience_level text, -- entry, mid, senior
  salary_min integer,
  salary_max integer,
  tags text[] default '{}',
  active boolean default true,
  embedding vector(384), -- pgvector embeddings of job details
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 6. Internships Table
create table internships (
  id uuid default uuid_generate_v4() primary key,
  company_id uuid references companies on delete cascade not null,
  title text not null,
  description text not null,
  requirements text not null,
  location text not null,
  duration_months integer,
  stipend_monthly integer,
  ppo_offered boolean default false,
  active boolean default true,
  tags text[] default '{}',
  embedding vector(384),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 7. Resumes Table
create table resumes (
  id uuid default uuid_generate_v4() primary key,
  profile_id uuid references profiles on delete cascade not null,
  title text not null,
  is_default boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 8. Resume Versions Table
create table resume_versions (
  id uuid default uuid_generate_v4() primary key,
  resume_id uuid references resumes on delete cascade not null,
  file_path text not null, -- Supabase Storage file path
  file_name text not null,
  ats_score numeric(4,2),
  parsed_data jsonb default '{}'::jsonb, -- parsed skills, experience, education, etc.
  embedding vector(384),
  version_number integer not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 9. Skills Table
create table skills (
  id uuid default uuid_generate_v4() primary key,
  name text not null unique
);

-- 10. Candidate Skills Link Table
create table candidate_skills (
  profile_id uuid references profiles on delete cascade not null,
  skill_id uuid references skills on delete cascade not null,
  proficiency_level text, -- beginner, intermediate, expert
  primary key (profile_id, skill_id)
);

-- 12. Education Table
create table education (
  id uuid default uuid_generate_v4() primary key,
  profile_id uuid references profiles on delete cascade not null,
  institution text not null,
  degree text not null,
  field_of_study text,
  start_date date,
  end_date date,
  grade text,
  description text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 13. Work Experience Table
create table work_experience (
  id uuid default uuid_generate_v4() primary key,
  profile_id uuid references profiles on delete cascade not null,
  company_name text not null,
  role_title text not null,
  location text,
  start_date date not null,
  end_date date,
  is_current boolean default false,
  description text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 14. Projects Table
create table projects (
  id uuid default uuid_generate_v4() primary key,
  profile_id uuid references profiles on delete cascade not null,
  title text not null,
  description text,
  url text,
  github_url text,
  technologies text[] default '{}',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 15. Certifications Table
create table certifications (
  id uuid default uuid_generate_v4() primary key,
  profile_id uuid references profiles on delete cascade not null,
  name text not null,
  issuer text not null,
  issue_date date,
  expiry_date date,
  credential_id text,
  credential_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 16. Achievements Table
create table achievements (
  id uuid default uuid_generate_v4() primary key,
  profile_id uuid references profiles on delete cascade not null,
  title text not null,
  issuer text,
  date date,
  description text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 17. Research Publications Table
create table research_publications (
  id uuid default uuid_generate_v4() primary key,
  profile_id uuid references profiles on delete cascade not null,
  title text not null,
  publisher text,
  publication_date date,
  url text,
  description text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 18. Languages Table
create table languages (
  profile_id uuid references profiles on delete cascade not null,
  language text not null,
  proficiency text not null, -- native, bilingual, fluent, professional, basic
  primary key (profile_id, language)
);

-- 19. Portfolios Table
create table portfolios (
  id uuid default uuid_generate_v4() primary key,
  profile_id uuid references profiles on delete cascade not null,
  template_type text default 'minimalist',
  custom_domain text,
  settings jsonb default '{}'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 20. Saved Jobs Links
create table saved_jobs (
  profile_id uuid references profiles on delete cascade not null,
  job_id uuid references jobs on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  primary key (profile_id, job_id)
);

-- 21. Saved Internships Links
create table saved_internships (
  profile_id uuid references profiles on delete cascade not null,
  internship_id uuid references internships on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  primary key (profile_id, internship_id)
);

-- 22. Applications Table
create table applications (
  id uuid default uuid_generate_v4() primary key,
  candidate_id uuid references profiles on delete cascade not null,
  job_id uuid references jobs on delete cascade,
  internship_id uuid references internships on delete cascade,
  resume_version_id uuid references resume_versions on delete set null,
  status application_status not null default 'applied',
  ats_score numeric(4,2),
  ai_match_explanation text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  constraint check_application_target check (
    (job_id is not null and internship_id is null) or 
    (job_id is null and internship_id is not null)
  )
);

-- 23. Application Stages Audit
create table application_stages (
  id uuid default uuid_generate_v4() primary key,
  application_id uuid references applications on delete cascade not null,
  stage application_status not null,
  note text,
  updated_by uuid references profiles on delete set null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 24. Interviews Table
create table interviews (
  id uuid default uuid_generate_v4() primary key,
  application_id uuid references applications on delete cascade not null,
  recruiter_id uuid references profiles on delete cascade not null,
  title text not null,
  type interview_type not null default 'technical',
  scheduled_at timestamp with time zone not null,
  duration_minutes integer default 45 not null,
  meeting_link text,
  status interview_status not null default 'scheduled',
  feedback text,
  ats_grade numeric(3,1),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 25. Conversations Table
create table conversations (
  id uuid default uuid_generate_v4() primary key,
  candidate_id uuid references profiles on delete cascade not null,
  recruiter_id uuid references profiles on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(candidate_id, recruiter_id)
);

-- 26. Messages Table
create table messages (
  id uuid default uuid_generate_v4() primary key,
  conversation_id uuid references conversations on delete cascade not null,
  sender_id uuid references profiles on delete cascade not null,
  message text not null,
  attachment_url text,
  attachment_name text,
  read boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 27. Notifications Table
create table notifications (
  id uuid default uuid_generate_v4() primary key,
  profile_id uuid references profiles on delete cascade not null,
  title text not null,
  content text not null,
  read boolean default false,
  type text, -- info, application_status, interview_schedule, new_message
  action_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 28. Audit Logs Table
create table audit_logs (
  id uuid default uuid_generate_v4() primary key,
  operator_id uuid references profiles on delete set null,
  action text not null,
  table_name text not null,
  record_id uuid,
  details jsonb default '{}'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 29. Platform Settings Table
create table platform_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Indexes for performance
create index idx_profiles_role on profiles(role);
create index idx_recruiters_company on recruiters(company_id);
create index idx_jobs_company on jobs(company_id);
create index idx_jobs_active on jobs(active);
create index idx_internships_company on internships(company_id);
create index idx_internships_active on internships(active);
create index idx_resumes_profile on resumes(profile_id);
create index idx_resume_versions_resume on resume_versions(resume_id);
create index idx_applications_candidate on applications(candidate_id);
create index idx_applications_job on applications(job_id);
create index idx_applications_internship on applications(internship_id);
create index idx_interviews_application on interviews(application_id);
create index idx_messages_conversation on messages(conversation_id);
create index idx_notifications_profile_read on notifications(profile_id, read);
