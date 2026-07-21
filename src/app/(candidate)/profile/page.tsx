"use client";

import React, { useState } from "react";
import { useMockData } from "@/context/MockDataContext";
import { 
  User, Mail, MapPin, Briefcase, GraduationCap, Code2, Plus, 
  Trash2, Edit, Save, X, Globe, CheckCircle2, ChevronRight, Award
} from "lucide-react";

const Github = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" rx="1" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);


export default function CandidateProfilePage() {
  const { candidateProfile, setCandidateProfile, addNotification } = useMockData();
  const [editMode, setEditMode] = useState<string | null>(null);

  // Form states matching Profile structure for editing
  const [aboutText, setAboutText] = useState(candidateProfile.about);
  const [newExp, setNewExp] = useState({ role: "", company: "", startDate: "", endDate: "", description: "" });
  const [newEdu, setNewEdu] = useState({ school: "", degree: "", fieldOfStudy: "", startDate: "", endDate: "" });
  const [newProj, setNewProj] = useState({ title: "", description: "", technologies: "", link: "" });
  const [newSkillName, setNewSkillName] = useState("");
  const [availability, setAvailability] = useState(candidateProfile.availability);
  const [resumeVisibility, setResumeVisibility] = useState(candidateProfile.resumeVisibility);

  const toggleEdit = (section: string) => {
    if (editMode === section) {
      setEditMode(null);
    } else {
      setEditMode(section);
      // Reset edit forms
      setAboutText(candidateProfile.about);
      setAvailability(candidateProfile.availability);
      setResumeVisibility(candidateProfile.resumeVisibility);
    }
  };

  const handleSaveAbout = () => {
    setCandidateProfile({
      ...candidateProfile,
      about: aboutText
    });
    setEditMode(null);
    addNotification("success", "Profile Updated", "About section successfully saved.");
  };

  const handleAddExperience = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExp.role || !newExp.company) return;
    
    const updated = [
      {
        id: `exp-${Date.now()}`,
        role: newExp.role,
        company: newExp.company,
        startDate: newExp.startDate || "2026",
        endDate: newExp.endDate || "Present",
        current: !newExp.endDate,
        description: newExp.description
      },
      ...candidateProfile.experience
    ];

    setCandidateProfile({ ...candidateProfile, experience: updated });
    setNewExp({ role: "", company: "", startDate: "", endDate: "", description: "" });
    setEditMode(null);
    addNotification("success", "Experience Added", "Successfully updated your work history.");
  };

  const handleRemoveExperience = (id: string) => {
    const updated = candidateProfile.experience.filter(e => e.id !== id);
    setCandidateProfile({ ...candidateProfile, experience: updated });
    addNotification("info", "Experience Removed", "Removed work history entry.");
  };

  const handleAddEducation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEdu.school || !newEdu.degree) return;

    const updated = [
      {
        id: `edu-${Date.now()}`,
        school: newEdu.school,
        degree: newEdu.degree,
        fieldOfStudy: newEdu.fieldOfStudy,
        startDate: newEdu.startDate || "2022",
        endDate: newEdu.endDate || "2026"
      },
      ...candidateProfile.education
    ];

    setCandidateProfile({ ...candidateProfile, education: updated });
    setNewEdu({ school: "", degree: "", fieldOfStudy: "", startDate: "", endDate: "" });
    setEditMode(null);
    addNotification("success", "Education Added", "Successfully updated academic history.");
  };

  const handleRemoveEducation = (id: string) => {
    const updated = candidateProfile.education.filter(e => e.id !== id);
    setCandidateProfile({ ...candidateProfile, education: updated });
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProj.title) return;

    const updated = [
      {
        id: `proj-${Date.now()}`,
        title: newProj.title,
        description: newProj.description,
        technologies: newProj.technologies.split(",").map(t => t.trim()).filter(Boolean),
        link: newProj.link
      },
      ...candidateProfile.projects
    ];

    setCandidateProfile({ ...candidateProfile, projects: updated });
    setNewProj({ title: "", description: "", technologies: "", link: "" });
    setEditMode(null);
    addNotification("success", "Project Added", "New project loaded to profile canvas.");
  };

  const handleRemoveProject = (id: string) => {
    const updated = candidateProfile.projects.filter(p => p.id !== id);
    setCandidateProfile({ ...candidateProfile, projects: updated });
  };

  const handleAddSkill = () => {
    if (!newSkillName.trim()) return;
    const updated = [
      ...candidateProfile.skills,
      { id: `s-${Date.now()}`, name: newSkillName.trim(), level: 80 }
    ];
    setCandidateProfile({ ...candidateProfile, skills: updated });
    setNewSkillName("");
    addNotification("success", "Skill Added", `Added '${newSkillName.trim()}' to your profile.`);
  };

  const handleRemoveSkill = (id: string) => {
    const updated = candidateProfile.skills.filter(s => s.id !== id);
    setCandidateProfile({ ...candidateProfile, skills: updated });
  };

  const handleSavePreferences = () => {
    setCandidateProfile({
      ...candidateProfile,
      availability,
      resumeVisibility
    });
    setEditMode(null);
    addNotification("success", "Preferences Updated", "Visibility and availability flags updated.");
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-4xl mx-auto">
      {/* 1. PROFILE HEADER CARD (LinkedIn Style) */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-xs relative">
        <div className="h-32 sm:h-44 bg-gradient-to-r from-blue-600 via-sky-400 to-cyan-300" />
        <div className="p-6 pt-0 relative flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-16 sm:-mt-20">
            <img
              src={candidateProfile.avatarUrl}
              alt={candidateProfile.name}
              className="w-28 h-28 sm:w-36 sm:h-36 rounded-full object-cover border-4 border-card shadow-md relative z-10"
            />
            <div className="space-y-1 mt-2 sm:mt-0">
              <h2 className="text-xl sm:text-2xl font-black leading-tight flex items-center gap-1.5">
                {candidateProfile.name}
                <CheckCircle2 className="w-5 h-5 text-primary fill-primary/10" />
              </h2>
              <p className="text-sm font-semibold text-muted-foreground">{candidateProfile.title}</p>
              <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-1">
                <MapPin className="w-4 h-4 text-muted-foreground/80" />
                {candidateProfile.location}
              </p>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            <a 
              href={`https://${candidateProfile.github}`} 
              target="_blank" 
              rel="noreferrer"
              className="p-2 border border-border hover:bg-accent rounded-xl text-muted-foreground transition-colors"
            >
              <Github className="w-4.5 h-4.5" />
            </a>
            <a 
              href={`https://${candidateProfile.linkedin}`} 
              target="_blank" 
              rel="noreferrer"
              className="p-2 border border-border hover:bg-accent rounded-xl text-muted-foreground transition-colors"
            >
              <Linkedin className="w-4.5 h-4.5" />
            </a>
            <a 
              href={`https://${candidateProfile.portfolioUrl}`} 
              target="_blank" 
              rel="noreferrer"
              className="p-2 border border-border hover:bg-accent rounded-xl text-muted-foreground transition-colors"
            >
              <Globe className="w-4.5 h-4.5" />
            </a>
          </div>
        </div>
      </div>

      {/* 2. PREFERENCES QUICK SECTION */}
      <div className="bg-card border border-border p-6 rounded-2xl shadow-xs">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-extrabold text-base">Ecosystem Status</h3>
          <button onClick={() => toggleEdit("prefs")} className="p-1.5 hover:bg-accent rounded-lg text-primary transition-colors">
            {editMode === "prefs" ? <X className="w-4.5 h-4.5" /> : <Edit className="w-4.5 h-4.5" />}
          </button>
        </div>

        {editMode === "prefs" ? (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase mb-1">Availability</label>
                <select 
                  value={availability} 
                  onChange={(e) => setAvailability(e.target.value as any)}
                  className="w-full px-3 py-2 border border-border bg-card rounded-xl text-xs outline-none"
                >
                  <option value="Immediate">Immediate Joining</option>
                  <option value="1 Month Notice">1 Month Notice</option>
                  <option value="3 Months Notice">3 Months Notice</option>
                  <option value="Not Looking">Not Looking</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase mb-1">Resume Visibility</label>
                <select 
                  value={resumeVisibility} 
                  onChange={(e) => setResumeVisibility(e.target.value as any)}
                  className="w-full px-3 py-2 border border-border bg-card rounded-xl text-xs outline-none"
                >
                  <option value="Public">Public (All Recruiters)</option>
                  <option value="Only Recruiters">Recruiters Only</option>
                  <option value="Private">Private</option>
                </select>
              </div>
            </div>
            <button onClick={handleSavePreferences} className="flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground font-bold text-xs rounded-xl shadow-xs">
              <Save className="w-4 h-4" /> Save
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 border border-border bg-muted/20 rounded-xl">
              <p className="text-[10px] text-muted-foreground font-semibold uppercase">Joining Timeframe</p>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-1">{candidateProfile.availability}</p>
            </div>
            <div className="p-3 border border-border bg-muted/20 rounded-xl">
              <p className="text-[10px] text-muted-foreground font-semibold uppercase">Recruiter Profile Visibility</p>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-1">{candidateProfile.resumeVisibility}</p>
            </div>
          </div>
        )}
      </div>

      {/* 3. ABOUT SECTION */}
      <div className="bg-card border border-border p-6 rounded-2xl shadow-xs">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-extrabold text-base">Summary</h3>
          <button onClick={() => toggleEdit("about")} className="p-1.5 hover:bg-accent rounded-lg text-primary transition-colors">
            {editMode === "about" ? <X className="w-4.5 h-4.5" /> : <Edit className="w-4.5 h-4.5" />}
          </button>
        </div>

        {editMode === "about" ? (
          <div className="space-y-3 animate-in fade-in duration-200">
            <textarea
              value={aboutText}
              onChange={(e) => setAboutText(e.target.value)}
              rows={4}
              className="w-full p-3 bg-muted/30 border border-border rounded-xl text-xs outline-none focus:border-primary focus:ring-1 focus:ring-primary/20"
            />
            <button onClick={handleSaveAbout} className="flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground font-bold text-xs rounded-xl shadow-xs">
              <Save className="w-4 h-4" /> Save
            </button>
          </div>
        ) : (
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-350">{candidateProfile.about}</p>
        )}
      </div>

      {/* 4. WORK HISTORY / EXPERIENCE */}
      <div className="bg-card border border-border p-6 rounded-2xl shadow-xs space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-extrabold text-base">Work Experience</h3>
          <button onClick={() => toggleEdit("experience")} className="p-1.5 hover:bg-accent rounded-lg text-primary transition-colors">
            {editMode === "experience" ? <X className="w-4.5 h-4.5" /> : <Plus className="w-4.5 h-4.5" />}
          </button>
        </div>

        {editMode === "experience" && (
          <form onSubmit={handleAddExperience} className="p-4 border border-border rounded-xl space-y-3 bg-muted/20 animate-in fade-in duration-200">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Add Work Entry</p>
            <div className="grid grid-cols-2 gap-3">
              <input
                placeholder="Job Role Name"
                required
                value={newExp.role}
                onChange={(e) => setNewExp({ ...newExp, role: e.target.value })}
                className="px-3 py-2 border border-border bg-card rounded-xl text-xs outline-none"
              />
              <input
                placeholder="Company Name"
                required
                value={newExp.company}
                onChange={(e) => setNewExp({ ...newExp, company: e.target.value })}
                className="px-3 py-2 border border-border bg-card rounded-xl text-xs outline-none"
              />
              <input
                placeholder="Start Date (e.g. 2024-06)"
                value={newExp.startDate}
                onChange={(e) => setNewExp({ ...newExp, startDate: e.target.value })}
                className="px-3 py-2 border border-border bg-card rounded-xl text-xs outline-none"
              />
              <input
                placeholder="End Date (Empty if Present)"
                value={newExp.endDate}
                onChange={(e) => setNewExp({ ...newExp, endDate: e.target.value })}
                className="px-3 py-2 border border-border bg-card rounded-xl text-xs outline-none"
              />
            </div>
            <textarea
              placeholder="Responsibilities and accomplishments..."
              value={newExp.description}
              onChange={(e) => setNewExp({ ...newExp, description: e.target.value })}
              rows={2}
              className="w-full p-3 border border-border bg-card rounded-xl text-xs outline-none"
            />
            <button type="submit" className="flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground font-bold text-xs rounded-xl">
              <Plus className="w-4 h-4" /> Add Experience
            </button>
          </form>
        )}

        <div className="space-y-5">
          {candidateProfile.experience.map((exp) => (
            <div key={exp.id} className="flex gap-4 group relative">
              <div className="w-10 h-10 bg-primary/5 border border-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Briefcase className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">{exp.role}</h4>
                <p className="text-xs text-muted-foreground mt-0.5">{exp.company} &bull; {exp.startDate} - {exp.endDate}</p>
                <p className="text-xs leading-relaxed mt-2 text-slate-600 dark:text-slate-400">{exp.description}</p>
              </div>
              <button
                onClick={() => handleRemoveExperience(exp.id)}
                className="opacity-0 group-hover:opacity-100 absolute right-0 top-0 p-1 text-muted-foreground hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-all"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 5. ACADEMIC DATA / EDUCATION */}
      <div className="bg-card border border-border p-6 rounded-2xl shadow-xs space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-extrabold text-base">Education</h3>
          <button onClick={() => toggleEdit("education")} className="p-1.5 hover:bg-accent rounded-lg text-primary transition-colors">
            {editMode === "education" ? <X className="w-4.5 h-4.5" /> : <Plus className="w-4.5 h-4.5" />}
          </button>
        </div>

        {editMode === "education" && (
          <form onSubmit={handleAddEducation} className="p-4 border border-border rounded-xl space-y-3 bg-muted/20 animate-in fade-in duration-200">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Add Education Entry</p>
            <div className="grid grid-cols-2 gap-3">
              <input
                placeholder="University / School"
                required
                value={newEdu.school}
                onChange={(e) => setNewEdu({ ...newEdu, school: e.target.value })}
                className="px-3 py-2 border border-border bg-card rounded-xl text-xs outline-none"
              />
              <input
                placeholder="Degree Name"
                required
                value={newEdu.degree}
                onChange={(e) => setNewEdu({ ...newEdu, degree: e.target.value })}
                className="px-3 py-2 border border-border bg-card rounded-xl text-xs outline-none"
              />
              <input
                placeholder="Field of Study"
                required
                value={newEdu.fieldOfStudy}
                onChange={(e) => setNewEdu({ ...newEdu, fieldOfStudy: e.target.value })}
                className="px-3 py-2 border border-border bg-card rounded-xl text-xs outline-none"
              />
              <div className="flex gap-2">
                <input
                  placeholder="Start Year"
                  value={newEdu.startDate}
                  onChange={(e) => setNewEdu({ ...newEdu, startDate: e.target.value })}
                  className="w-1/2 px-3 py-2 border border-border bg-card rounded-xl text-xs outline-none"
                />
                <input
                  placeholder="End Year"
                  value={newEdu.endDate}
                  onChange={(e) => setNewEdu({ ...newEdu, endDate: e.target.value })}
                  className="w-1/2 px-3 py-2 border border-border bg-card rounded-xl text-xs outline-none"
                />
              </div>
            </div>
            <button type="submit" className="flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground font-bold text-xs rounded-xl">
              <Plus className="w-4 h-4" /> Add Education
            </button>
          </form>
        )}

        <div className="space-y-4">
          {candidateProfile.education.map((edu) => (
            <div key={edu.id} className="flex gap-4 group relative">
              <div className="w-10 h-10 bg-primary/5 border border-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">{edu.school}</h4>
                <p className="text-xs text-slate-700 dark:text-slate-350">{edu.degree} &bull; {edu.fieldOfStudy}</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">{edu.startDate} - {edu.endDate} {edu.grade && `| GPA: ${edu.grade}`}</p>
              </div>
              <button
                onClick={() => handleRemoveEducation(edu.id)}
                className="opacity-0 group-hover:opacity-100 absolute right-0 top-0 p-1 text-muted-foreground hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-all"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 6. TECHNICAL SKILLS GRID */}
      <div className="bg-card border border-border p-6 rounded-2xl shadow-xs space-y-4">
        <h3 className="font-extrabold text-base">Key Skillsets</h3>
        <div className="flex gap-2">
          <input
            placeholder="Add a skill..."
            value={newSkillName}
            onChange={(e) => setNewSkillName(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") handleAddSkill(); }}
            className="flex-1 px-3 py-1.5 border border-border bg-muted/20 focus:bg-card focus:border-primary rounded-xl text-xs outline-none"
          />
          <button onClick={handleAddSkill} className="px-3 bg-primary text-primary-foreground font-bold text-xs rounded-xl">
            Add
          </button>
        </div>

        <div className="flex flex-wrap gap-2.5 pt-2">
          {candidateProfile.skills.map((skill) => (
            <span
              key={skill.id}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 bg-primary/10 border border-primary/20 hover:bg-primary/20 text-primary rounded-full transition-colors"
            >
              <Code2 className="w-3.5 h-3.5" />
              {skill.name}
              <button onClick={() => handleRemoveSkill(skill.id)} className="text-primary hover:text-rose-500">
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      </div>

      {/* 7. ACHIEVEMENTS & LANGUAGES */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Achievements */}
        <div className="bg-card border border-border p-6 rounded-2xl shadow-xs space-y-3">
          <h3 className="font-extrabold text-base flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500" />
            Achievements
          </h3>
          <ul className="space-y-2.5">
            {candidateProfile.achievements.map((ach, idx) => (
              <li key={idx} className="text-xs text-slate-600 dark:text-slate-350 flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-amber-500 rounded-full flex-shrink-0 mt-1.5" />
                <span>{ach}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Languages */}
        <div className="bg-card border border-border p-6 rounded-2xl shadow-xs space-y-3">
          <h3 className="font-extrabold text-base flex items-center gap-2">
            <Globe className="w-5 h-5 text-indigo-500" />
            Languages
          </h3>
          <div className="flex flex-wrap gap-2 pt-1">
            {candidateProfile.languages.map((lang, idx) => (
              <span key={idx} className="px-2.5 py-1 bg-muted border border-border rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300">
                {lang}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
