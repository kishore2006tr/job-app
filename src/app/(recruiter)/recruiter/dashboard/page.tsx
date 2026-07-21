"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMockData } from "@/context/MockDataContext";
import { 
  Sparkles, Briefcase, Users, Calendar, ArrowUpRight, CheckCircle2, 
  FileText, Clock, BarChart3, TrendingUp, UserPlus
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

export default function RecruiterDashboard() {
  const router = useRouter();
  const { applications, jobs, interviews } = useMockData();

  // Metrics calculations
  const totalApplied = applications.length;
  const avgAts = Math.round(applications.reduce((acc, curr) => acc + curr.atsScore, 0) / (totalApplied || 1));
  const activePostings = jobs.length;
  const upcomingSchedules = interviews.filter(i => i.status === "Upcoming").length;

  // Recharts Sourcing Channels Data
  const sourcingData = [
    { name: "Direct", candidates: 18, fill: "hsl(var(--primary))" },
    { name: "University", candidates: 25, fill: "#38BDF8" },
    { name: "LinkedIn Referral", candidates: 12, fill: "#60A5FA" },
    { name: "Mock center match", candidates: 8, fill: "#818CF8" }
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      {/* 1. HEADER BANNER */}
      <div className="bg-gradient-to-r from-violet-600 via-indigo-500 to-blue-500 p-6 sm:p-8 rounded-2xl text-white relative overflow-hidden shadow-xl shadow-indigo-500/10">
        <div className="absolute top-[-30%] right-[-10%] w-[350px] h-[350px] bg-white/10 rounded-full blur-[70px] pointer-events-none" />
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 text-white text-xs font-semibold rounded-full mb-3">
            <Sparkles className="w-3.5 h-3.5 fill-white/20" />
            <span>AI Automated Screening Active: {applications.filter(a => a.stage === "AI Screening").length} profiles waiting</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Sophia&apos;s Recruiting Portal</h1>
          <p className="text-white/80 text-sm mt-2 leading-relaxed">
            Manage your company pipelines and inspect candidate evaluations. You currently have {totalApplied} active applicants across {activePostings} open positions.
          </p>
        </div>
      </div>

      {/* 2. STATS GRID */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border border-border p-4 rounded-2xl flex items-center justify-between shadow-xs">
          <div>
            <span className="text-[10px] font-extrabold text-muted-foreground uppercase tracking-widest">Active Postings</span>
            <p className="text-2xl sm:text-3xl font-black mt-1 text-primary">{activePostings}</p>
            <span className="text-[10px] text-primary font-semibold flex items-center gap-1 mt-1">
              Stripe Payments team
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center border border-primary/10">
            <Briefcase className="w-6 h-6 text-primary" />
          </div>
        </div>

        <div className="bg-card border border-border p-4 rounded-2xl flex items-center justify-between shadow-xs">
          <div>
            <span className="text-[10px] font-extrabold text-muted-foreground uppercase tracking-widest">Total Applicants</span>
            <p className="text-2xl sm:text-3xl font-black mt-1 text-indigo-500">{totalApplied}</p>
            <span className="text-[10px] text-emerald-500 font-semibold flex items-center gap-1 mt-1">
              +14% new applications
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-indigo-500/5 flex items-center justify-center border border-indigo-500/10">
            <Users className="w-6 h-6 text-indigo-500" />
          </div>
        </div>

        <div className="bg-card border border-border p-4 rounded-2xl flex items-center justify-between shadow-xs">
          <div>
            <span className="text-[10px] font-extrabold text-muted-foreground uppercase tracking-widest">Avg ATS Metric</span>
            <p className="text-2xl sm:text-3xl font-black mt-1 text-emerald-500">{avgAts}%</p>
            <span className="text-[10px] text-muted-foreground font-semibold flex items-center gap-1 mt-1">
              Optimized profiles
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-500/5 flex items-center justify-center border border-emerald-500/10">
            <FileText className="w-6 h-6 text-emerald-500" />
          </div>
        </div>

        <div className="bg-card border border-border p-4 rounded-2xl flex items-center justify-between shadow-xs">
          <div>
            <span className="text-[10px] font-extrabold text-muted-foreground uppercase tracking-widest">Schedules Active</span>
            <p className="text-2xl sm:text-3xl font-black mt-1 text-amber-500">{upcomingSchedules}</p>
            <span className="text-[10px] text-muted-foreground font-semibold flex items-center gap-1 mt-1">
              Google Meet integrations
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-500/5 flex items-center justify-center border border-amber-500/10">
            <Calendar className="w-6 h-6 text-amber-500" />
          </div>
        </div>
      </div>

      {/* 3. CHART & PIPELINE REDIRECTS */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Sourcing channels bar chart */}
        <div className="lg:col-span-2 bg-card border border-border p-6 rounded-2xl shadow-xs">
          <h3 className="font-bold text-base mb-2">Candidate Sourcing Allocation</h3>
          <p className="text-xs text-muted-foreground mb-6">Distribution of talent origins in Active Pipelines</p>
          
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sourcingData}>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: "transparent" }}
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--card))", 
                    borderColor: "hsl(var(--border))",
                    borderRadius: "12px",
                    fontSize: "12px"
                  }} 
                />
                <Bar dataKey="candidates" radius={[6, 6, 0, 0]}>
                  {sourcingData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recruiter Workspace Quick Links */}
        <div className="bg-card border border-border p-6 rounded-2xl shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-base mb-4">Pipeline Actions</h3>
            <div className="space-y-3.5">
              <Link 
                href="/recruiter/pipeline"
                className="w-full flex items-center justify-between p-4 border border-border hover:border-primary/45 hover:bg-muted/30 rounded-xl transition-all"
              >
                <div className="flex items-center gap-3">
                  <BarChart3 className="w-5 h-5 text-indigo-500" />
                  <div className="text-left">
                    <p className="text-xs font-bold">Interactive Kanban Pipeline</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">Drag-and-drop candidates across stages</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
              </Link>

              <Link 
                href="/recruiter/jobs"
                className="w-full flex items-center justify-between p-4 border border-border hover:border-primary/45 hover:bg-muted/30 rounded-xl transition-all"
              >
                <div className="flex items-center gap-3">
                  <UserPlus className="w-5 h-5 text-primary" />
                  <div className="text-left">
                    <p className="text-xs font-bold">Create New Job Opening</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">Publish roles directly to Job boards</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
              </Link>
            </div>
          </div>

          <div className="p-3 border border-indigo-500/10 bg-indigo-500/5 rounded-xl border border-border mt-6">
            <h4 className="text-xs font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
              <Sparkles className="w-4.5 h-4.5" />
              Hiring Optimizer
            </h4>
            <p className="text-[10px] leading-relaxed text-slate-600 dark:text-slate-400 mt-1">
              ATS scanner detected high density of Next.js matching metrics inside <strong>Alex Rivera&apos;s</strong> profile. Recommend moving to Assessment phase.
            </p>
          </div>
        </div>
      </div>

      {/* 4. ACTIVE APPLICANTS TABLE/LIST */}
      <div className="bg-card border border-border p-6 rounded-2xl shadow-xs">
        <h3 className="font-bold text-base mb-4">Active Sourced Applicants</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-border text-muted-foreground font-semibold uppercase tracking-wider text-[9px] pb-3">
                <th className="py-2.5">Candidate</th>
                <th>Target Position</th>
                <th>ATS Index</th>
                <th>Match Score</th>
                <th>Status Stage</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app.id} className="border-b border-border last:border-0 hover:bg-muted/20 transition-all">
                  <td className="py-3 flex items-center gap-2.5">
                    <img src={app.candidateAvatar} alt={app.candidateName} className="w-8 h-8 rounded-full object-cover border border-border" />
                    <div>
                      <p className="font-bold">{app.candidateName}</p>
                      <p className="text-[10px] text-muted-foreground">{app.candidateEmail}</p>
                    </div>
                  </td>
                  <td>{jobs.find(j => j.id === app.jobId)?.title || "Stripe Payment Engineer"}</td>
                  <td className="font-bold text-slate-800 dark:text-slate-200">{app.atsScore}%</td>
                  <td className="font-bold text-primary">{app.matchScore}%</td>
                  <td>
                    <span className="px-2 py-0.5 rounded-full font-bold text-[9px] bg-primary/10 text-primary border border-primary/20">
                      {app.stage}
                    </span>
                  </td>
                  <td className="text-right">
                    <Link 
                      href="/recruiter/pipeline" 
                      className="text-xs text-primary font-bold hover:underline"
                    >
                      Open Pipeline
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
