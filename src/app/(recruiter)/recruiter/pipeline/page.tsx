"use client";

import React, { useState } from "react";
import { useMockData, Application } from "@/context/MockDataContext";
import { 
  Sparkles, FileText, CheckCircle2, ChevronRight, 
  MessageSquare, User, AlertCircle, ArrowRight, ShieldAlert, BadgeCheck
} from "lucide-react";
import confetti from "canvas-confetti";

export default function KanbanPipelinePage() {
  const { applications, moveApplicationStage, jobs, addNotification } = useMockData();
  const [activeDragId, setActiveDragId] = useState<string | null>(null);

  const stages: Application["stage"][] = [
    "Applied", 
    "AI Screening", 
    "Shortlisted", 
    "Assessment", 
    "Technical Interview", 
    "HR Interview", 
    "Offer", 
    "Hired"
  ];

  // Drag and Drop implementation
  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData("text/plain", id);
    setActiveDragId(id);
  };

  const handleDragEnd = () => {
    setActiveDragId(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, targetStage: Application["stage"]) => {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain");
    if (id) {
      moveApplicationStage(id, targetStage);
      
      // Celebrate if candidate is marked as "Hired"!
      if (targetStage === "Hired") {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.5 }
        });
      }
    }
    setActiveDragId(null);
  };

  const getStageColor = (stage: Application["stage"]) => {
    switch (stage) {
      case "Applied": return "border-t-slate-400";
      case "AI Screening": return "border-t-blue-400";
      case "Shortlisted": return "border-t-indigo-400";
      case "Assessment": return "border-t-cyan-400";
      case "Technical Interview": return "border-t-violet-400";
      case "HR Interview": return "border-t-purple-400";
      case "Offer": return "border-t-amber-400";
      case "Hired": return "border-t-emerald-400";
    }
  };

  return (
    <div className="h-[calc(100vh-64px)] flex flex-col overflow-hidden">
      {/* Header bar */}
      <div className="p-4 border-b border-border bg-card flex flex-col sm:flex-row sm:items-center justify-between gap-2 flex-shrink-0">
        <div>
          <h1 className="text-base font-extrabold tracking-tight flex items-center gap-1.5">
            <Sparkles className="w-5 h-5 text-amber-500 fill-amber-500/10" />
            Interactive Kanban pipeline
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Drag and drop cards to update interview statuses. Updates are synced to candidates immediately.
          </p>
        </div>

        {/* Legend */}
        <div className="flex gap-2 text-[10px] text-muted-foreground font-semibold items-center">
          <BadgeCheck className="w-4 h-4 text-emerald-500" />
          <span>Hired triggers confetti celebrations</span>
        </div>
      </div>

      {/* Kanban Board Row */}
      <div className="flex-1 overflow-x-auto p-4 flex gap-4 items-stretch select-none scrollbar-thin bg-muted/10">
        {stages.map((stage) => {
          const stageApps = applications.filter(app => app.stage === stage);
          return (
            <div
              key={stage}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, stage)}
              className="w-72 flex-shrink-0 flex flex-col bg-card/80 border border-border rounded-2xl overflow-hidden shadow-xs h-full"
            >
              {/* Column Header */}
              <div className={`p-3 border-b border-border flex justify-between items-center border-t-4 ${getStageColor(stage)}`}>
                <span className="font-extrabold text-xs tracking-tight text-slate-800 dark:text-slate-200">{stage}</span>
                <span className="text-[10px] font-bold text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                  {stageApps.length}
                </span>
              </div>

              {/* Cards list container */}
              <div className="flex-1 overflow-y-auto p-2.5 space-y-2.5 scrollbar-thin">
                {stageApps.length === 0 ? (
                  <div className="border border-dashed border-border py-8 text-center text-muted-foreground text-[10px] rounded-xl flex flex-col justify-center items-center">
                    Drag candidates here
                  </div>
                ) : (
                  stageApps.map((app) => (
                    <div
                      key={app.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, app.id)}
                      onDragEnd={handleDragEnd}
                      className={`p-3 bg-card border border-border hover:border-primary/45 rounded-xl cursor-grab active:cursor-grabbing transition-all hover:shadow-md ${
                        activeDragId === app.id ? "opacity-40 border-primary scale-[0.98]" : ""
                      }`}
                    >
                      <div className="flex justify-between items-start gap-2">
                        <div className="flex items-center gap-2">
                          <img src={app.candidateAvatar} alt={app.candidateName} className="w-7 h-7 rounded-full object-cover border border-border" />
                          <div className="min-w-0">
                            <p className="font-bold text-[11px] truncate leading-tight text-slate-800 dark:text-slate-200">{app.candidateName}</p>
                            <p className="text-[9px] text-muted-foreground truncate leading-none mt-0.5">{app.candidateTitle}</p>
                          </div>
                        </div>
                      </div>

                      {/* Scores summary */}
                      <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-[10px]">
                        <div>
                          <p className="text-[8px] font-bold text-muted-foreground uppercase">ATS score</p>
                          <p className="font-extrabold text-slate-700 dark:text-slate-350">{app.atsScore}%</p>
                        </div>
                        <div>
                          <p className="text-[8px] font-bold text-muted-foreground uppercase">Match index</p>
                          <p className="font-extrabold text-primary">{app.matchScore}%</p>
                        </div>
                      </div>

                      {/* Card actions */}
                      <div className="flex justify-between items-center mt-3 pt-2 text-[9px] text-muted-foreground">
                        <span>Applied {app.appliedDate}</span>
                        <div className="flex gap-1.5">
                          <button className="p-1 hover:bg-accent rounded text-primary" title="Message Candidate">
                            <MessageSquare className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
