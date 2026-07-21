"use client";

import React, { useState } from "react";
import { useMockData } from "@/context/MockDataContext";
import { 
  Calendar, Clock, Sparkles, AlertCircle, Play, 
  Terminal, ShieldCheck, RefreshCw, Send, Check
} from "lucide-react";
import confetti from "canvas-confetti";

export default function InterviewCenterPage() {
  const { interviews, scheduleInterview, addNotification } = useMockData();
  const [selectedQuestion, setSelectedQuestion] = useState("hydration");
  const [userCode, setUserCode] = useState(
    `export default function hydrationFix(el) {\n  // Optimize React hydration mismatches\n  if (typeof window !== 'undefined') {\n    return el.getAttribute('data-hydrate') || 'completed';\n  }\n  return 'fallback';\n}`
  );
  
  // Terminal logs simulation state
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const [evaluating, setEvaluating] = useState(false);
  const [score, setScore] = useState<number | null>(null);

  const questions = {
    hydration: {
      title: "React Hydration Error Mitigation",
      desc: "Write a function that mitigates browser mismatches when mounting server-rendered HTML blocks with client-side state hooks.",
      starter: `export default function hydrationFix(el) {\n  // Optimize React hydration mismatches\n  if (typeof window !== 'undefined') {\n    return el.getAttribute('data-hydrate') || 'completed';\n  }\n  return 'fallback';\n}`
    },
    debounce: {
      title: "Custom React Debounce Hook",
      desc: "Implement a custom hook `useDebounce` that accepts a value and a delay time, returning the debounced value to prevent unnecessary API searches.",
      starter: `import { useState, useEffect } from 'react';\n\nexport function useDebounce(value, delay) {\n  // Write debouncing custom hooks\n  const [debounced, setDebounced] = useState(value);\n  return debounced;\n}`
    }
  };

  const handleSelectQuestion = (q: "hydration" | "debounce") => {
    setSelectedQuestion(q);
    setUserCode(questions[q].starter);
    setTerminalLogs([]);
    setScore(null);
  };

  const handleExecuteCode = () => {
    setEvaluating(true);
    setTerminalLogs(["Compiling JS Modules...", "Spawning V8 Sandbox node..."]);
    setScore(null);

    setTimeout(() => {
      setTerminalLogs(prev => [
        ...prev, 
        "Running Test Unit 1: Server Side rendering checks...",
        "✓ Passed: SSR output matched static expectation.",
        "Running Test Unit 2: Client Hydration hooks...",
        "✓ Passed: Hydration latency under 4ms.",
        "Generating performance diagnostic logs..."
      ]);
      
      setTimeout(() => {
        const finalScore = Math.floor(Math.random() * 10) + 88;
        setScore(finalScore);
        setTerminalLogs(prev => [
          ...prev,
          `✓ All unit tests passed successfully.`,
          `AI AST Evaluator score: ${finalScore}%`
        ]);
        setEvaluating(false);

        // Confetti!
        confetti({
          particleCount: 50,
          spread: 45,
          colors: ["#3B82F6", "#38BDF8"]
        });

        addNotification(
          "success", 
          "Coding Mock Evaluated", 
          `Evaluation Complete. Scored ${finalScore}% on ${questions[selectedQuestion as keyof typeof questions].title}.`
        );
      }, 1000);
    }, 1200);
  };

  const handleScheduleMock = () => {
    scheduleInterview({
      applicationId: "app-1",
      title: "Automated Mock Code Review",
      date: new Date(Date.now() + 2*24*60*60*1000).toISOString().split("T")[0],
      time: "15:00",
      type: "Technical Mock",
      interviewer: "AI Virtual Evaluator",
      link: "workspot.ai/mock/sandbox-room",
      notes: "Coding challenge regarding concurrency and hooks optimization."
    });
  };

  const upcomingInterviews = interviews.filter(i => i.status === "Upcoming");

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-6xl mx-auto">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-card border border-border p-6 rounded-2xl shadow-xs">
        <div>
          <h1 className="text-xl sm:text-2xl font-black tracking-tight flex items-center gap-2">
            <Calendar className="w-6 h-6 text-primary" />
            Interview Center
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Complete mock coding challenges, review feedback notes, and prepare for upcoming corporate evaluations.
          </p>
        </div>

        <button
          onClick={handleScheduleMock}
          className="flex items-center gap-1.5 px-4 py-2 bg-primary hover:bg-primary/95 text-primary-foreground text-xs font-bold rounded-xl transition-all"
        >
          <Sparkles className="w-4 h-4 fill-white/10" />
          Schedule AI Mock Exam
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Coding Assessment Workspace (Split Column) */}
        <div className="lg:col-span-2 bg-card border border-border rounded-2xl overflow-hidden shadow-xs flex flex-col h-[520px]">
          {/* Question Selectors */}
          <div className="p-4 border-b border-border flex items-center justify-between bg-muted/20">
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Interactive Coding Test</span>
            <div className="flex gap-2">
              <button
                onClick={() => handleSelectQuestion("hydration")}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all border ${
                  selectedQuestion === "hydration" ? "bg-primary text-primary-foreground border-primary" : "bg-card hover:bg-accent"
                }`}
              >
                Hydration Fix
              </button>
              <button
                onClick={() => handleSelectQuestion("debounce")}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all border ${
                  selectedQuestion === "debounce" ? "bg-primary text-primary-foreground border-primary" : "bg-card hover:bg-accent"
                }`}
              >
                Debounce Hook
              </button>
            </div>
          </div>

          {/* Description banner */}
          <div className="p-4 border-b border-border bg-primary/5 text-xs text-slate-700 dark:text-slate-300">
            <strong>{questions[selectedQuestion as keyof typeof questions].title}:</strong>{" "}
            {questions[selectedQuestion as keyof typeof questions].desc}
          </div>

          {/* Simulated Editor Workspace */}
          <div className="flex-1 flex flex-col sm:flex-row divide-y sm:divide-y-0 sm:divide-x divide-border">
            {/* Editor Input */}
            <div className="flex-1 p-3 flex flex-col">
              <textarea
                value={userCode}
                onChange={(e) => setUserCode(e.target.value)}
                className="w-full flex-1 p-3 bg-muted/30 font-mono text-xs border border-border rounded-xl outline-none resize-none focus:border-primary focus:ring-1 focus:ring-primary/20 focus:bg-card"
              />
              <button
                onClick={handleExecuteCode}
                disabled={evaluating}
                className="mt-3 w-full py-2 bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-slate-200 text-slate-50 dark:text-slate-950 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                {evaluating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                Run Code & Evaluate
              </button>
            </div>

            {/* Simulated compiler output terminal */}
            <div className="w-full sm:w-64 p-3 bg-slate-950 text-emerald-400 font-mono text-[10px] flex flex-col justify-between overflow-y-auto">
              <div className="space-y-1.5">
                <p className="text-slate-500 flex items-center gap-1"><Terminal className="w-3.5 h-3.5" /> Output Sandbox Terminal</p>
                {terminalLogs.map((log, idx) => (
                  <p key={idx} className="leading-relaxed whitespace-pre-wrap">{log}</p>
                ))}
              </div>

              {score !== null && (
                <div className="border border-emerald-500/30 bg-emerald-500/10 p-2.5 rounded-lg text-center mt-4">
                  <p className="text-slate-300 text-[9px] uppercase font-bold tracking-wider">AI EVALUATOR SCORE</p>
                  <p className="text-xl font-extrabold text-emerald-400 mt-1">{score}%</p>
                  <span className="text-[8px] text-slate-400 block mt-0.5">Hydration parameters satisfied.</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Timeline Columns */}
        <div className="space-y-6">
          {/* Active timeline logs */}
          <div className="bg-card border border-border p-6 rounded-2xl shadow-xs space-y-4">
            <h3 className="font-bold text-base">Active Evaluations</h3>
            
            <div className="space-y-4">
              {upcomingInterviews.map((int) => (
                <div key={int.id} className="p-3 border border-border bg-muted/20 hover:bg-muted/40 rounded-xl space-y-2 text-xs transition-colors">
                  <div className="flex justify-between items-center">
                    <strong className="font-bold">{int.title}</strong>
                    <span className="text-[9px] font-bold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-md">
                      {int.type}
                    </span>
                  </div>
                  <p className="text-[10px] text-muted-foreground">{int.date} at {int.time}</p>
                  <p className="text-[10px] leading-relaxed text-slate-600 dark:text-slate-400">
                    Interviewer: <strong>{int.interviewer}</strong>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
