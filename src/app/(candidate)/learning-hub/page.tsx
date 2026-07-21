"use client";

import React, { useState } from "react";
import { useMockData } from "@/context/MockDataContext";
import { 
  BookOpen, Sparkles, Award, CheckCircle, ArrowRight, 
  Layout, Monitor, Palette, ExternalLink, Code2, Globe, Heart
} from "lucide-react";

export default function LearningHubPage() {
  const { learningPaths, completeLearningStep, candidateProfile } = useMockData();
  const [activeTab, setActiveTab] = useState<"learn" | "portfolio">("learn");

  // Portfolio Builder configuration states
  const [selectedTemplate, setSelectedTemplate] = useState("glassmorphism");
  const [primaryColor, setPrimaryColor] = useState("#3B82F6");
  const [showProjects, setShowProjects] = useState(true);

  // Predefined templates styling mock
  const templates = [
    { id: "glassmorphism", name: "Glassmorphism Blue", desc: "Glossy card overlaps with glowing backgrounds" },
    { id: "minimal", name: "Minimalist Slate", desc: "Clean typography, light backgrounds, raw borders" },
    { id: "terminal", name: "Hacker Terminal", desc: "Dark mode, monospace fonts, green colors" }
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-6xl mx-auto">
      {/* 1. PORTAL HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-card border border-border p-6 rounded-2xl shadow-xs">
        <div>
          <h1 className="text-xl sm:text-2xl font-black tracking-tight flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-primary" />
            Learning & Portfolio Studio
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Complete curriculum challenges, collect badges, or deploy a customizable portfolio site directly from your profile.
          </p>
        </div>

        <div className="flex bg-muted p-1 rounded-xl border border-border">
          <button
            onClick={() => setActiveTab("learn")}
            className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${
              activeTab === "learn" ? "bg-card shadow-xs text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Learning Hub
          </button>
          <button
            onClick={() => setActiveTab("portfolio")}
            className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
              activeTab === "portfolio" ? "bg-card shadow-xs text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Layout className="w-3.5 h-3.5" />
            Portfolio Builder
          </button>
        </div>
      </div>

      {/* 2. RENDER HUB TAB */}
      {activeTab === "learn" && (
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main paths listing */}
          <div className="lg:col-span-2 space-y-6">
            {learningPaths.map((path) => (
              <div key={path.id} className="bg-card border border-border p-6 rounded-2xl shadow-xs space-y-4">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <span className="text-[10px] font-extrabold text-primary bg-primary/10 px-2 py-0.5 rounded-full tracking-wider uppercase">
                      {path.category}
                    </span>
                    <h3 className="font-bold text-base mt-2">{path.title}</h3>
                  </div>
                  
                  <div className="text-right flex-shrink-0">
                    <span className="text-sm font-black text-slate-800 dark:text-slate-200">{path.progress}%</span>
                    <p className="text-[9px] text-muted-foreground font-semibold">Completed</p>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-primary h-full rounded-full transition-all duration-300" style={{ width: `${path.progress}%` }} />
                </div>

                {/* Steps checklist */}
                <div className="space-y-2 pt-2">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Course Curriculum</p>
                  {path.steps.map((step) => (
                    <div 
                      key={step.id}
                      onClick={() => { if (!step.completed) completeLearningStep(path.id, step.id); }}
                      className={`p-3 border rounded-xl flex items-center justify-between transition-all select-none ${
                        step.completed 
                          ? "bg-emerald-500/5 border-emerald-500/20 text-slate-500 dark:text-slate-400 cursor-default" 
                          : "bg-card border-border hover:border-primary/45 hover:bg-primary/5 cursor-pointer"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <CheckCircle className={`w-4.5 h-4.5 ${step.completed ? "text-emerald-500 fill-emerald-500/10" : "text-muted-foreground/60"}`} />
                        <span className="text-xs font-semibold">{step.title}</span>
                      </div>
                      <span className="text-[9px] font-extrabold uppercase bg-muted px-1.5 py-0.5 rounded-md text-muted-foreground">{step.type}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Badges sidebar */}
          <div className="space-y-6">
            <div className="bg-card border border-border p-6 rounded-2xl shadow-xs space-y-4">
              <h3 className="font-bold text-base flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-500" />
                Profile Badges & Certs
              </h3>
              <p className="text-xs text-muted-foreground">Complete challenges to verify capabilities and push skills to recruiters.</p>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3 border border-border bg-slate-50/50 dark:bg-slate-900/30 rounded-xl text-center space-y-2">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary text-sm font-black">
                    N15
                  </div>
                  <p className="text-[10px] font-bold">NextJS 15 Core</p>
                  <span className="text-[8px] font-bold text-emerald-500 uppercase">Verified</span>
                </div>

                <div className="p-3 border border-border bg-slate-50/50 dark:bg-slate-900/30 rounded-xl text-center space-y-2 opacity-50">
                  <div className="w-10 h-10 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto text-amber-500 text-sm font-black">
                    R
                  </div>
                  <p className="text-[10px] font-bold">Rust Compiler</p>
                  <span className="text-[8px] font-bold text-muted-foreground uppercase">Locked</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. RENDER PORTFOLIO TAB */}
      {activeTab === "portfolio" && (
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Settings panel */}
          <div className="lg:col-span-2 bg-card border border-border p-6 rounded-2xl shadow-xs space-y-6">
            <div>
              <h3 className="font-bold text-base mb-1.5 flex items-center gap-1.5">
                <Palette className="w-5 h-5 text-primary" /> Configuration
              </h3>
              <p className="text-xs text-muted-foreground">Personalize template structures and color overlays.</p>
            </div>

            {/* Template select */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-muted-foreground uppercase">Target Layout Template</label>
              <div className="space-y-2">
                {templates.map((temp) => (
                  <div
                    key={temp.id}
                    onClick={() => setSelectedTemplate(temp.id)}
                    className={`p-3 border rounded-xl cursor-pointer transition-all ${
                      selectedTemplate === temp.id 
                        ? "border-primary bg-primary/5 shadow-xs" 
                        : "border-border hover:bg-muted/30"
                    }`}
                  >
                    <p className="text-xs font-bold">{temp.name}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{temp.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Primary color select */}
            <div className="space-y-2.5">
              <label className="block text-xs font-semibold text-muted-foreground uppercase">Primary Tint Color</label>
              <div className="flex gap-2">
                {["#3B82F6", "#6366F1", "#10B981", "#F59E0B", "#EF4444"].map((c) => (
                  <button
                    key={c}
                    onClick={() => setPrimaryColor(c)}
                    className={`w-7 h-7 rounded-full transition-transform ${primaryColor === c ? "scale-115 ring-2 ring-offset-2 ring-primary" : ""}`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>

            {/* Toggle components */}
            <div className="flex items-center justify-between p-3 border border-border rounded-xl">
              <div>
                <p className="text-xs font-bold">Include Project Grid</p>
                <p className="text-[10px] text-muted-foreground">Display Linear task project credentials</p>
              </div>
              <input
                type="checkbox"
                checked={showProjects}
                onChange={(e) => setShowProjects(e.target.checked)}
                className="w-4 h-4 rounded text-primary focus:ring-primary border-border"
              />
            </div>
            
            <button
              onClick={() => window.open(`https://${candidateProfile.portfolioUrl}`, "_blank")}
              className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-primary text-primary-foreground font-bold text-xs rounded-xl shadow-md transition-all shadow-primary/10"
            >
              <Globe className="w-4 h-4" />
              Publish Live Portfolio Site
            </button>
          </div>

          {/* Sandbox Live preview panel */}
          <div className="lg:col-span-3 bg-slate-950 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between h-[520px] text-slate-100 overflow-hidden relative font-sans">
            {/* Window title bar mock */}
            <div className="absolute top-0 left-0 right-0 h-10 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-4 z-10">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              </div>
              <span className="text-[10px] font-mono text-slate-500 truncate max-w-[180px]">{candidateProfile.portfolioUrl}</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
            </div>

            {/* Simulated website frame output */}
            <div className="flex-1 mt-6 pt-4 overflow-y-auto p-4 space-y-4">
              {/* Glassmorphism rendering layout */}
              {selectedTemplate === "glassmorphism" && (
                <div className="space-y-4 p-4 rounded-xl border border-slate-800/80 bg-slate-900/35 backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <img src={candidateProfile.avatarUrl} alt="" className="w-11 h-11 rounded-full object-cover border-2 border-primary" style={{ borderColor: primaryColor }} />
                    <div>
                      <h4 className="font-bold text-sm">{candidateProfile.name}</h4>
                      <p className="text-[10px] text-muted-foreground">{candidateProfile.title}</p>
                    </div>
                  </div>
                  <p className="text-[10px] leading-relaxed text-slate-400">{candidateProfile.about}</p>
                  
                  {showProjects && candidateProfile.projects.length > 0 && (
                    <div className="space-y-2 pt-2 border-t border-slate-800/60">
                      <p className="text-[9px] font-bold text-muted-foreground uppercase">Key Projects</p>
                      {candidateProfile.projects.map((p, idx) => (
                        <div key={idx} className="p-2 border border-slate-800 bg-slate-900/50 rounded-lg">
                          <p className="text-[10px] font-bold text-white">{p.title}</p>
                          <p className="text-[9px] text-slate-400 mt-0.5">{p.description}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Minimal Slate layout */}
              {selectedTemplate === "minimal" && (
                <div className="space-y-3 p-4 bg-white text-slate-900 border border-slate-200 rounded-xl font-sans">
                  <h4 className="font-black text-base tracking-tight">{candidateProfile.name}</h4>
                  <p className="text-[10px] text-slate-500 font-semibold">{candidateProfile.title}</p>
                  <p className="text-[10px] leading-relaxed text-slate-600 border-t border-slate-100 pt-3">{candidateProfile.about}</p>
                  
                  {showProjects && candidateProfile.projects.map((p, idx) => (
                    <div key={idx} className="pt-2 border-t border-slate-100">
                      <span className="text-[9px] font-bold underline">{p.title}</span>
                      <p className="text-[9px] text-slate-500">{p.description}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Terminal layout */}
              {selectedTemplate === "terminal" && (
                <div className="space-y-2 p-4 bg-slate-950 text-emerald-400 border border-emerald-950/80 rounded-xl font-mono text-[10px]">
                  <p>&gt; cat profile.json</p>
                  <div className="pl-3 space-y-1 text-slate-300">
                    <p>&quot;name&quot;: &quot;{candidateProfile.name}&quot;,</p>
                    <p>&quot;title&quot;: &quot;{candidateProfile.title}&quot;,</p>
                    <p>&quot;location&quot;: &quot;{candidateProfile.location}&quot;</p>
                  </div>
                  <p>&gt; load_projects --active</p>
                  {showProjects && (
                    <div className="pl-3 text-emerald-500">
                      <p>&gt; Loaded: {candidateProfile.projects[0]?.title}</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Footer indicator */}
            <div className="text-center text-[9px] text-slate-500 flex items-center justify-center gap-1">
              <span>Template: <strong className="text-slate-400 capitalize">{selectedTemplate}</strong></span>
              <span>&bull;</span>
              <span>Primary: <strong style={{ color: primaryColor }}>{primaryColor}</strong></span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
