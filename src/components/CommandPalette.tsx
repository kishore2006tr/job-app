"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useMockData, UserRole } from "@/context/MockDataContext";
import { Search, Sparkles, User, Briefcase, FileText, Settings, Bell, Monitor, Moon, Sun, ArrowRight, ShieldAlert } from "lucide-react";
import { useTheme } from "next-themes";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [search, setSearch] = useState("");
  const router = useRouter();
  const { setTheme, theme } = useTheme();
  const { login, addNotification } = useMockData();
  const overlayRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) {
      onClose();
    }
  };

  const navigateTo = (path: string) => {
    router.push(path);
    onClose();
  };

  const triggerAction = (action: () => void) => {
    action();
    onClose();
  };

  if (!isOpen) return null;

  const commands = [
    {
      category: "Navigation",
      items: [
        { icon: <Briefcase className="w-4 h-4 text-blue-500" />, label: "Find Jobs", action: () => navigateTo("/jobs") },
        { icon: <Briefcase className="w-4 h-4 text-cyan-500" />, label: "Explore Internships", action: () => navigateTo("/internships") },
        { icon: <User className="w-4 h-4 text-emerald-500" />, label: "View Profile (LinkedIn Style)", action: () => navigateTo("/profile") },
        { icon: <FileText className="w-4 h-4 text-violet-500" />, label: "Resume Studio", action: () => navigateTo("/resume-studio") },
        { icon: <Sparkles className="w-4 h-4 text-amber-500" />, label: "AI Career Assistant Workspace", action: () => navigateTo("/ai-assistant") },
        { icon: <Settings className="w-4 h-4 text-slate-500" />, label: "Learning Hub Courses", action: () => navigateTo("/learning-hub") },
      ]
    },
    {
      category: "Prototype Actions & Role Toggles",
      items: [
        { icon: <User className="w-4 h-4 text-blue-600" />, label: "Switch to Candidate View (Alex Rivera)", action: () => triggerAction(() => login("alex@rivera.dev", "Candidate")) },
        { icon: <ShieldAlert className="w-4 h-4 text-rose-500" />, label: "Switch to Recruiter View (Sophia Martinez)", action: () => triggerAction(() => login("sophia@stripe.com", "Recruiter")) },
        { 
          icon: <Bell className="w-4 h-4 text-amber-500" />, 
          label: "Simulate New Match Notification", 
          action: () => triggerAction(() => addNotification("success", "98% Match Identified!", "We found a matching Senior UI Role at Stripe! Check Jobs.")) 
        }
      ]
    },
    {
      category: "Appearance",
      items: [
        { icon: <Sun className="w-4 h-4 text-amber-500" />, label: "Switch to Light Theme", action: () => setTheme("light") },
        { icon: <Moon className="w-4 h-4 text-blue-400" />, label: "Switch to Dark Theme", action: () => setTheme("dark") },
      ]
    }
  ];

  const filteredCommands = commands.map(group => ({
    ...group,
    items: group.items.filter(item => 
      item.label.toLowerCase().includes(search.toLowerCase())
    )
  })).filter(group => group.items.length > 0);

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] bg-slate-900/40 backdrop-blur-sm transition-opacity"
    >
      <div className="w-full max-w-lg overflow-hidden bg-card text-card-foreground border border-border shadow-2xl rounded-2xl animate-in fade-in zoom-in-95 duration-150">
        {/* Search Input */}
        <div className="flex items-center px-4 py-3 border-b border-border">
          <Search className="w-5 h-5 text-muted-foreground mr-3" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command or search platform..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-transparent border-0 outline-none text-sm placeholder:text-muted-foreground focus:ring-0"
          />
          <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-medium bg-muted text-muted-foreground border border-border rounded">ESC</kbd>
        </div>

        {/* Command List */}
        <div className="max-h-[350px] overflow-y-auto p-2 scrollbar-thin">
          {filteredCommands.length === 0 ? (
            <div className="py-6 text-center text-sm text-muted-foreground">
              No results found for &ldquo;{search}&rdquo;
            </div>
          ) : (
            filteredCommands.map((group, gIdx) => (
              <div key={gIdx} className="mb-3 last:mb-0">
                <div className="px-3 py-1.5 text-xs font-semibold text-muted-foreground select-none uppercase tracking-wider">
                  {group.category}
                </div>
                <div className="mt-1 space-y-0.5">
                  {group.items.map((item, iIdx) => (
                    <button
                      key={iIdx}
                      onClick={item.action}
                      className="w-full flex items-center justify-between px-3 py-2 text-sm text-left hover:bg-accent hover:text-accent-foreground rounded-lg transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        {item.icon}
                        <span>{item.label}</span>
                      </div>
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
                    </button>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-4 py-2 bg-muted/50 border-t border-border text-xs text-muted-foreground">
          <span>Use arrows to navigate, enter to select</span>
          <div className="flex items-center gap-1.5">
            <span>Close</span>
            <kbd className="px-1 py-0.5 bg-card border border-border rounded">ESC</kbd>
          </div>
        </div>
      </div>
    </div>
  );
}
