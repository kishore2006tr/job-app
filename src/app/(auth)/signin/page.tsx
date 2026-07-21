"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMockData, UserRole } from "@/context/MockDataContext";
import { Mail, Lock, LogIn, AlertCircle } from "lucide-react";

const Github = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Chrome = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="4" />
    <line x1="21.17" y1="8" x2="12" y2="8" />
    <line x1="3.95" y1="6.06" x2="8.54" y2="14" />
    <line x1="10.88" y1="21.94" x2="15.46" y2="14" />
  </svg>
);


export default function SignInPage() {
  const router = useRouter();
  const { login } = useMockData();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("Candidate");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      login(email, role);
      setLoading(false);
      if (role === "Recruiter") {
        router.push("/recruiter/dashboard");
      } else {
        router.push("/dashboard");
      }
    }, 800);
  };

  const handleQuickLogin = (selectedRole: UserRole) => {
    const defaultEmail = selectedRole === "Recruiter" ? "sophia@stripe.com" : "alex@rivera.dev";
    login(defaultEmail, selectedRole);
    if (selectedRole === "Recruiter") {
      router.push("/recruiter/dashboard");
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <div>
      <div className="text-center mb-6">
        <h2 className="text-2xl font-black tracking-tight">Sign in to WorkSpot</h2>
        <p className="text-xs text-muted-foreground mt-1.5">
          Enter your credentials or choose a quick login role to test.
        </p>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-rose-500/10 border border-rose-500/20 text-rose-500 rounded-xl text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
            Role Selection
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setRole("Candidate")}
              className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                role === "Candidate"
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-muted/30 border-border hover:bg-muted/50"
              }`}
            >
              Candidate
            </button>
            <button
              type="button"
              onClick={() => setRole("Recruiter")}
              className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                role === "Recruiter"
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-muted/30 border-border hover:bg-muted/50"
              }`}
            >
              Recruiter
            </button>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
            Email address
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-3 w-4 h-4 text-muted-foreground" />
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(""); }}
              placeholder="name@company.com"
              className="w-full pl-10 pr-4 py-2.5 bg-muted/30 border border-border focus:border-primary/50 focus:ring-1 focus:ring-primary/20 rounded-xl text-sm outline-none transition-all"
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Password
            </label>
            <Link
              href="/forgot-password"
              className="text-xs text-primary hover:underline font-semibold"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Lock className="absolute left-3.5 top-3 w-4 h-4 text-muted-foreground" />
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(""); }}
              placeholder="••••••••"
              className="w-full pl-10 pr-4 py-2.5 bg-muted/30 border border-border focus:border-primary/50 focus:ring-1 focus:ring-primary/20 rounded-xl text-sm outline-none transition-all"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 py-2.5 bg-primary text-primary-foreground font-bold rounded-xl shadow-lg shadow-primary/10 hover:shadow-primary/20 hover:bg-primary/95 transition-all disabled:opacity-50"
        >
          <LogIn className="w-4 h-4" />
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>

      {/* Quick Login Testing triggers */}
      <div className="mt-6 pt-6 border-t border-border">
        <p className="text-[10px] font-bold text-center text-muted-foreground uppercase tracking-wider mb-3">
          Quick Demo Bypass Toggles
        </p>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => handleQuickLogin("Candidate")}
            className="py-2 px-3 bg-blue-500/10 border border-blue-500/20 text-blue-600 hover:bg-blue-500/20 text-[11px] font-bold rounded-xl transition-all"
          >
            Candidate Sandbox
          </button>
          <button
            onClick={() => handleQuickLogin("Recruiter")}
            className="py-2 px-3 bg-purple-500/10 border border-purple-500/20 text-purple-600 hover:bg-purple-500/20 text-[11px] font-bold rounded-xl transition-all"
          >
            Recruiter Sandbox
          </button>
        </div>
      </div>

      {/* Social Logins */}
      <div className="mt-6 flex flex-col gap-2">
        <button
          onClick={() => handleQuickLogin("Candidate")}
          className="w-full flex items-center justify-center gap-2 py-2 border border-border hover:bg-accent rounded-xl text-xs font-semibold transition-all"
        >
          <Chrome className="w-4 h-4 text-rose-500" />
          Continue with Google
        </button>
        <button
          onClick={() => handleQuickLogin("Candidate")}
          className="w-full flex items-center justify-center gap-2 py-2 border border-border hover:bg-accent rounded-xl text-xs font-semibold transition-all"
        >
          <Github className="w-4 h-4 text-slate-800 dark:text-slate-200" />
          Continue with GitHub
        </button>
      </div>

      <div className="mt-6 text-center text-xs">
        <span className="text-muted-foreground">Don&apos;t have an account? </span>
        <Link href="/signup" className="text-primary hover:underline font-semibold">
          Create account
        </Link>
      </div>
    </div>
  );
}
