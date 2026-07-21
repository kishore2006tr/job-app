"use client";

import React, { useState } from "react";
import { useMockData } from "@/context/MockDataContext";
import { 
  GraduationCap, MapPin, Sparkles, Award, Users, BookOpen, Clock, 
  DollarSign, Check, X, ShieldAlert, Award as AwardIcon, Lightbulb
} from "lucide-react";

export default function InternshipPortalPage() {
  const { internships, applyForOpportunity, applications } = useMockData();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [applySuccess, setApplySuccess] = useState<string | null>(null);

  const categories = ["All", "Summer", "AI/ML", "Full Stack", "Remote", "Cybersecurity", "Cloud", "Research"];

  // Filter internships
  const filteredInternships = internships.filter(intern => {
    if (selectedCategory === "All") return true;
    if (selectedCategory === "AI/ML" && intern.category === "AI/ML") return true;
    if (selectedCategory === "Summer" && intern.category === "Summer") return true;
    if (selectedCategory === "Full Stack" && intern.category === "Full Stack") return true;
    if (selectedCategory === "Remote" && intern.category === "Remote") return true;
    return intern.category.toLowerCase().includes(selectedCategory.toLowerCase());
  });

  const handleApply = (id: string) => {
    applyForOpportunity(id, false);
  };

  const isApplied = (id: string) => {
    return applications.some(a => a.internshipId === id && a.candidateId === "cand-default");
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="bg-card border border-border p-6 rounded-2xl shadow-xs">
        <h1 className="text-xl sm:text-2xl font-black tracking-tight flex items-center gap-2">
          <GraduationCap className="w-6 h-6 text-primary" />
          High-Growth Internship Portal
        </h1>
        <p className="text-xs text-muted-foreground mt-1">
          Explore stipend-backed positions with dedicated mentorship programs and pre-placement offers (PPO).
        </p>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 mt-5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 text-xs font-bold rounded-full transition-all border ${
                selectedCategory === cat
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-muted/30 border-border hover:bg-muted text-muted-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Internships Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {filteredInternships.map((intern) => {
          const applied = isApplied(intern.id);
          return (
            <div 
              key={intern.id} 
              className="bg-card border border-border rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              {/* Top Details Header */}
              <div className="p-5 space-y-4">
                <div className="flex justify-between items-start gap-4">
                  <div className="flex items-center gap-3">
                    <img src={intern.companyLogo} alt={intern.companyName} className="w-10 h-10 rounded-lg object-cover border border-border" />
                    <div>
                      <h3 className="font-extrabold text-sm leading-snug">{intern.title}</h3>
                      <p className="text-xs text-primary font-bold">{intern.companyName} &bull; {intern.location}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full flex items-center gap-0.5">
                    <Sparkles className="w-2.5 h-2.5" />
                    {intern.aiScore}% Match
                  </span>
                </div>

                {/* Performance Indicators */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 bg-muted/30 border border-border rounded-xl flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-emerald-500" />
                    <div>
                      <p className="text-[9px] text-muted-foreground leading-none font-semibold">Stipend</p>
                      <p className="font-bold text-slate-800 dark:text-slate-200 mt-1">{intern.stipend}</p>
                    </div>
                  </div>
                  <div className="p-2.5 bg-muted/30 border border-border rounded-xl flex items-center gap-2">
                    <Clock className="w-4 h-4 text-cyan-500" />
                    <div>
                      <p className="text-[9px] text-muted-foreground leading-none font-semibold">Duration</p>
                      <p className="font-bold text-slate-800 dark:text-slate-200 mt-1">{intern.duration}</p>
                    </div>
                  </div>
                </div>

                {/* Mentor Widget */}
                <div className="p-3 border border-border bg-slate-50/50 dark:bg-slate-900/30 rounded-xl space-y-1.5">
                  <span className="text-[9px] font-extrabold text-muted-foreground uppercase tracking-widest">Mentor Leader</span>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center font-bold text-[10px] text-primary">
                      {intern.mentorName.charAt(0)}
                    </div>
                    <p className="text-xs font-bold">{intern.mentorName} <span className="text-[10px] text-muted-foreground font-normal">({intern.mentorRole})</span></p>
                  </div>
                </div>

                {/* Skills details */}
                <div className="space-y-1.5">
                  <span className="text-[9px] font-extrabold text-muted-foreground uppercase tracking-widest">Learning Outcomes</span>
                  <ul className="space-y-1 text-[11px] text-slate-600 dark:text-slate-400">
                    {intern.learningOutcomes.slice(0, 2).map((item, idx) => (
                      <li key={idx} className="flex gap-1.5 items-start">
                        <Check className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action footer */}
              <div className="px-5 py-4 border-t border-border bg-muted/10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-[10px] text-slate-600 dark:text-slate-400 font-semibold">
                  {intern.hasPPO && <span className="text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded-lg">PPO Eligible</span>}
                  {intern.hasCertificate && <span className="text-indigo-500 bg-indigo-500/10 px-1.5 py-0.5 rounded-lg">Certificate</span>}
                </div>
                
                <button
                  onClick={() => handleApply(intern.id)}
                  disabled={applied}
                  className={`px-4 py-1.5 text-xs font-bold rounded-xl transition-all shadow-xs ${
                    applied
                      ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 cursor-default"
                      : "bg-primary text-primary-foreground hover:bg-primary/95"
                  }`}
                >
                  {applied ? "Applied" : "Apply Now"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
