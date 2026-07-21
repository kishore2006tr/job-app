"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useMockData, UserRole } from "@/context/MockDataContext";
import { Sparkles, User as UserIcon, Check, ChevronRight, ChevronLeft, MapPin, Briefcase, Plus, X } from "lucide-react";
import confetti from "canvas-confetti";

export default function OnboardingPage() {
  const router = useRouter();
  const { register } = useMockData();
  
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<UserRole>("Candidate");
  
  // Onboarding Form States
  const [title, setTitle] = useState("Frontend Engineer");
  const [location, setLocation] = useState("New York, NY");
  const [availability, setAvailability] = useState<"Immediate" | "1 Month Notice" | "3 Months Notice" | "Not Looking">("Immediate");
  const [skills, setSkills] = useState<string[]>(["React", "TypeScript", "Next.js"]);
  const [newSkill, setNewSkill] = useState("");
  const [internshipPref, setInternshipPref] = useState<string[]>(["AI/ML", "Full Stack", "Remote"]);

  // Pull temporary sign-up details from session storage
  useEffect(() => {
    const savedName = sessionStorage.getItem("onboarding_name");
    const savedEmail = sessionStorage.getItem("onboarding_email");
    const savedRole = sessionStorage.getItem("onboarding_role");
    
    if (savedName) setName(savedName);
    if (savedEmail) setEmail(savedEmail);
    if (savedRole) setRole(savedRole as UserRole);
  }, []);

  const handleAddSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const handleRemoveSkill = (skill: string) => {
    setSkills(skills.filter(s => s !== skill));
  };

  const handleTogglePref = (pref: string) => {
    if (internshipPref.includes(pref)) {
      setInternshipPref(internshipPref.filter(p => p !== pref));
    } else {
      setInternshipPref([...internshipPref, pref]);
    }
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      // Step 4: Complete Onboarding
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
      });
      
      setTimeout(() => {
        register(name, email, role, {
          title,
          location,
          availability,
          skills,
          internshipPref
        });
        
        sessionStorage.clear();
        
        if (role === "Recruiter") {
          router.push("/recruiter/dashboard");
        } else {
          router.push("/dashboard");
        }
      }, 1000);
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const stepsList = [
    { label: "Profile Info" },
    { label: "Skills & Interests" },
    { label: "Work Preferences" },
    { label: "Final Review" }
  ];

  return (
    <div className="py-2">
      {/* Step Indicators */}
      <div className="flex items-center justify-between mb-8 border-b border-border pb-4">
        {stepsList.map((s, idx) => (
          <div key={idx} className="flex flex-col items-center gap-1.5 flex-1 relative">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
              step > idx + 1 
                ? "bg-emerald-500 text-white" 
                : step === idx + 1 
                  ? "bg-primary text-white scale-110 shadow-md shadow-primary/20" 
                  : "bg-muted text-muted-foreground"
            }`}>
              {step > idx + 1 ? <Check className="w-4 h-4 stroke-[3]" /> : idx + 1}
            </div>
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider text-center hidden sm:block">
              {s.label}
            </span>
          </div>
        ))}
      </div>

      {/* STEP CONTENT PANEL */}
      <div className="min-h-[260px] animate-in fade-in duration-200">
        {/* STEP 1: Basic Info */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="text-center mb-4">
              <h3 className="text-lg font-bold">Let&apos;s build your core profile</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Confirm your professional headline and avatar details.</p>
            </div>
            
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                Display Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 bg-muted/30 border border-border focus:border-primary/50 focus:ring-1 focus:ring-primary/20 rounded-xl text-sm outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                Professional Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Frontend & Full Stack Engineer"
                className="w-full px-4 py-2 bg-muted/30 border border-border focus:border-primary/50 focus:ring-1 focus:ring-primary/20 rounded-xl text-sm outline-none transition-all"
              />
            </div>
            
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                Primary Role
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className="w-full px-4 py-2 bg-card border border-border rounded-xl text-sm outline-none focus:border-primary"
              >
                <option value="Candidate">Candidate / Student</option>
                <option value="Recruiter">Recruiter / Employer</option>
                <option value="CompanyAdmin">Company Administrator</option>
                <option value="PlatformAdmin">Platform Administrator</option>
              </select>
            </div>
          </div>
        )}

        {/* STEP 2: Skills & Career Interests */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="text-center mb-4">
              <h3 className="text-lg font-bold">Showcase your capabilities</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Add tags that best describe your technical skillset.</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                Technical Skills (Press Enter to Add)
              </label>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); handleAddSkill(); } }}
                  placeholder="e.g. Docker, Python, Rust"
                  className="flex-1 px-4 py-2 bg-muted/30 border border-border focus:border-primary/50 focus:ring-1 focus:ring-primary/20 rounded-xl text-sm outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={handleAddSkill}
                  className="px-3.5 bg-muted border border-border hover:bg-accent rounded-xl"
                >
                  <Plus className="w-4 h-4 text-foreground" />
                </button>
              </div>

              {/* Skills Tags List */}
              <div className="flex flex-wrap gap-2 max-h-[120px] overflow-y-auto p-1">
                {skills.length === 0 ? (
                  <p className="text-xs text-muted-foreground">No skills added yet. Add tags to improve matches.</p>
                ) : (
                  skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 bg-primary/10 border border-primary/20 text-primary rounded-full hover:bg-primary/20"
                    >
                      {skill}
                      <button type="button" onClick={() => handleRemoveSkill(skill)}>
                        <X className="w-3.5 h-3.5 hover:text-rose-500" />
                      </button>
                    </span>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Work Preferences */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="text-center mb-4">
              <h3 className="text-lg font-bold">Preferences & Location</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Where are you looking and when can you join?</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                Preferred Headquarters Location
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-2.5 w-4.5 h-4.5 text-muted-foreground" />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="New York, NY or Remote"
                  className="w-full pl-10 pr-4 py-2 bg-muted/30 border border-border focus:border-primary/50 focus:ring-1 focus:ring-primary/20 rounded-xl text-sm outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                Joining Availability
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(["Immediate", "1 Month Notice", "3 Months Notice", "Not Looking"] as const).map((avail) => (
                  <button
                    key={avail}
                    type="button"
                    onClick={() => setAvailability(avail)}
                    className={`py-2 px-3 text-xs font-semibold rounded-xl border transition-all ${
                      availability === avail
                        ? "bg-primary text-primary-foreground border-primary shadow-xs"
                        : "bg-muted/30 border-border hover:bg-muted/50 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {avail}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: Final Review */}
        {step === 4 && (
          <div className="space-y-4">
            <div className="text-center mb-4">
              <Sparkles className="w-8 h-8 text-amber-500 fill-amber-500/10 mx-auto mb-2 animate-bounce" />
              <h3 className="text-lg font-bold">Ready to unlock WorkSpot?</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Please review your setup details before launching your dashboard.</p>
            </div>

            <div className="bg-muted/20 border border-border p-4 rounded-xl space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-muted-foreground">Name:</span>
                <span className="font-bold">{name}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-muted-foreground">Target Title:</span>
                <span className="font-bold">{title}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-muted-foreground">Selected Role:</span>
                <span className="font-bold text-primary capitalize">{role}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-muted-foreground">Skills:</span>
                <span className="font-bold text-right max-w-[180px] truncate">{skills.join(", ") || "None"}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-muted-foreground">Location:</span>
                <span className="font-bold">{location}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* FOOTER WIDGET BUTTONS */}
      <div className="flex justify-between items-center mt-8 border-t border-border pt-4">
        <button
          type="button"
          onClick={handlePrev}
          disabled={step === 1}
          className="flex items-center gap-1 px-4 py-2 border border-border text-xs font-bold rounded-xl text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:pointer-events-none transition-all"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>
        
        <button
          type="button"
          onClick={handleNext}
          className="flex items-center gap-1.5 px-6 py-2.5 bg-primary text-primary-foreground font-bold text-xs rounded-xl shadow-md hover:bg-primary/95 transition-all shadow-primary/10"
        >
          {step === 4 ? "Complete Setup" : "Next Step"}
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
