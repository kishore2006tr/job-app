"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, CheckCircle2, ArrowLeft } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSent(true);
  };

  return (
    <div>
      <div className="mb-4">
        <Link href="/signin" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground font-semibold">
          <ArrowLeft className="w-4.5 h-4.5" />
          Back to sign in
        </Link>
      </div>

      {!sent ? (
        <>
          <div className="text-center mb-6">
            <h2 className="text-2xl font-black tracking-tight">Forgot password?</h2>
            <p className="text-xs text-muted-foreground mt-1.5">
              Enter your email and we&apos;ll send you a link to reset your password.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 w-4 h-4 text-muted-foreground" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@rivera.dev"
                  className="w-full pl-10 pr-4 py-2.5 bg-muted/30 border border-border focus:border-primary/50 focus:ring-1 focus:ring-primary/20 rounded-xl text-sm outline-none transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-primary text-primary-foreground font-bold rounded-xl shadow-lg shadow-primary/10 hover:bg-primary/95 transition-all"
            >
              Send Reset Link
            </button>
          </form>
        </>
      ) : (
        <div className="text-center py-6">
          <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold tracking-tight">Check your email</h2>
          <p className="text-xs text-muted-foreground mt-2 max-w-xs mx-auto leading-relaxed">
            We have sent a secure password reset link to <strong>{email}</strong>. Please check your inbox and spam folders.
          </p>
        </div>
      )}
    </div>
  );
}
