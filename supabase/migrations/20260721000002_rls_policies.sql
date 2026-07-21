-- Enable Row Level Security (RLS) on all core tables
alter table public.profiles enable row level security;
alter table public.companies enable row level security;
alter table public.company_members enable row level security;
alter table public.recruiters enable row level security;
alter table public.jobs enable row level security;
alter table public.internships enable row level security;
alter table public.resumes enable row level security;
alter table public.resume_versions enable row level security;
alter table public.skills enable row level security;
alter table public.candidate_skills enable row level security;
alter table public.education enable row level security;
alter table public.work_experience enable row level security;
alter table public.projects enable row level security;
alter table public.certifications enable row level security;
alter table public.achievements enable row level security;
alter table public.research_publications enable row level security;
alter table public.languages enable row level security;
alter table public.portfolios enable row level security;
alter table public.saved_jobs enable row level security;
alter table public.saved_internships enable row level security;
alter table public.applications enable row level security;
alter table public.application_stages enable row level security;
alter table public.interviews enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.notifications enable row level security;


-- ==========================================
-- PROFILES POLICIES
-- ==========================================
create policy "Allow public read access to profiles" 
  on public.profiles for select using (true);

create policy "Allow updates to own profile" 
  on public.profiles for update 
  using (auth.uid() = id) 
  with check (auth.uid() = id);

create policy "Allow platform admins complete profile manage"
  on public.profiles for all
  using (exists (select 1 from public.profiles where id = auth.uid() and role = 'platform_admin'));


-- ==========================================
-- COMPANIES POLICIES
-- ==========================================
create policy "Allow public read access to companies" 
  on public.companies for select using (true);

create policy "Allow verified admins to manage company profile"
  on public.companies for all
  using (
    exists (
      select 1 from public.company_members 
      where profile_id = auth.uid() and company_id = id and is_admin = true
    )
  );

create policy "Allow platform admins to manage companies"
  on public.companies for all
  using (exists (select 1 from public.profiles where id = auth.uid() and role = 'platform_admin'));


-- ==========================================
-- JOBS & INTERNSHIPS POLICIES
-- ==========================================
create policy "Allow public read access to jobs" 
  on public.jobs for select using (active = true or auth.uid() is not null);

create policy "Allow recruiters to manage jobs for their company"
  on public.jobs for all
  using (
    exists (
      select 1 from public.recruiters 
      where id = auth.uid() and company_id = jobs.company_id
    )
  );

create policy "Allow public read access to internships" 
  on public.internships for select using (active = true or auth.uid() is not null);

create policy "Allow recruiters to manage internships for their company"
  on public.internships for all
  using (
    exists (
      select 1 from public.recruiters 
      where id = auth.uid() and company_id = internships.company_id
    )
  );


-- ==========================================
-- CANDIDATE DATA SUB-TABLES (Edu, Exp, Projects, etc.)
-- ==========================================
-- Education
create policy "Allow read access to candidates education"
  on public.education for select using (true);

create policy "Allow candidate to insert own education"
  on public.education for insert with check (auth.uid() = profile_id);

create policy "Allow candidate to update own education"
  on public.education for update using (auth.uid() = profile_id);

create policy "Allow candidate to delete own education"
  on public.education for delete using (auth.uid() = profile_id);

-- Work Experience
create policy "Allow read access to candidates experience"
  on public.work_experience for select using (true);

create policy "Allow candidate to insert own experience"
  on public.work_experience for insert with check (auth.uid() = profile_id);

create policy "Allow candidate to update own experience"
  on public.work_experience for update using (auth.uid() = profile_id);

create policy "Allow candidate to delete own experience"
  on public.work_experience for delete using (auth.uid() = profile_id);

-- Projects
create policy "Allow read access to candidate projects"
  on public.projects for select using (true);

create policy "Allow candidate to manage own projects"
  on public.projects for all using (auth.uid() = profile_id);


-- ==========================================
-- RESUMES & VERSIONS POLICIES
-- ==========================================
create policy "Allow candidates to manage own resumes"
  on public.resumes for all using (auth.uid() = profile_id);

create policy "Allow recruiters to view resumes for active applications"
  on public.resumes for select
  using (
    exists (
      select 1 from public.applications a
      left join public.jobs j on a.job_id = j.id
      left join public.internships i on a.internship_id = i.id
      left join public.recruiters r on r.company_id = coalesce(j.company_id, i.company_id)
      where a.resume_version_id in (select id from public.resume_versions where resume_id = resumes.id)
        and r.id = auth.uid()
    )
  );

create policy "Allow candidates to manage own resume versions"
  on public.resume_versions for all
  using (
    exists (
      select 1 from public.resumes 
      where id = resume_versions.resume_id and profile_id = auth.uid()
    )
  );

