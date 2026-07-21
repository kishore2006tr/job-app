"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useMockData } from "@/context/MockDataContext";
import { CommandPalette } from "./CommandPalette";
import { NotificationDrawer } from "./NotificationDrawer";
import { 
  Briefcase, GraduationCap, LayoutDashboard, User, FileText, Sparkles, 
  BookOpen, Calendar, MessageSquare, Bell, Search, Sun, Moon, 
  ChevronLeft, ChevronRight, LogOut, Menu, X, Kanban, Settings, Eye
} from "lucide-react";
import { useTheme } from "next-themes";

interface DashboardShellProps {
  children: React.ReactNode;
}

export function DashboardShell({ children }: DashboardShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, logout, notifications } = useMockData();
  const { theme, setTheme } = useTheme();

  const [mounted, setMounted] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);

  // Keyboard shortcut Ctrl+K listener
  useEffect(() => {
    setMounted(true);
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);


  if (!currentUser) {
    // If not logged in, show normal content. Page routes will handle auth redirection or landing layouts.
    return <>{children}</>;
  }

  const isRecruiter = currentUser.role === "Recruiter";

  interface NavItem {
    name: string;
    href: string;
    icon: React.ReactNode;
    badge?: number;
  }

  // Sidebar navigation items
  const candidateItems: NavItem[] = [
    { name: "Dashboard", href: "/dashboard", icon: <LayoutDashboard className="w-5 h-5" /> },
    { name: "My Profile", href: "/profile", icon: <User className="w-5 h-5" /> },
    { name: "Resume Studio", href: "/resume-studio", icon: <FileText className="w-5 h-5" /> },
    { name: "Job Discovery", href: "/jobs", icon: <Briefcase className="w-5 h-5" /> },
    { name: "Internship Portal", href: "/internships", icon: <GraduationCap className="w-5 h-5" /> },
    { name: "AI Career Assistant", href: "/ai-assistant", icon: <Sparkles className="w-5 h-5 text-amber-500 fill-amber-500/20" /> },
    { name: "Learning Hub", href: "/learning-hub", icon: <BookOpen className="w-5 h-5" /> },
    { name: "Interview Center", href: "/interview-center", icon: <Calendar className="w-5 h-5" /> },
    { name: "Messages", href: "/messages", icon: <MessageSquare className="w-5 h-5" />, badge: 1 },
  ];

  const recruiterItems: NavItem[] = [
    { name: "Hiring Analytics", href: "/recruiter/dashboard", icon: <LayoutDashboard className="w-5 h-5" /> },
    { name: "Kanban Pipeline", href: "/recruiter/pipeline", icon: <Kanban className="w-5 h-5" /> },
    { name: "Jobs Manager", href: "/recruiter/jobs", icon: <Briefcase className="w-5 h-5" /> },
    { name: "Direct Messenger", href: "/messages", icon: <MessageSquare className="w-5 h-5" /> },
  ];


  const menuItems = isRecruiter ? recruiterItems : candidateItems;
  const unreadNotifications = notifications.filter(n => !n.read).length;

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const getBreadcrumb = () => {
    const segments = pathname.split("/").filter(Boolean);
    if (segments.length === 0) return "Dashboard";
    return segments.map(seg => seg.charAt(0).toUpperCase() + seg.slice(1).replace("-", " ")).join(" / ");
  };

  return (
    <div className="min-h-screen bg-background flex text-foreground">
      {/* 1. SIDEBAR (Desktop) */}
      <aside
        className={`hidden md:flex flex-col bg-card border-r border-border transition-all duration-300 relative z-30 ${
          sidebarCollapsed ? "w-20" : "w-64"
        }`}
      >
        {/* Brand Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-border">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-primary">
            <span className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-black shadow-md shadow-primary/20">
              W
            </span>
            {!sidebarCollapsed && <span className="animate-in fade-in duration-300">WorkSpot</span>}
          </Link>
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-1.5 hover:bg-accent rounded-lg text-muted-foreground transition-colors"
          >
            {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {menuItems.map((item, idx) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={idx}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group ${
                  isActive
                    ? "bg-primary text-primary-foreground font-semibold shadow-md shadow-primary/10"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                <div className={`flex-shrink-0 transition-transform duration-200 group-hover:scale-110 ${isActive ? "text-primary-foreground" : "text-muted-foreground group-hover:text-primary"}`}>
                  {item.icon}
                </div>
                {!sidebarCollapsed && (
                  <span className="text-sm truncate flex-1 flex items-center justify-between">
                    {item.name}
                    {item.badge && (
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${isActive ? "bg-primary-foreground text-primary" : "bg-primary text-primary-foreground"}`}>
                        {item.badge}
                      </span>
                    )}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Footer / User Profile */}
        <div className="p-3 border-t border-border bg-muted/20">
          {!sidebarCollapsed ? (
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-3 p-2 bg-card border border-border rounded-xl">
                <img
                  src={currentUser.avatarUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=128"}
                  alt={currentUser.name}
                  className="w-9 h-9 rounded-full object-cover border border-border shadow-xs"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold truncate leading-tight">{currentUser.name}</p>
                  <p className="text-xs text-muted-foreground truncate capitalize">{currentUser.role}</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-rose-500 hover:bg-rose-500/10 border border-rose-500/20 hover:border-rose-500/30 rounded-xl transition-all"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <img
                src={currentUser.avatarUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=128"}
                alt={currentUser.name}
                className="w-9 h-9 rounded-full object-cover border border-border"
              />
              <button
                onClick={handleLogout}
                className="p-2 text-rose-500 hover:bg-rose-500/10 rounded-xl transition-colors"
                title="Sign Out"
              >
                <LogOut className="w-4.5 h-4.5" />
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* MOBILE NAV MENU */}
      <div className={`fixed inset-0 z-40 md:hidden bg-slate-900/40 backdrop-blur-xs transition-opacity duration-300 ${mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <div className={`w-64 max-w-[80vw] h-full bg-card border-r border-border flex flex-col justify-between transition-transform duration-300 ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full"}`}>
          <div>
            <div className="h-16 flex items-center justify-between px-4 border-b border-border">
              <span className="font-bold text-xl text-primary">WorkSpot</span>
              <button onClick={() => setMobileMenuOpen(false)} className="p-1.5 hover:bg-accent rounded-lg text-muted-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="p-4 space-y-1.5">
              {menuItems.map((item, idx) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={idx}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                      isActive ? "bg-primary text-primary-foreground font-semibold" : "text-muted-foreground hover:bg-accent"
                    }`}
                  >
                    {item.icon}
                    <span className="text-sm truncate">{item.name}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
          <div className="p-4 border-t border-border">
            <div className="flex items-center gap-3 mb-4">
              <img
                src={currentUser.avatarUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=128"}
                alt={currentUser.name}
                className="w-10 h-10 rounded-full object-cover border border-border"
              />
              <div className="min-w-0">
                <p className="text-sm font-semibold truncate leading-none">{currentUser.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5 capitalize">{currentUser.role}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm font-semibold text-rose-500 hover:bg-rose-500/10 border border-rose-500/20 rounded-xl transition-all"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      </div>

      {/* 2. MAIN SPACE */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* HEADER */}
        <header className="h-16 border-b border-border bg-card/85 backdrop-blur-md flex items-center justify-between px-4 sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 hover:bg-accent rounded-lg text-muted-foreground md:hidden transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="hidden md:inline text-sm font-semibold text-muted-foreground tracking-wide">
              {getBreadcrumb()}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Search Trigger Button */}
            <button
              onClick={() => setCommandPaletteOpen(true)}
              className="hidden sm:flex items-center gap-2 bg-muted/60 border border-border hover:border-primary/30 text-muted-foreground hover:text-foreground text-xs px-3 py-1.5 rounded-full transition-all cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-muted-foreground" />
              <span>Search platform...</span>
              <kbd className="px-1 py-0.5 bg-card border border-border rounded text-[9px] font-bold">Ctrl+K</kbd>
            </button>
            
            <button
              onClick={() => setCommandPaletteOpen(true)}
              className="sm:hidden p-2 hover:bg-accent rounded-lg text-muted-foreground transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Notification bell */}
            <button
              onClick={() => setNotificationOpen(true)}
              className="p-2 hover:bg-accent rounded-lg text-muted-foreground relative transition-colors"
            >
              <Bell className="w-5 h-5" />
              {unreadNotifications > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary animate-pulse" />
              )}
            </button>



            {/* View Switching Indicator for Prototypes */}
            <div className="hidden lg:flex items-center gap-1.5 border border-border bg-muted/30 px-2.5 py-1 rounded-xl text-xs text-muted-foreground">
              <Eye className="w-3.5 h-3.5" />
              <span>Role: <strong className="text-foreground capitalize">{currentUser.role}</strong></span>
            </div>
          </div>
        </header>

        {/* MAIN ROUTE CONTENT */}
        <main className="flex-1 overflow-y-auto bg-secondary relative">
          {/* Subtle background loop video */}
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-[0.06] mix-blend-multiply">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            >
              <source
                src="https://assets.mixkit.co/videos/preview/mixkit-programming-code-scrolls-on-a-monitor-screen-background-loop-41862-large.mp4"
                type="video/mp4"
              />
            </video>
          </div>
          <div className="relative z-10">
            {children}
          </div>
        </main>
      </div>

      {/* OVERLAY SYSTEM WIDGETS */}
      <CommandPalette isOpen={commandPaletteOpen} onClose={() => setCommandPaletteOpen(false)} />
      <NotificationDrawer isOpen={notificationOpen} onClose={() => setNotificationOpen(false)} />
    </div>
  );
}
