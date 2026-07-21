"use client";

import React, { useState } from "react";
import { useMockData, Job } from "@/context/MockDataContext";
import { 
  Sparkles, Briefcase, Plus, Save, X, Trash2, MapPin, 
  DollarSign, Check, Calendar, PlusCircle
} from "lucide-react";

export default function RecruiterJobsPage() {
  const { jobs, applications, addNotification } = useMockData();
  const [activeTab, setActiveTab] = useState<"list" | "create">("list");

  // Form states for creating a job
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("San Francisco, CA");
  const [type, setType] = useState<Job["type"]>("Full-Time");
  const [salary, setSalary] = useState("$120,000 - $150,000 / year");
  const [expLevel, setExpLevel] = useState<Job["experienceLevel"]>("Mid");
  const [skillsText, setSkillsText] = useState("React, TypeScript, Node.js");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCreateJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;

    setLoading(true);
    setTimeout(() => {
      const newJob: Job = {
        id: `job-${Date.now()}`,
        companyId: "stripe",
        companyName: "Stripe",
        companyLogo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=128",
        title,
        location,
        type,
        salary,
        experienceLevel: expLevel,
        skillsRequired: skillsText.split(",").map(s => s.trim()).filter(Boolean),
        aiScore: Math.floor(Math.random() * 15) + 80,
        description,
        responsibilities: [
          "Maintain high unit and integration test coverage across the stack.",
          "Lead modular feature design and collaborate closely with APIs teams."
        ],
        requirements: [
          "3+ years of professional software engineering experience.",
          "Proficiency in modern JavaScript/TypeScript, React, and CSS paradigms."
        ],
        benefits: ["Full Medical coverage", "Flexible hybrid schedule", "Stock option plan"],
        deadline: new Date(Date.now() + 30*24*60*60*1000).toISOString().split("T")[0],
        category: "Full Stack",
        recruiter: {
          name: "Sophia Martinez",
          role: "Lead Recruiter",
          avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=128"
        }
      };

      // Add to our global state
      jobs.push(newJob);

      addNotification(
        "success", 
        "Job Opportunity Published", 
        `'${title}' was successfully published. Candidates can now match and apply.`
      );

      // Reset
      setTitle("");
      setDescription("");
      setSkillsText("React, TypeScript, Node.js");
      setLoading(false);
      setActiveTab("list");
    }, 800);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-4xl mx-auto">
      {/* Tab Header Controls */}
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black tracking-tight flex items-center gap-2">
            <Briefcase className="w-6 h-6 text-primary" />
            Jobs Manager
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Create new vacancies or review existing listing applications.
          </p>
        </div>

        <div className="flex gap-2 bg-muted p-1 rounded-xl border border-border">
          <button
            onClick={() => setActiveTab("list")}
            className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${
              activeTab === "list" ? "bg-card shadow-xs text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Active Postings ({jobs.length})
          </button>
          <button
            onClick={() => setActiveTab("create")}
            className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
              activeTab === "create" ? "bg-card shadow-xs text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            Publish Role
          </button>
        </div>
      </div>

      {/* RENDER LIST TAB */}
      {activeTab === "list" && (
        <div className="space-y-4">
          {jobs.map((job) => {
            const jobApps = applications.filter(a => a.jobId === job.id);
            return (
              <div 
                key={job.id} 
                className="bg-card border border-border p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs"
              >
                <div className="flex items-start gap-4">
                  <img src={job.companyLogo} alt={job.companyName} className="w-10 h-10 rounded-lg object-cover border border-border" />
                  <div>
                    <h3 className="font-bold text-sm leading-snug">{job.title}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{job.companyName} &bull; {job.location}</p>
                    <div className="flex flex-wrap gap-1 mt-2.5">
                      {job.skillsRequired.slice(0, 3).map((s, idx) => (
                        <span key={idx} className="text-[9px] font-semibold bg-muted text-muted-foreground px-2 py-0.5 rounded-md">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center sm:flex-col sm:items-end justify-between gap-2.5">
                  <div className="text-right">
                    <span className="text-[10px] text-muted-foreground font-semibold">Active Applicants</span>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200 mt-0.5">{jobApps.length} candidates</p>
                  </div>
                  <span className="text-[9px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-lg border border-emerald-500/20">
                    Live Platform
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* RENDER CREATE TAB */}
      {activeTab === "create" && (
        <form onSubmit={handleCreateJob} className="bg-card border border-border p-6 rounded-2xl shadow-xs space-y-4 animate-in fade-in duration-200">
          <h2 className="text-base font-extrabold flex items-center gap-1.5">
            <PlusCircle className="w-5 h-5 text-primary" /> Add New Opportunity
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                Job Position Title
              </label>
              <input
                required
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Senior Frontend Engineer"
                className="w-full px-3.5 py-2.5 bg-muted/20 border border-border rounded-xl text-xs outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                Office Location
              </label>
              <input
                required
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-muted/20 border border-border rounded-xl text-xs outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                Job Type
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as any)}
                className="w-full px-3.5 py-2.5 border border-border bg-card rounded-xl text-xs outline-none"
              >
                <option value="Full-Time">Full-Time</option>
                <option value="Part-Time">Part-Time</option>
                <option value="Contract">Contract</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                Estimated Salary
              </label>
              <input
                required
                type="text"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-muted/20 border border-border rounded-xl text-xs outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                Required Technical Skills (Comma separated)
              </label>
              <input
                required
                type="text"
                value={skillsText}
                onChange={(e) => setSkillsText(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-muted/20 border border-border rounded-xl text-xs outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                Target Experience level
              </label>
              <select
                value={expLevel}
                onChange={(e) => setExpLevel(e.target.value as any)}
                className="w-full px-3.5 py-2.5 border border-border bg-card rounded-xl text-xs outline-none"
              >
                <option value="Entry">Entry level</option>
                <option value="Mid">Mid Level</option>
                <option value="Senior">Senior Level</option>
                <option value="Lead">Lead Engineer</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
              Role description
            </label>
            <textarea
              required
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the payment team scope, target projects, and developer profile..."
              className="w-full p-3.5 bg-muted/20 border border-border rounded-xl text-xs outline-none focus:border-primary"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-primary hover:bg-primary/95 text-primary-foreground font-bold text-xs rounded-xl shadow-md transition-all"
          >
            {loading ? "Publishing..." : "Publish Job Opening"}
          </button>
        </form>
      )}
    </div>
  );
}
