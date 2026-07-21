"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMockData } from "@/context/MockDataContext";
import { 
  Sparkles, Briefcase, GraduationCap, Calendar, Clock, ArrowUpRight, 
  FileText, CheckCircle2, AlertCircle, HelpCircle, Eye, TrendingUp, Check
} from "lucide-react";
import { 
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar 
} from "recharts";

export default function CandidateDashboard() {
  const router = useRouter();
  const { 
    candidateProfile, jobs, internships, applications, interviews, resumeVersions, applyForOpportunity 
  } = useMockData();

  // Metrics
  const atsScore = resumeVersions[0]?.atsScore || 85;
  const employabilityScore = 92;
  const interviewReadiness = 85;
  const profileCompletion = 90;

  // Recharts Data
  const profileViewsData = [
    { name: "Mon", views: 12 },
    { name: "Tue", views: 24 },
    { name: "Wed", views: 18 },
    { name: "Thu", views: 35 },
    { name: "Fri", views: 28 },
    { name: "Sat", views: 15 },
    { name: "Sun", views: 22 }
  ];

  const matchData = [
    { name: "Stripe", score: 92 },
    { name: "Vercel", score: 96 },
    { name: "Notion", score: 84 }
  ];

  // Quick Action Functions
  const handleAskAI = () => router.push("/ai-assistant");
  const handleUploadResume = () => router.push("/resume-studio");
  const handleStartMock = () => router.push("/interview-center");

  // Get job applications for candidate
  const candidateApps = applications.filter(a => a.candidateId === "cand-default");
  
  // Recommended list
  const recommendedJobs = jobs.slice(0, 2);
  const recommendedInternships = internships.slice(0, 1);
  const upcomingInterviews = interviews.filter(i => i.status === "Upcoming");

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      {/* 1. WELCOME BANNER */}
      <div className="bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-400 p-6 sm:p-8 rounded-2xl text-white relative overflow-hidden shadow-xl shadow-blue-500/10">
        <div className="absolute top-[-30%] right-[-10%] w-[350px] h-[350px] bg-white/10 rounded-full blur-[70px] pointer-events-none" />
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 text-white text-xs font-semibold rounded-full mb-3">
            <Sparkles className="w-3.5 h-3.5 fill-white/20" />
            <span>AI Resume Optimization complete! ATS Compatibility: {atsScore}%</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Welcome back, {candidateProfile.name}!</h1>
          <p className="text-white/80 text-sm mt-2 leading-relaxed">
            Your dashboard is updated with today&apos;s matches. You have a {employabilityScore}% employability rating and {upcomingInterviews.length} upcoming interviews.
          </p>
        </div>
      </div>

      {/* 2. STATS OVERVIEW SECTION (Gauges / Scores) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* ATS Score card */}
        <div className="bg-card border border-border p-4 rounded-2xl flex items-center justify-between shadow-xs">
          <div>
            <span className="text-[10px] font-extrabold text-muted-foreground uppercase tracking-widest">Resume ATS Score</span>
            <p className="text-2xl sm:text-3xl font-black mt-1 text-primary">{atsScore}%</p>
            <span className="text-[10px] text-emerald-500 font-semibold flex items-center gap-1 mt-1">
              Top 10% on platform
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center border border-primary/10">
            <FileText className="w-6 h-6 text-primary" />
          </div>
        </div>

        {/* Employability Score card */}
        <div className="bg-card border border-border p-4 rounded-2xl flex items-center justify-between shadow-xs">
          <div>
            <span className="text-[10px] font-extrabold text-muted-foreground uppercase tracking-widest">Employability</span>
            <p className="text-2xl sm:text-3xl font-black mt-1 text-sky-500">{employabilityScore}%</p>
            <span className="text-[10px] text-emerald-500 font-semibold flex items-center gap-1 mt-1">
              +4% vs last week
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-sky-50/50 dark:bg-sky-950/20 flex items-center justify-center border border-sky-500/10">
            <TrendingUp className="w-6 h-6 text-sky-500" />
          </div>
        </div>

        {/* Interview Readiness card */}
        <div className="bg-card border border-border p-4 rounded-2xl flex items-center justify-between shadow-xs">
          <div>
            <span className="text-[10px] font-extrabold text-muted-foreground uppercase tracking-widest">Interview Prep</span>
            <p className="text-2xl sm:text-3xl font-black mt-1 text-amber-500">{interviewReadiness}%</p>
            <span className="text-[10px] text-muted-foreground font-semibold flex items-center gap-1 mt-1">
              2 mock exams done
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-500/5 flex items-center justify-center border border-amber-500/10">
            <Sparkles className="w-6 h-6 text-amber-500" />
          </div>
        </div>

        {/* Profile Completion card */}
        <div className="bg-card border border-border p-4 rounded-2xl flex items-center justify-between shadow-xs">
          <div>
            <span className="text-[10px] font-extrabold text-muted-foreground uppercase tracking-widest">Profile Status</span>
            <p className="text-2xl sm:text-3xl font-black mt-1 text-emerald-500">{profileCompletion}%</p>
            <span className="text-[10px] text-muted-foreground font-semibold flex items-center gap-1 mt-1">
              Add AWS badge to hit 100%
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-500/5 flex items-center justify-center border border-emerald-500/10">
            <CheckCircle2 className="w-6 h-6 text-emerald-500" />
          </div>
        </div>
      </div>

      {/* 3. MAIN ANALYTICS CHARTS & QUICK ACTIONS */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Profile Views Chart */}
        <div className="lg:col-span-2 bg-card border border-border p-6 rounded-2xl shadow-xs">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-bold text-base">Recruiter Search Visibility</h3>
              <p className="text-xs text-muted-foreground">Profile appearances in search queries this week</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-lg">
              <Eye className="w-3.5 h-3.5" />
              <span>+18% Views</span>
            </div>
          </div>
          
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={profileViewsData}>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--card))", 
                    borderColor: "hsl(var(--border))",
                    borderRadius: "12px",
                    fontSize: "12px"
                  }} 
                />
                <Line type="monotone" dataKey="views" stroke="hsl(var(--primary))" strokeWidth={3} activeDot={{ r: 6 }} dot={{ strokeWidth: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Actions Panel */}
        <div className="bg-card border border-border p-6 rounded-2xl shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-base mb-4">Quick Portals</h3>
            <div className="space-y-3">
              <button 
                onClick={handleUploadResume}
                className="w-full flex items-center justify-between p-3.5 border border-border hover:border-primary/30 hover:bg-muted/30 rounded-xl transition-all text-left"
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-xs font-bold">Resume Studio</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">Optimize keywords for ATS models</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
              </button>

              <button 
                onClick={handleAskAI}
                className="w-full flex items-center justify-between p-3.5 border border-border hover:border-primary/30 hover:bg-muted/30 rounded-xl transition-all text-left"
              >
                <div className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-amber-500 fill-amber-500/10" />
                  <div>
                    <p className="text-xs font-bold">AI Career Assistant</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">Review mock setups & roadmaps</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
              </button>

              <button 
                onClick={handleStartMock}
                className="w-full flex items-center justify-between p-3.5 border border-border hover:border-primary/30 hover:bg-muted/30 rounded-xl transition-all text-left"
              >
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-cyan-500" />
                  <div>
                    <p className="text-xs font-bold">Interview Center</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">Mock code practice & feedback</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-border bg-primary/5 p-3 rounded-xl border border-primary/10">
            <h4 className="text-xs font-bold text-primary flex items-center gap-1.5">
              <Sparkles className="w-4.5 h-4.5" />
              AI Recommendation
            </h4>
            <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400 mt-1">
              Add &ldquo;Docker&rdquo; and &ldquo;Kubernetes&rdquo; skills to your profile editor. Doing so will improve your match rate for Stripe by up to 14%.
            </p>
          </div>
        </div>
      </div>

      {/* 4. RECOMMENDED OPPORTUNITIES & RECENT APPLICATIONS */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recommended Jobs / Internships */}
        <div className="lg:col-span-2 space-y-6">
          {/* AI Recommended Jobs */}
          <div className="bg-card border border-border p-6 rounded-2xl shadow-xs">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-base">AI Recommended Roles</h3>
              <Link href="/jobs" className="text-xs text-primary hover:underline font-semibold">View all jobs</Link>
            </div>
            
            <div className="space-y-3.5">
              {recommendedJobs.map((job) => (
                <div key={job.id} className="p-4 border border-border hover:border-primary/20 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all">
                  <div className="flex items-start gap-3.5">
                    <img src={job.companyLogo} alt={job.companyName} className="w-10 h-10 rounded-lg object-cover border border-border" />
                    <div>
                      <h4 className="font-bold text-sm leading-snug">{job.title}</h4>
                      <p className="text-xs text-muted-foreground mt-0.5">{job.companyName} &bull; {job.location}</p>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {job.skillsRequired.slice(0, 3).map((s, idx) => (
                          <span key={idx} className="text-[10px] font-semibold bg-muted px-2 py-0.5 rounded-md">{s}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2">
                    <span className="text-xs font-bold text-primary bg-primary/10 border border-primary/20 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      {job.aiScore}% Match
                    </span>
                    <button 
                      onClick={() => applyForOpportunity(job.id, true)}
                      className="text-xs font-bold px-3 py-1.5 bg-primary text-primary-foreground hover:bg-primary/95 rounded-lg transition-all"
                    >
                      Quick Apply
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Applications & Scheduled Interviews */}
        <div className="space-y-6">
          {/* Applications list */}
          <div className="bg-card border border-border p-6 rounded-2xl shadow-xs">
            <h3 className="font-bold text-base mb-4">Active Application Status</h3>
            <div className="space-y-3.5">
              {candidateApps.length === 0 ? (
                <p className="text-xs text-muted-foreground py-4 text-center">No active applications yet.</p>
              ) : (
                candidateApps.slice(0, 3).map((app) => {
                  const job = jobs.find(j => j.id === app.jobId) || internships.find(i => i.id === app.internshipId);
                  return (
                    <div key={app.id} className="flex justify-between items-center text-xs">
                      <div>
                        <p className="font-bold truncate max-w-[150px]">{job?.title || "Application"}</p>
                        <p className="text-[10px] text-muted-foreground mt-0.5">{job?.companyName}</p>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full font-bold text-[9px] ${
                        app.stage === "Applied"
                          ? "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                          : app.stage === "AI Screening"
                            ? "bg-blue-500/10 border border-blue-500/20 text-blue-600"
                            : app.stage === "Shortlisted"
                              ? "bg-purple-500/10 border border-purple-500/20 text-purple-600"
                              : "bg-emerald-500/10 border border-emerald-500/20 text-emerald-600"
                      }`}>
                        {app.stage}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Upcoming Interview */}
          <div className="bg-card border border-border p-6 rounded-2xl shadow-xs">
            <h3 className="font-bold text-base mb-4">Upcoming Schedule</h3>
            <div className="space-y-3">
              {upcomingInterviews.length === 0 ? (
                <div className="text-center py-6 text-xs text-muted-foreground">
                  No upcoming interviews. Ask AI to schedule a mock challenge.
                </div>
              ) : (
                upcomingInterviews.map((int) => (
                  <div key={int.id} className="p-3 border border-border bg-muted/20 rounded-xl space-y-2 text-xs">
                    <div className="flex justify-between items-center">
                      <strong className="font-bold text-slate-900 dark:text-slate-100">{int.title}</strong>
                      <span className="text-[10px] font-semibold text-amber-600 bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded-md">
                        {int.type}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-[10px] flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {int.date} at {int.time}
                    </p>
                    <p className="text-[10px] text-slate-700 dark:text-slate-300">
                      Interviewer: <strong>{int.interviewer}</strong>
                    </p>
                    {int.link && (
                      <a 
                        href={`https://${int.link}`} 
                        target="_blank" 
                        rel="noreferrer"
                        className="block text-center py-1 bg-primary text-primary-foreground font-bold rounded-lg text-[10px] hover:bg-primary/95 transition-all mt-2"
                      >
                        Join Room
                      </a>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
