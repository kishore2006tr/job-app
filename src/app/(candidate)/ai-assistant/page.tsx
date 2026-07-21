"use client";

import React, { useState } from "react";
import { useMockData } from "@/context/MockDataContext";
import { 
  Sparkles, Send, Bot, User as UserIcon, RefreshCcw, 
  Copy, FileText, Check, Plus, Code
} from "lucide-react";

export default function AiAssistantPage() {
  const { candidateProfile } = useMockData();
  const [messages, setMessages] = useState([
    { 
      sender: "ai", 
      text: "Hi Alex! I am your WorkSpot Career assistant. I can inspect your resume, draft personalized cover letters, or create learning paths. What should we work on?" 
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [generatedDoc, setGeneratedDoc] = useState<string | null>(null);

  const prompts = [
    { title: "Generate Cover Letter", label: "Draft a cover letter for Vercel AI Intern position" },
    { title: "Resume Keywords Review", label: "Inspect formatting errors in my current draft" },
    { title: "Interview Roadmap", label: "Create a learning path for Next.js 15 Server Actions" }
  ];

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg = { sender: "user", text };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    // Simulate AI response delay
    setTimeout(() => {
      let aiText = "I have analyzed your query. To proceed, try using the quick tools or upload your resume in the Studio.";
      
      if (text.toLowerCase().includes("cover letter") || text.toLowerCase().includes("vercel")) {
        const coverLetter = `Dear Lee Robinson & Vercel DX Team,\n\nI am writing to express my strong interest in the AI Tools & Developer Experience Intern position. As a Computer Science student at NYU with practical engineering experience at Linear, I have spent the last year optimizing React render cycles and building collaborative workspaces.\n\nYour recent work in Partial Prerendering aligns perfectly with my research. Having built modular dashboards using Next.js and Tailwind CSS, I am eager to contribute to Vercel's developer resources.\n\nThank you for your time,\n${candidateProfile.name}`;
        setGeneratedDoc(coverLetter);
        aiText = "I have generated a custom, high-fidelity cover letter for you based on your profile history. You can view, edit, and copy it from the preview pane on the right.";
      } else if (text.toLowerCase().includes("resume") || text.toLowerCase().includes("formatting")) {
        aiText = "ATS validation scan complete. Your formatting score is 92%. Recommendation: Quantify your achievements under Linear. Instead of 'assisted the team', specify the 60% performance optimization metrics.";
      } else if (text.toLowerCase().includes("roadmap") || text.toLowerCase().includes("next.js")) {
        aiText = "Roadmap generated:\n1. Master React 19 Action transitions (useActionState)\n2. Explore PPR configurations in next.config.ts\n3. Set up secure Server Action mutation scopes\n4. Complete the infinite scroll task in your Learning Hub.";
      }

      setMessages(prev => [...prev, { sender: "ai", text: aiText }]);
      setLoading(false);
    }, 1200);
  };

  const handleCopy = () => {
    if (generatedDoc) {
      navigator.clipboard.writeText(generatedDoc);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="h-[calc(100vh-64px)] flex overflow-hidden">
      {/* LEFT: ACTIVE CONVERSATION PANEL */}
      <div className="flex-1 flex flex-col justify-between bg-background border-r border-border h-full">
        {/* Chat Header */}
        <div className="p-4 border-b border-border bg-card flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-500/10 flex items-center justify-center border border-amber-500/20">
            <Bot className="w-5 h-5 text-amber-500" />
          </div>
          <div>
            <h2 className="text-sm font-bold">AI Career Workspace</h2>
            <p className="text-[10px] text-muted-foreground">Ask templates, generate cover letters, and review guidelines.</p>
          </div>
        </div>

        {/* Messages Logs */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
          {messages.map((m, idx) => (
            <div key={idx} className={`flex gap-3 max-w-xl ${m.sender === "user" ? "ml-auto flex-row-reverse" : ""}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border ${
                m.sender === "user" 
                  ? "bg-primary border-primary text-primary-foreground" 
                  : "bg-amber-500/10 border-amber-500/20 text-amber-500"
              }`}>
                {m.sender === "user" ? <UserIcon className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              <div className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                m.sender === "user"
                  ? "bg-primary text-primary-foreground rounded-tr-none"
                  : "bg-card border border-border text-foreground rounded-tl-none"
              }`}>
                {m.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex gap-3 max-w-xl">
              <div className="w-8 h-8 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div className="p-3 bg-card border border-border rounded-2xl rounded-tl-none flex items-center gap-2">
                <RefreshCcw className="w-4 h-4 text-primary animate-spin" />
                <span className="text-xs text-muted-foreground">Calculating roadmap elements...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input box & Preset Prompts */}
        <div className="p-4 border-t border-border bg-card space-y-3.5">
          {/* Presets */}
          <div className="flex flex-wrap gap-2">
            {prompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(p.label)}
                className="text-[10px] font-bold bg-muted hover:bg-accent border border-border hover:border-slate-300 dark:hover:border-slate-700 px-3 py-1.5 rounded-lg transition-all"
              >
                {p.title}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Ask AI e.g. 'Draft cover letter for Stripe'..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") handleSend(input); }}
              className="flex-1 px-4 py-2.5 bg-muted/40 border border-border focus:border-primary focus:ring-1 focus:ring-primary/20 rounded-xl text-xs outline-none transition-all"
            />
            <button
              onClick={() => handleSend(input)}
              className="px-4 bg-primary text-primary-foreground font-bold rounded-xl flex items-center justify-center transition-all shadow-xs"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* RIGHT: DOCUMENT PREVIEW PANE (For Generated cover letters/documents) */}
      <div className="hidden lg:flex w-80 h-full flex-col bg-card overflow-hidden">
        <div className="p-4 border-b border-border flex items-center justify-between bg-muted/20">
          <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-primary" /> Document Preview
          </span>
          {generatedDoc && (
            <button
              onClick={handleCopy}
              className="p-1.5 hover:bg-accent rounded-lg text-primary transition-colors flex items-center gap-1 text-[10px] font-bold"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? "Copied" : "Copy"}
            </button>
          )}
        </div>

        <div className="flex-1 p-5 overflow-y-auto text-xs leading-relaxed font-mono whitespace-pre-line bg-muted/10">
          {generatedDoc ? (
            <div className="bg-card border border-border p-4 rounded-xl shadow-xs animate-in zoom-in-95 duration-200">
              {generatedDoc}
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center text-muted-foreground p-4">
              <Sparkles className="w-10 h-10 text-muted/40 mb-3 animate-pulse" />
              <p className="font-semibold text-xs text-foreground">AI Output Empty</p>
              <p className="text-[10px] mt-1 leading-normal">Click &ldquo;Generate Cover Letter&rdquo; to build cover letters based on profile details.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
