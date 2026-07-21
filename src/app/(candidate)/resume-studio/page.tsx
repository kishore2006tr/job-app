"use client";

import React, { useState, useRef } from "react";
import { useMockData } from "@/context/MockDataContext";
import { 
  Sparkles, UploadCloud, FileText, CheckCircle2, ChevronRight, 
  RefreshCcw, AlertTriangle, Check, X, Download, Columns, FileQuestion, ArrowRight
} from "lucide-react";
import { ResponsiveContainer, RadialBarChart, RadialBar, Legend, BarChart, Bar, Cell, XAxis, Tooltip } from "recharts";
import confetti from "canvas-confetti";

export default function ResumeStudioPage() {
  const { resumeVersions, uploadResume, deleteResume, addNotification } = useMockData();
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [selectedVersionId, setSelectedVersionId] = useState(resumeVersions[0]?.id || "");
  const [compareMode, setCompareMode] = useState(false);
  const [compareVersionId, setCompareVersionId] = useState("");
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const selectedVersion = resumeVersions.find(r => r.id === selectedVersionId) || resumeVersions[0];
  const compareVersion = resumeVersions.find(r => r.id === compareVersionId);

  // Drag and drop event handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file: File) => {
    setUploading(true);
    addNotification("info", "Scanning Resume", `Running ATS analysis models on ${file.name}...`);
    
    // Simulate ATS scanning sequence
    setTimeout(() => {
      uploadResume(file.name);
      setUploading(false);
      // Select the newly uploaded version
      if (resumeVersions.length > 0) {
        setSelectedVersionId(resumeVersions[0].id);
      }
    }, 2000);
  };

  const triggerUploadInput = () => {
    fileInputRef.current?.click();
  };

  const handleExportPDF = () => {
    confetti({
      particleCount: 80,
      spread: 60,
      colors: ["#3B82F6", "#60A5FA", "#38BDF8"]
    });
    addNotification("success", "PDF Generated", `Successfully exported ${selectedVersion?.name} to PDF format.`);
  };

  // Chart Data preparation
  const getChartData = (ver: typeof selectedVersion) => {
    if (!ver) return [];
    return [
      { name: "ATS Score", value: ver.atsScore, fill: "hsl(var(--primary))" },
      { name: "Structure", value: ver.formattingScore, fill: "#38BDF8" }
    ];
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-6xl mx-auto">
      {/* 1. HEADER CONTROL BOX */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-card border border-border p-6 rounded-2xl shadow-xs">
        <div>
          <h1 className="text-xl sm:text-2xl font-black tracking-tight flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-amber-500 fill-amber-500/10" />
            Resume Studio
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Build, scan, and compare resume drafts against AI parsing schemas.
          </p>
        </div>

        <div className="flex gap-2">
          {resumeVersions.length > 1 && (
            <button
              onClick={() => { setCompareMode(!compareMode); if (!compareVersionId) setCompareVersionId(resumeVersions[1]?.id || ""); }}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl border transition-all ${
                compareMode 
                  ? "bg-primary text-primary-foreground border-primary" 
                  : "bg-background text-foreground border-border hover:bg-accent"
              }`}
            >
              <Columns className="w-4 h-4" />
              Compare Drafts
            </button>
          )}

          <button
            onClick={handleExportPDF}
            disabled={!selectedVersion}
            className="flex items-center gap-1.5 px-4 py-2 bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-slate-200 text-slate-50 dark:text-slate-950 text-xs font-bold rounded-xl transition-all disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            Export to PDF
          </button>
        </div>
      </div>

      {/* 2. DRAG & DROP UPLOAD BLOCK */}
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={triggerUploadInput}
        className={`border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
          dragActive 
            ? "border-primary bg-primary/5 scale-[1.01]" 
            : "border-border hover:border-primary/40 bg-card/60"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.txt,.docx"
          onChange={handleFileChange}
          className="hidden"
        />

        {uploading ? (
          <div className="space-y-3">
            <RefreshCcw className="w-10 h-10 text-primary animate-spin mx-auto" />
            <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Analyzing content matrices...</p>
            <p className="text-xs text-muted-foreground">Parsing nodes, structuring skills, and checking ATS density.</p>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center border border-primary/10 mx-auto">
              <UploadCloud className="w-6 h-6 text-primary" />
            </div>
            <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
              Drag & drop your resume file here
            </p>
            <p className="text-xs text-muted-foreground max-w-sm mx-auto leading-relaxed">
              Supports PDF, DOCX or TXT files. AI will scan formatting issues and verify key-phrase occurrences instantly.
            </p>
            <button type="button" className="text-xs font-bold text-primary mt-2">
              Or browse files from local machine
            </button>
          </div>
        )}
      </div>

      {/* 3. DRAFT SELECTOR */}
      {resumeVersions.length > 0 && (
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Draft Version:</span>
          {resumeVersions.map((ver) => (
            <button
              key={ver.id}
              onClick={() => setSelectedVersionId(ver.id)}
              className={`px-3 py-1.5 border text-xs font-bold rounded-xl transition-all ${
                selectedVersionId === ver.id
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-foreground border-border hover:bg-accent"
              }`}
            >
              {ver.name} ({ver.atsScore}%)
            </button>
          ))}
        </div>
      )}

      {/* 4. MAIN ANALYTICS / COMPARISON VIEW */}
      {selectedVersion ? (
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Side A: Score details */}
          <div className="lg:col-span-2 space-y-6">
            {/* ATS Score Details */}
            <div className="bg-card border border-border p-6 rounded-2xl shadow-xs">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="font-bold text-base">ATS Compatibility Summary</h3>
                  <p className="text-xs text-muted-foreground">Scored using general recruiting filters</p>
                </div>
                <div className="text-right">
                  <span className="text-3xl font-black tracking-tight text-primary">{selectedVersion.atsScore}%</span>
                  <p className="text-[10px] text-muted-foreground font-semibold mt-0.5">Rating: Strong Fit</p>
                </div>
              </div>

              {/* Progress Gauges */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 border border-border bg-muted/20 rounded-xl">
                  <p className="text-[10px] text-muted-foreground font-bold uppercase">Formatting Integrity</p>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span className="text-2xl font-extrabold">{selectedVersion.formattingScore}%</span>
                    <span className="text-xs text-muted-foreground">/ 100</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
                    <div className="bg-cyan-500 h-full rounded-full" style={{ width: `${selectedVersion.formattingScore}%` }} />
                  </div>
                </div>

                <div className="p-4 border border-border bg-muted/20 rounded-xl">
                  <p className="text-[10px] text-muted-foreground font-bold uppercase">Industry Keyword Density</p>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span className="text-2xl font-extrabold">
                      {Math.round((selectedVersion.keywords.filter(k => k.present).length / selectedVersion.keywords.length) * 100)}%
                    </span>
                    <span className="text-xs text-muted-foreground">/ 100</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
                    <div 
                      className="bg-primary h-full rounded-full" 
                      style={{ width: `${Math.round((selectedVersion.keywords.filter(k => k.present).length / selectedVersion.keywords.length) * 100)}%` }} 
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Keyword Analysis Widget */}
            <div className="bg-card border border-border p-6 rounded-2xl shadow-xs">
              <h3 className="font-bold text-base mb-4">Target Keyword Scan</h3>
              <p className="text-xs text-muted-foreground mb-4">We scanned your experience fields against standard full stack/frontend developer guidelines.</p>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {selectedVersion.keywords.map((k, idx) => (
                  <div 
                    key={idx} 
                    className={`p-3 rounded-xl border flex items-center justify-between transition-all ${
                      k.present 
                        ? "bg-emerald-500/5 border-emerald-500/20 text-emerald-600 dark:text-emerald-400" 
                        : "bg-rose-500/5 border-rose-500/20 text-rose-600 dark:text-rose-400"
                    }`}
                  >
                    <span className="text-xs font-bold truncate">{k.word}</span>
                    {k.present ? (
                      <span className="text-[10px] font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded-md">Found ({k.count})</span>
                    ) : (
                      <span className="text-[10px] font-bold bg-rose-500/10 px-1.5 py-0.5 rounded-md">Missing</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Side B: AI Improvement Suggestions */}
          <div className="space-y-6">
            <div className="bg-card border border-border p-6 rounded-2xl shadow-xs">
              <h3 className="font-bold text-base mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500 fill-amber-500/10" />
                AI Improvement Cards
              </h3>
              
              <div className="space-y-3">
                {selectedVersion.suggestions.map((sug, idx) => (
                  <div key={idx} className="p-3 bg-muted/20 border border-border rounded-xl flex gap-2.5">
                    <AlertTriangle className="w-4.5 h-4.5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-350">{sug}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Resume Comparison side-by-side if compare mode active */}
            {compareMode && compareVersion && (
              <div className="bg-card border border-primary/30 p-6 rounded-2xl shadow-xl animate-in zoom-in-95 duration-200">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-sm text-primary flex items-center gap-1">
                    <Columns className="w-4 h-4" /> Compare with Second Draft
                  </h3>
                  <button onClick={() => setCompareMode(false)} className="text-muted-foreground hover:text-foreground">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="space-y-3.5 text-xs">
                  <div className="flex justify-between pb-2 border-b border-border">
                    <span className="text-muted-foreground">Draft A Name</span>
                    <strong className="truncate max-w-[120px]">{selectedVersion.name}</strong>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-border">
                    <span className="text-muted-foreground">Draft B Name</span>
                    <strong className="truncate max-w-[120px]">{compareVersion.name}</strong>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-border">
                    <span className="text-muted-foreground">ATS Score Diff</span>
                    <span className="font-bold flex items-center gap-1">
                      {selectedVersion.atsScore} vs {compareVersion.atsScore}
                      <span className={selectedVersion.atsScore >= compareVersion.atsScore ? "text-emerald-500" : "text-rose-500"}>
                        ({selectedVersion.atsScore >= compareVersion.atsScore ? `+${selectedVersion.atsScore - compareVersion.atsScore}` : selectedVersion.atsScore - compareVersion.atsScore}%)
                      </span>
                    </span>
                  </div>
                </div>
                
                {/* Selector to choose target comparison draft */}
                <select
                  value={compareVersionId}
                  onChange={(e) => setCompareVersionId(e.target.value)}
                  className="w-full mt-4 px-3 py-2 border border-border bg-card rounded-xl text-xs outline-none"
                >
                  {resumeVersions.map(r => (
                    <option key={r.id} value={r.id}>{r.name}</option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-card border border-border py-20 text-center rounded-2xl flex flex-col items-center justify-center text-muted-foreground">
          <FileQuestion className="w-10 h-10 stroke-[1.5] text-muted/50 mb-3" />
          <p className="font-bold text-sm">No Resume Versions Uploaded</p>
          <p className="text-xs max-w-sm mt-1 leading-relaxed">
            Drag and drop a file above to scan your experiences and calculate your target keyword matches.
          </p>
        </div>
      )}
    </div>
  );
}