create policy "Allow recruiters to view resume versions for active applicants"
  on public.resume_versions for select
  using (
    exists (
      select 1 from public.applications a
      left join public.jobs j on a.job_id = j.id
      left join public.internships i on a.internship_id = i.id
      left join public.recruiters r on r.company_id = coalesce(j.company_id, i.company_id)
      where a.resume_version_id = resume_versions.id
        and r.id = auth.uid()
    )
  );


-- ==========================================
-- APPLICATIONS POLICIES
-- ==========================================
create policy "Allow candidates to view own applications"
  on public.applications for select using (auth.uid() = candidate_id);

create policy "Allow candidates to submit applications"
  on public.applications for insert with check (auth.uid() = candidate_id);

create policy "Allow recruiters to view applicants"
  on public.applications for select
  using (
    exists (
      select 1 from public.recruiters r
      left join public.jobs j on j.company_id = r.company_id
      left join public.internships i on i.company_id = r.company_id
      where r.id = auth.uid() and (applications.job_id = j.id or applications.internship_id = i.id)
    )
  );

create policy "Allow recruiters to update applicant stages"
  on public.applications for update
  using (
    exists (
      select 1 from public.recruiters r
      left join public.jobs j on j.company_id = r.company_id
      left join public.internships i on i.company_id = r.company_id
      where r.id = auth.uid() and (applications.job_id = j.id or applications.internship_id = i.id)
    )
  );


-- ==========================================
-- INTERVIEWS POLICIES
-- ==========================================
create policy "Allow candidates to view scheduled interviews"
  on public.interviews for select
  using (
    exists (
      select 1 from public.applications a 
      where a.id = interviews.application_id and a.candidate_id = auth.uid()
    )
  );

create policy "Allow recruiters to manage company interviews"
  on public.interviews for all
  using (recruiter_id = auth.uid());


-- ==========================================
-- CHAT MESSAGES POLICIES
-- ==========================================
create policy "Allow members to read conversations"
  on public.conversations for select
  using (auth.uid() = candidate_id or auth.uid() = recruiter_id);

create policy "Allow members to insert conversations"
  on public.conversations for insert
  with check (auth.uid() = candidate_id or auth.uid() = recruiter_id);

create policy "Allow conversation members to view messages"
  on public.messages for select
  using (
    exists (
      select 1 from public.conversations c 
      where c.id = messages.conversation_id and (c.candidate_id = auth.uid() or c.recruiter_id = auth.uid())
    )
  );

create policy "Allow conversation members to send messages"
  on public.messages for insert
  with check (
    auth.uid() = sender_id and
    exists (
      select 1 from public.conversations c 
      where c.id = messages.conversation_id and (c.candidate_id = auth.uid() or c.recruiter_id = auth.uid())
    )
  );


-- ==========================================
-- NOTIFICATIONS POLICIES
-- ==========================================
create policy "Allow users to read own notifications"
  on public.notifications for select using (auth.uid() = profile_id);

create policy "Allow users to update own notifications read status"
  on public.notifications for update using (auth.uid() = profile_id);


-- ==========================================
-- SUPABASE STORAGE BUCKETS CONFIGURATION
-- ==========================================
-- Register Storage buckets
insert into storage.buckets (id, name, public) 
values ('avatars', 'avatars', true) 
on conflict do nothing;

insert into storage.buckets (id, name, public) 
values ('resumes', 'resumes', false) 
on conflict do nothing;

insert into storage.buckets (id, name, public) 
values ('logos', 'logos', true) 
on conflict do nothing;

insert into storage.buckets (id, name, public) 
values ('attachments', 'attachments', false) 
on conflict do nothing;

-- Enable RLS on storage.objects
alter table storage.objects enable row level security;

-- Storage Policies
-- Avatars Policies
create policy "Public Read Avatars" 
  on storage.objects for select 
  using (bucket_id = 'avatars');

create policy "Owner Write Avatars" 
  on storage.objects for all 
  using (bucket_id = 'avatars' and auth.uid()::text = (storage.foldername(name))[1]);

-- Resumes Policies (Secure Bucket)
create policy "Candidates Read Write Own Resumes" 
  on storage.objects for all 
  using (bucket_id = 'resumes' and auth.uid()::text = (storage.foldername(name))[1]);

create policy "Recruiters Read Applicant Resumes" 
  on storage.objects for select 
  using (
    bucket_id = 'resumes' and
    exists (
      select 1 from public.applications a
      left join public.jobs j on a.job_id = j.id
      left join public.internships i on a.internship_id = i.id
      left join public.recruiters r on r.company_id = coalesce(j.company_id, i.company_id)
      left join public.resume_versions rv on a.resume_version_id = rv.id
      where r.id = auth.uid() 
        and rv.file_path = storage.objects.name
    )
  );

-- Company Logos Policies
create policy "Public Read Logos" 
  on storage.objects for select 
  using (bucket_id = 'logos');

create policy "Recruiters Manage Company Logos" 
  on storage.objects for all 
  using (
    bucket_id = 'logos' and
    exists (
      select 1 from public.recruiters 
      where id = auth.uid()
    )
  );
