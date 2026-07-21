"use client";

import React, { useState } from "react";
import { useMockData } from "@/context/MockDataContext";
import { 
  Search, MapPin, Briefcase, Sparkles, Filter, Bookmark, Share2, 
  Check, Calendar, DollarSign, X, ShieldCheck, ChevronRight, MessageSquare
} from "lucide-react";

export default function JobDiscoveryPage() {
  const { jobs, applyForOpportunity, applications } = useMockData();
  const [search, setSearch] = useState("");
  const [selectedJobId, setSelectedJobId] = useState(jobs[0]?.id || "");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [expFilter, setExpFilter] = useState("All");

  const selectedJob = jobs.find(j => j.id === selectedJobId) || jobs[0];

  // Filtering logic
  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(search.toLowerCase()) || 
                          job.companyName.toLowerCase().includes(search.toLowerCase()) ||
                          job.skillsRequired.some(s => s.toLowerCase().includes(search.toLowerCase()));
    const matchesCategory = categoryFilter === "All" || job.category === categoryFilter;
    const matchesExp = expFilter === "All" || job.experienceLevel === expFilter;

    return matchesSearch && matchesCategory && matchesExp;
  });

  const categories = ["All", "Full Stack", "Frontend", "Backend"];
  const expLevels = ["All", "Entry", "Mid", "Senior", "Lead"];

  const handleApply = (id: string) => {
    applyForOpportunity(id, true);
  };

  const isApplied = (id: string) => {
    return applications.some(a => a.jobId === id && a.candidateId === "cand-default");
  };

  return (
    <div className="h-[calc(100vh-64px)] flex overflow-hidden">
      {/* LEFT SIDEBAR: FILTERS AND LISTING */}
      <div className="w-full md:w-[420px] h-full border-r border-border bg-card flex flex-col flex-shrink-0">
        {/* Search & Filter Header */}
        <div className="p-4 border-b border-border space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4.5 h-4.5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search title, skills, or company..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-muted/40 border border-border focus:border-primary/50 focus:ring-1 focus:ring-primary/20 rounded-xl text-xs outline-none transition-all"
            />
          </div>

          <div className="flex gap-2">
            <div className="w-1/2">
              <label className="block text-[9px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Category</label>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full px-2 py-1.5 border border-border bg-card rounded-lg text-xs outline-none"
              >
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="w-1/2">
              <label className="block text-[9px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Experience</label>
              <select
                value={expFilter}
                onChange={(e) => setExpFilter(e.target.value)}
                className="w-full px-2 py-1.5 border border-border bg-card rounded-lg text-xs outline-none"
              >
                {expLevels.map(e => <option key={e} value={e}>{e}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Jobs List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2 scrollbar-thin">
          {filteredJobs.length === 0 ? (
            <div className="text-center py-10 text-muted-foreground text-xs">
              No jobs matching your query.
            </div>
          ) : (
            filteredJobs.map((job) => {
              const active = job.id === selectedJobId;
              const applied = isApplied(job.id);
              return (
                <div
                  key={job.id}
                  onClick={() => setSelectedJobId(job.id)}
                  className={`p-3.5 border rounded-xl cursor-pointer transition-all ${
                    active 
                      ? "border-primary bg-primary/5 shadow-xs" 
                      : "border-border hover:border-slate-300 dark:hover:border-slate-700 bg-card"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                      <img src={job.companyLogo} alt={job.companyName} className="w-9 h-9 rounded-lg object-cover border border-border" />
                      <div>
                        <h4 className="font-bold text-xs leading-snug line-clamp-1">{job.title}</h4>
                        <p className="text-[10px] text-muted-foreground mt-0.5">{job.companyName} &bull; {job.location}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full flex items-center gap-0.5 flex-shrink-0">
                      <Sparkles className="w-2.5 h-2.5" />
                      {job.aiScore}%
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1 mt-3">
                    {job.skillsRequired.slice(0, 3).map((s, idx) => (
                      <span key={idx} className="text-[9px] font-semibold bg-muted text-muted-foreground px-2 py-0.5 rounded-md">{s}</span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-[10px] text-muted-foreground">
                    <span className="font-medium text-slate-700 dark:text-slate-350">{job.salary}</span>
                    {applied && <span className="font-bold text-emerald-500 flex items-center gap-0.5">Applied</span>}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* RIGHT PANEL: SELECTED JOB DETAIL VIEW (Desktop Only Segment / splitscreen) */}
      <div className="hidden md:flex flex-1 h-full flex-col bg-background overflow-y-auto scrollbar-thin">
        {selectedJob ? (
          <div className="p-6 space-y-6">
            {/* Header detail */}
            <div className="flex items-start justify-between gap-4 border-b border-border pb-6">
              <div className="flex items-start gap-4">
                <img src={selectedJob.companyLogo} alt={selectedJob.companyName} className="w-14 h-14 rounded-xl object-cover border border-border" />
                <div>
                  <h2 className="text-lg sm:text-xl font-black">{selectedJob.title}</h2>
                  <p className="text-xs text-primary font-bold mt-1 hover:underline cursor-pointer">{selectedJob.companyName}</p>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground mt-2">
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {selectedJob.location}</span>
                    <span className="flex items-center gap-1"><DollarSign className="w-4 h-4" /> {selectedJob.salary}</span>
                    <span className="flex items-center gap-1"><Briefcase className="w-4 h-4" /> {selectedJob.type}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button className="p-2 border border-border hover:bg-accent rounded-xl text-muted-foreground transition-all">
                  <Bookmark className="w-4.5 h-4.5" />
                </button>
                
                <button
                  onClick={() => handleApply(selectedJob.id)}
                  disabled={isApplied(selectedJob.id)}
                  className={`px-5 py-2 text-xs font-bold rounded-xl transition-all shadow-xs ${
                    isApplied(selectedJob.id)
                      ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 cursor-default"
                      : "bg-primary text-primary-foreground hover:bg-primary/95"
                  }`}
                >
                  {isApplied(selectedJob.id) ? "Applied Successfully" : "Apply to Role"}
                </button>
              </div>
            </div>

            {/* Grid details */}
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Left Details column */}
              <div className="lg:col-span-2 space-y-6">
                <div>
                  <h3 className="font-extrabold text-sm uppercase tracking-wider mb-2 text-slate-800 dark:text-slate-200">Role Description</h3>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-350">{selectedJob.description}</p>
                </div>

                <div>
                  <h3 className="font-extrabold text-sm uppercase tracking-wider mb-2 text-slate-800 dark:text-slate-200">Core Responsibilities</h3>
                  <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-350">
                    {selectedJob.responsibilities.map((r, idx) => (
                      <li key={idx} className="flex gap-2 items-start">
                        <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-extrabold text-sm uppercase tracking-wider mb-2 text-slate-800 dark:text-slate-200">Requirements & Qualifications</h3>
                  <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-350">
                    {selectedJob.requirements.map((req, idx) => (
                      <li key={idx} className="flex gap-2 items-start">
                        <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Details column */}
              <div className="space-y-6">
                {/* AI matching explanation card */}
                <div className="p-4 bg-primary/5 border border-primary/10 rounded-xl space-y-2.5">
                  <h4 className="text-xs font-bold text-primary flex items-center gap-1.5">
                    <Sparkles className="w-4.5 h-4.5" />
                    AI Match Explanation
                  </h4>
                  <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                    Your skills in <strong>React, TypeScript, Next.js, and Tailwind CSS</strong> align perfectly. You are missing ProseMirror knowledge. We calculated a <strong>{selectedJob.aiScore}%</strong> match score for this position.
                  </p>
                </div>

                {/* Recruiter profile info */}
                <div className="p-4 border border-border bg-muted/10 rounded-xl">
                  <h4 className="text-xs font-bold mb-3 uppercase tracking-wider text-muted-foreground">Hiring Recruiter</h4>
                  <div className="flex items-center gap-3">
                    <img src={selectedJob.recruiter.avatar} alt={selectedJob.recruiter.name} className="w-10 h-10 rounded-full object-cover border border-border" />
                    <div>
                      <p className="text-xs font-bold">{selectedJob.recruiter.name}</p>
                      <p className="text-[10px] text-muted-foreground">{selectedJob.recruiter.role}</p>
                    </div>
                  </div>
                  <button 
                    type="button" 
                    className="w-full flex items-center justify-center gap-1.5 mt-3 py-1.5 bg-muted hover:bg-accent border border-border rounded-lg text-[10px] font-semibold transition-all"
                  >
                    <MessageSquare className="w-3.5 h-3.5" /> Message Recruiter
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-muted-foreground text-xs">
            Select a job from the listing to view detailed requirements.
          </div>
        )}
      </div>
    </div>
  );
}
