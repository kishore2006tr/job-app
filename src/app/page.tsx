"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMockData } from "@/context/MockDataContext";
import { 
  Sparkles, Briefcase, GraduationCap, Users, Shield, ArrowRight, 
  Check, Play, Star, ChevronDown, BookOpen, Brain, Terminal, BarChart3, Moon, Sun
} from "lucide-react";
import { useTheme } from "next-themes";

export default function LandingPage() {
  const router = useRouter();
  const { currentUser, login } = useMockData();
  const { theme, setTheme } = useTheme();
  
  const [mounted, setMounted] = useState(false);
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "annually">("annually");
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);


  const stats = [
    { value: "450k+", label: "Active Candidates" },
    { value: "12k+", label: "Verified Companies" },
    { value: "98.4%", label: "AI Screening Accuracy" },
    { value: "$14k+", label: "Average Stipend Secured" }
  ];

  const features = [
    {
      icon: <Brain className="w-6 h-6 text-blue-500" />,
      title: "ATS Compatibility Scan",
      desc: "Analyze your resume against real-world parser models, identify keyword gaps, and optimize readability in seconds."
    },
    {
      icon: <Sparkles className="w-6 h-6 text-amber-500" />,
      title: "AI Career Assistant",
      desc: "Prepare for specific interviews with interactive coding tasks, behavioral questions, and personalized roadmap suggestions."
    },
    {
      icon: <GraduationCap className="w-6 h-6 text-cyan-500" />,
      title: "High-Growth Internships",
      desc: "Connect directly with mentors at Stripe, Notion, and Vercel. Filter by stipends, PPO conversion rates, and remote access."
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-violet-500" />,
      title: "Interactive Kanban Pipeline",
      desc: "Recruiters drag and drop candidates from Applied through AI Screening, Technical interview, to Hired with full history."
    }
  ];

  const pricingPlans = [
    {
      name: "Starter Candidate",
      price: 0,
      desc: "Essential tools for students looking for high-quality internship matches.",
      features: [
        "1 ATS Resume Scan / month",
        "Browse standard Jobs & Internships",
        "Personalized AI Match Score",
        "Standard Portfolio Template"
      ],
      cta: "Get Started Free",
      action: () => router.push("/signup"),
      popular: false
    },
    {
      name: "Pro Candidate Studio",
      price: billingPeriod === "monthly" ? 19 : 14,
      desc: "Unlock custom AI models, mock coding reviews, and resume variations.",
      features: [
        "Unlimited ATS Resume Scans",
        "Dedicated AI Career Assistant Chat",
        "Mock Interview scoring & feedback",
        "Interactive Portfolio Builder + Custom Domain",
        "Priority Recruiter profile pushes"
      ],
      cta: "Go Pro Now",
      action: () => router.push("/signup"),
      popular: true
    },
    {
      name: "WorkSpot Recruiter",
      price: billingPeriod === "monthly" ? 99 : 79,
      desc: "Enterprise pipelines, smart Kanban matching, and direct messaging.",
      features: [
        "Unlimited Job & Internship postings",
        "AI Candidate Screeners & Summaries",
        "Unified Messaging with candidate search",
        "5 Seat Licenses included",
        "Standard ATS/HR API Integrations"
      ],
      cta: "Start Hiring",
      action: () => router.push("/signin"),
      popular: false
    }
  ];

  const faqs = [
    {
      q: "How does the AI Match Score work?",
      a: "Our algorithm matches a candidate's verified skills, projects, and experiences against the job description requirements. We calculate keywords, structural relevance, and highlight matching gaps with detailed explanations."
    },
    {
      q: "Can recruiters see my resume if my profile is private?",
      a: "No. You have complete control over your visibility. You can set it to 'Public', 'Only Verified Recruiters', or 'Private' (only visible when you explicitly submit an application)."
    },
    {
      q: "What is the Kanban stage sync?",
      a: "For recruiters, WorkSpot provides a visual Kanban board. Moving cards triggers real-time stage updates, generates scheduling requests, and notifies candidates automatically via the Notification Center."
    }
  ];

  const handleQuickRecruiterDemo = () => {
    login("sophia@stripe.com", "Recruiter");
    router.push("/recruiter/dashboard");
  };

  const handleQuickCandidateDemo = () => {
    login("alex@rivera.dev", "Candidate");
    router.push("/dashboard");
  };

  return (
    <div className="flex flex-col min-h-screen bg-background transition-colors duration-300">
      {/* HEADER NAVBAR */}
      <header className="sticky top-0 z-40 bg-card/75 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-primary">
            <span className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-black shadow-md shadow-primary/20">
              W
            </span>
            <span>WorkSpot</span>
          </Link>

          {/* Links */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/jobs" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Jobs</Link>
            <Link href="/internships" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Internships</Link>
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">AI Features</a>
            <a href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
            <a href="#faq" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">FAQ</a>
          </nav>

          {/* Buttons */}
          <div className="hidden md:flex items-center gap-3">

            
            <button
              onClick={handleQuickRecruiterDemo}
              className="text-xs font-semibold px-3 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-xl transition-all border border-slate-200 dark:border-slate-800"
            >
              Recruiter Demo
            </button>

            <button
              onClick={() => router.push("/signin")}
              className="text-xs font-semibold px-3 py-2 text-slate-700 dark:text-slate-200 hover:text-primary transition-all"
            >
              Sign In
            </button>

            <button
              onClick={() => router.push("/signup")}
              className="text-xs font-bold px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 shadow-md shadow-primary/10 rounded-xl transition-all"
            >
              Get Started
            </button>
          </div>

          {/* Mobile menu trigger */}
          <div className="md:hidden flex items-center gap-2">

            <button
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              className="p-2 text-muted-foreground hover:text-foreground"
            >
              <MenuIcon className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        {mobileNavOpen && (
          <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4 space-y-3">
            <Link href="/jobs" className="block text-sm font-semibold text-muted-foreground" onClick={() => setMobileNavOpen(false)}>Jobs</Link>
            <Link href="/internships" className="block text-sm font-semibold text-muted-foreground" onClick={() => setMobileNavOpen(false)}>Internships</Link>
            <a href="#features" className="block text-sm font-semibold text-muted-foreground" onClick={() => setMobileNavOpen(false)}>Features</a>
            <a href="#pricing" className="block text-sm font-semibold text-muted-foreground" onClick={() => setMobileNavOpen(false)}>Pricing</a>
            <button
              onClick={() => { setMobileNavOpen(false); handleQuickCandidateDemo(); }}
              className="w-full text-left text-sm font-semibold text-primary"
            >
              Candidate Quick Login
            </button>
            <button
              onClick={() => { setMobileNavOpen(false); handleQuickRecruiterDemo(); }}
              className="w-full text-left text-sm font-semibold text-primary"
            >
              Recruiter Quick Login
            </button>
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex gap-2">
              <button onClick={() => router.push("/signin")} className="flex-1 py-2 text-center text-xs font-bold border border-slate-200 dark:border-slate-800 rounded-lg">Sign In</button>
              <button onClick={() => router.push("/signup")} className="flex-1 py-2 text-center text-xs font-bold bg-primary text-primary-foreground rounded-lg">Get Started</button>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section className="relative pt-12 pb-20 md:pt-24 md:pb-32 overflow-hidden">
        {/* Animated ambient glow circles */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-cyan-400/10 rounded-full blur-[90px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          {/* Tag */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 border border-primary/20 text-primary text-xs font-semibold rounded-full mb-6">
            <Sparkles className="w-3 h-3 fill-primary/20" />
            <span>Next-Gen AI Matching System v2.5 Live</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight max-w-4xl mx-auto leading-[1.1] mb-6">
            The Intelligent Workspace Connecting <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 via-sky-400 to-cyan-400">Elite Talent</span> with Modern Companies
          </h1>

          {/* Subtext */}
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Upload your resume to calculate instant ATS compatibility, prepare for coding challenges, track interviews on interactive boards, and secure verified internships.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button
              onClick={handleQuickCandidateDemo}
              className="w-full sm:w-auto px-8 py-3.5 bg-primary text-primary-foreground font-bold rounded-xl shadow-lg hover:bg-primary/95 shadow-primary/25 hover:shadow-primary/30 flex items-center justify-center gap-2 group transition-all cursor-pointer"
            >
              Explore Candidate Portal
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button
              onClick={handleQuickRecruiterDemo}
              className="w-full sm:w-auto px-8 py-3.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 font-bold rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              Recruiter Dashboard
              <Play className="w-4 h-4 text-primary fill-primary/10" />
            </button>
          </div>

          {/* Floating Metrics Widgets (Simulated dashboard overview) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto bg-white/70 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200/80 dark:border-slate-800/80 p-6 rounded-2xl shadow-xl">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <p className="text-2xl sm:text-3xl font-black text-primary tracking-tight">{stat.value}</p>
                <p className="text-xs font-semibold text-muted-foreground mt-1 uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUSTED COMPANIES LOGO TICKER */}
      <section className="py-8 bg-white dark:bg-slate-950 border-y border-slate-200/80 dark:border-slate-800/80 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 flex flex-col items-center">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4">Trusted by recruiting teams at</p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-60">
            <span className="font-extrabold text-xl tracking-tight text-slate-800 dark:text-slate-200">STRIPE</span>
            <span className="font-extrabold text-xl tracking-tight text-slate-800 dark:text-slate-200">VERCEL</span>
            <span className="font-extrabold text-xl tracking-tight text-slate-800 dark:text-slate-200">NOTION</span>
            <span className="font-extrabold text-xl tracking-tight text-slate-800 dark:text-slate-200">LINEAR</span>
            <span className="font-extrabold text-xl tracking-tight text-slate-800 dark:text-slate-200">ASHBY</span>
          </div>
        </div>
      </section>

      {/* DETAILED FEATURES SECTION */}
      <section id="features" className="py-20 md:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Platform Capabilities</h2>
            <p className="text-muted-foreground mt-4">Every tool you need to navigate matching pipelines, built directly into one visual workspace.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feat, idx) => (
              <div 
                key={idx} 
                className="p-6 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 hover:border-primary/30 dark:hover:border-primary/20 rounded-2xl shadow-xs transition-all hover:shadow-md hover:-translate-y-1 group"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-950 flex items-center justify-center mb-5 border border-slate-100 dark:border-slate-800 group-hover:bg-primary/5 transition-all">
                  {feat.icon}
                </div>
                <h3 className="font-bold text-lg mb-2">{feat.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section id="pricing" className="py-20 md:py-28 bg-muted/40 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Honest, Predictable Pricing</h2>
            <p className="text-muted-foreground mt-4">Choose the right plan to expand your profile capabilities or optimize your corporate hiring funnel.</p>

            {/* Toggle */}
            <div className="inline-flex items-center gap-1 p-1 bg-card border border-border rounded-xl mt-6">
              <button
                onClick={() => setBillingPeriod("monthly")}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${billingPeriod === "monthly" ? "bg-primary text-primary-foreground shadow-xs" : "text-muted-foreground hover:text-foreground"}`}
              >
                Monthly Billing
              </button>
              <button
                onClick={() => setBillingPeriod("annually")}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${billingPeriod === "annually" ? "bg-primary text-primary-foreground shadow-xs" : "text-muted-foreground hover:text-foreground"}`}
              >
                Annually (Save 20%)
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto items-stretch">
            {pricingPlans.map((plan, idx) => (
              <div 
                key={idx}
                className={`p-8 rounded-2xl border flex flex-col justify-between relative transition-all ${
                  plan.popular 
                    ? "bg-white dark:bg-slate-900 border-primary shadow-xl scale-105 z-10" 
                    : "bg-white/80 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 shadow-sm"
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Most Popular
                  </span>
                )}
                
                <div>
                  <h3 className="font-extrabold text-xl">{plan.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1 min-h-[32px]">{plan.desc}</p>
                  
                  <div className="my-6 flex items-baseline gap-1.5">
                    <span className="text-4xl font-black tracking-tight">${plan.price}</span>
                    <span className="text-xs text-muted-foreground font-medium">/ month</span>
                  </div>

                  <ul className="space-y-3.5 border-t border-slate-100 dark:border-slate-800 pt-6 mb-8">
                    {plan.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                        <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={plan.action}
                  className={`w-full py-2.5 rounded-xl text-sm font-bold transition-all border ${
                    plan.popular
                      ? "bg-primary text-primary-foreground hover:bg-primary/95 border-primary shadow-md shadow-primary/10"
                      : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-foreground"
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-20 md:py-28 max-w-3xl mx-auto px-4">
        <h2 className="text-3xl font-extrabold tracking-tight text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl overflow-hidden">
              <button
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full flex items-center justify-between p-5 text-left font-bold text-sm"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${activeFaq === idx ? "rotate-180" : ""}`} />
              </button>
              {activeFaq === idx && (
                <div className="px-5 pb-5 pt-1 text-sm text-muted-foreground leading-relaxed border-t border-slate-100 dark:border-slate-800 animate-in fade-in duration-200">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-auto bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 py-12 text-sm text-muted-foreground">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 font-bold text-xl text-primary mb-4">
              <span className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-black">W</span>
              <span>WorkSpot</span>
            </div>
            <p className="text-xs leading-relaxed max-w-[220px]">An intelligent ecosystem helping teams source top-tier candidates, and assisting candidate career development.</p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-3 uppercase tracking-wider text-xs">For Candidates</h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/jobs" className="hover:underline">Search Jobs</Link></li>
              <li><Link href="/internships" className="hover:underline">Explore Internships</Link></li>
              <li><Link href="/resume-studio" className="hover:underline">Resume Studio</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-3 uppercase tracking-wider text-xs">For Companies</h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={handleQuickRecruiterDemo} className="hover:underline text-left">Recruiter Portal</button></li>
              <li><a href="#" className="hover:underline">Pricing Plans</a></li>
              <li><a href="#" className="hover:underline">HR Integrations</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-3 uppercase tracking-wider text-xs">Security & Platform</h4>
            <p className="text-xs leading-relaxed mb-3">Supabase Secure Database layer & FastAPI analytical pipeline ready.</p>
            <div className="flex gap-4 text-xs font-semibold">
              <a href="#" className="hover:underline">Privacy</a>
              <a href="#" className="hover:underline">Terms</a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-slate-100 dark:border-slate-900 text-center text-xs">
          &copy; {new Date().getFullYear()} WorkSpot Inc. All rights reserved. Built with Next.js 15, React 19, and Tailwind CSS.
        </div>
      </footer>
    </div>
  );
}

function MenuIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      {...props}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
    </svg>
  );
}
