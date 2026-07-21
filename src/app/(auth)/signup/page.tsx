"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { UserRole } from "@/context/MockDataContext";
import { Mail, Lock, User as UserIcon, AlertCircle } from "lucide-react";

export default function SignUpPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("Candidate");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      // Store temporary sign-up details in sessionStorage to pass to onboarding
      sessionStorage.setItem("onboarding_name", name);
      sessionStorage.setItem("onboarding_email", email);
      sessionStorage.setItem("onboarding_role", role);
      setLoading(false);
      router.push("/onboarding");
    }, 800);
  };

  return (
    <div>
      <div className="text-center mb-6">
        <h2 className="text-2xl font-black tracking-tight">Create your account</h2>
        <p className="text-xs text-muted-foreground mt-1.5">
          Select your primary ecosystem role to get started.
        </p>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-rose-500/10 border border-rose-500/20 text-rose-500 rounded-xl text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Role Toggle */}
        <div>
          <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
            Who are you?
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setRole("Candidate")}
              className={`py-2.5 text-xs font-bold rounded-xl border transition-all ${
                role === "Candidate"
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-muted/30 border-border hover:bg-muted/50"
              }`}
            >
              Candidate / Intern
            </button>
            <button
              type="button"
              onClick={() => setRole("Recruiter")}
              className={`py-2.5 text-xs font-bold rounded-xl border transition-all ${
                role === "Recruiter"
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-muted/30 border-border hover:bg-muted/50"
              }`}
            >
              Recruiter / Admin
            </button>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
            Full Name
          </label>
          <div className="relative">
            <UserIcon className="absolute left-3.5 top-3 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={name}
              onChange={(e) => { setName(e.target.value); setError(""); }}
              placeholder="Alex Rivera"
              className="w-full pl-10 pr-4 py-2.5 bg-muted/30 border border-border focus:border-primary/50 focus:ring-1 focus:ring-primary/20 rounded-xl text-sm outline-none transition-all"
            />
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
              placeholder="alex@rivera.dev"
              className="w-full pl-10 pr-4 py-2.5 bg-muted/30 border border-border focus:border-primary/50 focus:ring-1 focus:ring-primary/20 rounded-xl text-sm outline-none transition-all"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
            Password
          </label>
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
          className="w-full flex items-center justify-center py-2.5 bg-primary text-primary-foreground font-bold rounded-xl shadow-lg shadow-primary/10 hover:bg-primary/95 transition-all disabled:opacity-50"
        >
          {loading ? "Registering..." : "Create Account"}
        </button>
      </form>

      <div className="mt-6 text-center text-xs">
        <span className="text-muted-foreground">Already have an account? </span>
        <Link href="/signin" className="text-primary hover:underline font-semibold">
          Sign in
        </Link>
      </div>
    </div>
  );
}
