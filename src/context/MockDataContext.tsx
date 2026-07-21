"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";

// --- TYPES & INTERFACES ---

export type UserRole = "Candidate" | "Recruiter" | "CompanyAdmin" | "PlatformAdmin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  companyId?: string;
}

export interface CandidateProfile {
  id: string;
  name: string;
  avatarUrl: string;
  title: string;
  location: string;
  about: string;
  experience: {
    id: string;
    role: string;
    company: string;
    logoUrl?: string;
    startDate: string;
    endDate: string;
    current: boolean;
    description: string;
  }[];
  education: {
    id: string;
    school: string;
    degree: string;
    fieldOfStudy: string;
    startDate: string;
    endDate: string;
    grade?: string;
  }[];
  projects: {
    id: string;
    title: string;
    description: string;
    technologies: string[];
    link?: string;
  }[];
  skills: { id: string; name: string; level: number }[];
  certifications: { id: string; name: string; issuer: string; date: string }[];
  achievements: string[];
  languages: string[];
  github?: string;
  linkedin?: string;
  portfolioUrl?: string;
  availability: "Immediate" | "1 Month Notice" | "3 Months Notice" | "Not Looking";
  resumeVisibility: "Public" | "Only Recruiters" | "Private";
}

export interface Company {
  id: string;
  name: string;
  logo: string;
  tagline: string;
  description: string;
  website: string;
  size: string;
  headquarters: string;
  techStack: string[];
  culture: string[];
  gallery: string[];
  benefits: string[];
  rating: number;
}

export interface Job {
  id: string;
  companyId: string;
  companyName: string;
  companyLogo: string;
  title: string;
  location: string;
  type: "Full-Time" | "Part-Time" | "Contract" | "Remote" | "Hybrid";
  salary: string;
  experienceLevel: "Entry" | "Mid" | "Senior" | "Lead";
  skillsRequired: string[];
  aiScore: number;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  deadline: string;
  category: string;
  recruiter: {
    name: string;
    role: string;
    avatar: string;
  };
}

export interface Internship {
  id: string;
  companyId: string;
  companyName: string;
  companyLogo: string;
  title: string;
  location: string;
  stipend: string;
  duration: string;
  mentorName: string;
  mentorRole: string;
  learningOutcomes: string[];
  technologies: string[];
  hasPPO: boolean;
  hasCertificate: boolean;
  category: "Summer" | "Winter" | "Campus" | "Research" | "AI/ML" | "Cybersecurity" | "Cloud" | "Full Stack" | "Remote";
  aiScore: number;
}

export interface Application {
  id: string;
  jobId?: string;
  internshipId?: string;
  candidateId: string;
  candidateName: string;
  candidateTitle: string;
  candidateAvatar: string;
  candidateEmail: string;
  appliedDate: string;
  stage: "Applied" | "AI Screening" | "Shortlisted" | "Assessment" | "Technical Interview" | "HR Interview" | "Offer" | "Hired";
  atsScore: number;
  matchScore: number;
  recruiterNotes?: string;
}

export interface Interview {
  id: string;
  applicationId: string;
  title: string;
  date: string;
  time: string;
  type: "Technical Mock" | "Technical Interview" | "HR Interview" | "Coding Assessment";
  interviewer: string;
  link?: string;
  notes?: string;
  status: "Upcoming" | "Completed" | "Cancelled";
  feedback?: string;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  text: string;
  timestamp: string;
  read: boolean;
  attachments?: { name: string; url: string; type: string }[];
}

export interface Chat {
  id: string;
  participantId: string;
  participantName: string;
  participantAvatar: string;
  participantRole: string;
  lastMessageText: string;
  lastMessageTime: string;
}

export interface Notification {
  id: string;
  type: "info" | "success" | "warning" | "error";
  title: string;
  description: string;
  time: string;
  read: boolean;
}

export interface LearningPath {
  id: string;
  title: string;
  category: string;
  progress: number;
  skillsAcquired: string[];
  steps: { id: string; title: string; completed: boolean; type: "video" | "quiz" | "code" }[];
}

export interface ResumeVersion {
  id: string;
  name: string;
  uploadedAt: string;
  atsScore: number;
  resumeUrl?: string;
  suggestions: string[];
  keywords: { word: string; present: boolean; count: number }[];
  formattingScore: number;
}

// --- CONTEXT STATE INTERFACE ---

interface MockDataContextType {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  candidateProfile: CandidateProfile;
  setCandidateProfile: (profile: CandidateProfile) => void;
  companies: Company[];
  jobs: Job[];
  internships: Internship[];
  applications: Application[];
  setApplications: React.Dispatch<React.SetStateAction<Application[]>>;
  interviews: Interview[];
  setInterviews: React.Dispatch<React.SetStateAction<Interview[]>>;
  chats: Chat[];
  messages: Message[];
  notifications: Notification[];
  learningPaths: LearningPath[];
  resumeVersions: ResumeVersion[];
  login: (email: string, role: UserRole) => boolean;
  logout: () => void;
  register: (name: string, email: string, role: UserRole, details?: any) => void;
  applyForOpportunity: (id: string, isJob: boolean) => void;
  moveApplicationStage: (applicationId: string, newStage: Application["stage"]) => void;
  sendChatMessage: (chatId: string, text: string, attachments?: any) => void;
  scheduleInterview: (interview: Omit<Interview, "id" | "status">) => void;
  updateInterviewStatus: (id: string, status: Interview["status"], feedback?: string) => void;
  uploadResume: (name: string, textContent?: string) => void;
  deleteResume: (id: string) => void;
  markNotificationsAsRead: () => void;
  addNotification: (type: Notification["type"], title: string, description: string) => void;
  completeLearningStep: (pathId: string, stepId: string) => void;
}

// --- MOCK CONSTANTS ---

const MOCK_COMPANIES: Company[] = [
  {
    id: "stripe",
    name: "Stripe",
    logo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=128&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    tagline: "Financial Infrastructure for the Internet",
    description: "Stripe is a suite of APIs powering online payment processing and commerce solutions for internet businesses of all sizes, from startups to global market leaders.",
    website: "stripe.com",
    size: "5,000 - 10,000 Employees",
    headquarters: "San Francisco, CA",
    techStack: ["Ruby", "Go", "TypeScript", "React", "AWS", "MongoDB"],
    culture: ["User First", "Deep Thinking", "Rigorous Craftsmanship", "Inclusivity"],
    gallery: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=600&auto=format&fit=crop&q=80"
    ],
    benefits: ["Full Medical/Dental", "Flexible Work Options", "Generous Equity", "$2k/year Learning Budget", "Onsite Organic Kitchen"],
    rating: 4.8
  },
  {
    id: "vercel",
    name: "Vercel",
    logo: "https://images.unsplash.com/photo-1618401471353-b98aedd07871?w=128&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    tagline: "The Frontend Cloud",
    description: "Vercel provides developer tools and cloud infrastructure to build, scale, and secure a faster, more personalized web. Home of Next.js.",
    website: "vercel.com",
    size: "500 - 1,000 Employees",
    headquarters: "Remote First",
    techStack: ["TypeScript", "Next.js", "React", "Rust", "Node.js", "Serverless Edge"],
    culture: ["Speed and Performance", "Delight Developers", "Remote Autonomy", "Pixel Perfection"],
    gallery: [
      "https://images.unsplash.com/photo-1542744094-3a31f103e35f?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80"
    ],
    benefits: ["Unlimited PTO", "Home Office Stipend ($1.5k)", "Health & Wellness Allowance", "Stock Options", "Annual Team Retreats"],
    rating: 4.9
  },
  {
    id: "notion",
    name: "Notion",
    logo: "https://images.unsplash.com/photo-1606857521015-7f9fcf423740?w=128&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    tagline: "Your Connected Workspace",
    description: "Notion is the single workspace where you can write, plan, share, and get organized. It blends notes, docs, task management, and wikis into a beautiful customizable canvas.",
    website: "notion.so",
    size: "1,000 - 2,000 Employees",
    headquarters: "San Francisco, CA",
    techStack: ["TypeScript", "React", "Node.js", "PostgreSQL", "React Native"],
    culture: ["Thoughtful Design", "User Empowerment", "Clear Communication", "Continuous Learning"],
    gallery: [
      "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&auto=format&fit=crop&q=80"
    ],
    benefits: ["Top-tier Health Insurance", "Wellness & Fitness Stipends", "Daily Catered Lunch", "Workspace Budget", "Annual Volunteering PTO"],
    rating: 4.7
  }
];

const MOCK_JOBS: Job[] = [
  {
    id: "job-1",
    companyId: "stripe",
    companyName: "Stripe",
    companyLogo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=128&auto=format&fit=crop&q=60",
    title: "Senior Full Stack Engineer - Payment Methods",
    location: "San Francisco, CA (Hybrid)",
    type: "Full-Time",
    salary: "$165,000 - $210,000 / year",
    experienceLevel: "Senior",
    skillsRequired: ["React", "TypeScript", "Node.js", "Go", "APIs"],
    aiScore: 92,
    description: "We are looking for a Senior Full Stack Engineer to lead the design and development of Stripe's expanding global payment methods dashboard. You will work closely with product managers and other engineers to craft highly scalable interfaces and robust backend integration points.",
    responsibilities: [
      "Lead frontend features and modular component design for the merchant payment management systems.",
      "Work closely with our API teams to model data structures and integrate new localized payment methods.",
      "Provide technical mentorship to junior engineers, conduct code reviews, and drive architecture conversations.",
      "Maintain high unit and integration test coverage across the payments stack."
    ],
    requirements: [
      "5+ years of software engineering experience building complex web applications.",
      "Expertise in modern frontend technologies like React, TypeScript, and Tailwind CSS.",
      "Strong database fundamentals and backend development experience using Node.js or Go.",
      "Deep understanding of web performance, browser constraints, and building highly accessible (WCAG) apps."
    ],
    benefits: [
      "Competitive salary + premium stock options.",
      "Comprehensive medical, dental, and vision insurance.",
      "Flexible hybrid model (2 days onsite, 3 remote).",
      "Annual education reimbursement program ($2,000 limit)."
    ],
    deadline: "2026-08-30",
    category: "Full Stack",
    recruiter: {
      name: "Sophia Martinez",
      role: "Lead Recruiter",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=128&auto=format&fit=crop&q=60"
    }
  },
  {
    id: "job-2",
    companyId: "vercel",
    companyName: "Vercel",
    companyLogo: "https://images.unsplash.com/photo-1618401471353-b98aedd07871?w=128&auto=format&fit=crop&q=60",
    title: "React/Next.js Core Developer",
    location: "Remote (Global)",
    type: "Remote",
    salary: "$180,000 - $230,000 / year",
    experienceLevel: "Senior",
    skillsRequired: ["Next.js", "React", "TypeScript", "Rust", "Web Performance"],
    aiScore: 96,
    description: "Vercel is looking for a Software Engineer to join our Next.js Core Team. You will build and optimize the compiler, bundler layers, and runtime libraries that power next-generation React frameworks.",
    responsibilities: [
      "Develop and refine compiler extensions and loader engines inside the Next.js runtime.",
      "Optimize rendering paradigms (Server Components, Edge Middleware, Static Generation).",
      "Engage directly with the open-source React ecosystem, triaging feedback and building features."
    ],
    requirements: [
      "6+ years of JS/TS experience, with direct contributions to open-source developer tooling.",
      "Expert-level knowledge of React internals, bundling pipelines (Webpack, Vite, Turbopack), and build tooling.",
      "Knowledge of systems programming (Rust/Go) is highly desirable.",
      "Excellent communication and capability to build consensus in a remote-first team."
    ],
    benefits: [
      "Competitive salary and Vercel equity package.",
      "Work from anywhere in the world.",
      "Unlimited PTO with a minimum requirement of 4 weeks.",
      "Full hardware kit of choice (MacBook Pro, Monitor, Desk)."
    ],
    deadline: "2026-09-15",
    category: "Frontend",
    recruiter: {
      name: "Marcus Vance",
      role: "Head of Developer Talent",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=128&auto=format&fit=crop&q=60"
    }
  },
  {
    id: "job-3",
    companyId: "notion",
    companyName: "Notion",
    companyLogo: "https://images.unsplash.com/photo-1606857521015-7f9fcf423740?w=128&auto=format&fit=crop&q=60",
    title: "Frontend Product Engineer - Collaborative Editor",
    location: "San Francisco, CA (Hybrid)",
    type: "Full-Time",
    salary: "$140,000 - $185,000 / year",
    experienceLevel: "Mid",
    skillsRequired: ["React", "TypeScript", "ProseMirror", "WebSockets", "CSS"],
    aiScore: 84,
    description: "Notion's block editor is our primary product surface. As a Product Engineer, you will design collaborative features, interactive rich-text blocks, and optimize typing latency for millions of concurrent users.",
    responsibilities: [
      "Design and implement block-based editing features using ProseMirror and Canvas elements.",
      "Collaborate with the real-time syncing team to improve conflict-free replicated data structures (CRDT).",
      "Refine transition effects and block animations to make the writing environment feel fluid."
    ],
    requirements: [
      "3+ years of production frontend experience.",
      "Deep understanding of DOM mechanics, cursor state, rich-text frameworks, and collaborative systems.",
      "Highly design-conscious with a passion for building elegant, minimal writing surfaces.",
      "Fluency in TypeScript and styling paradigms."
    ],
    benefits: [
      "Fully covered medical, dental, and gym memberships.",
      "Catered organic meals at the SF HQ.",
      "Annual travel allowance.",
      "Custom workspace setups."
    ],
    deadline: "2026-08-25",
    category: "Frontend",
    recruiter: {
      name: "Chloe Dupont",
      role: "Engineering Recruiter",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=128&auto=format&fit=crop&q=60"
    }
  }
];

const MOCK_INTERNSHIPS: Internship[] = [
  {
    id: "intern-1",
    companyId: "vercel",
    companyName: "Vercel",
    companyLogo: "https://images.unsplash.com/photo-1618401471353-b98aedd07871?w=128&auto=format&fit=crop&q=60",
    title: "AI Tools & Developer Experience Intern",
    location: "Remote (US/Europe)",
    stipend: "$6,500 / month",
    duration: "6 Months",
    mentorName: "Lee Robinson",
    mentorRole: "VP of Developer Experience",
    learningOutcomes: ["Learn to design high-performance developer documentation", "Integrate generative AI SDKs into Next.js applications", "Contribute directly to open-source npm packages"],
    technologies: ["Next.js", "React", "Vercel AI SDK", "TypeScript", "Tailwind CSS"],
    hasPPO: true,
    hasCertificate: true,
    category: "AI/ML",
    aiScore: 94
  },
  {
    id: "intern-2",
    companyId: "stripe",
    companyName: "Stripe",
    companyLogo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=128&auto=format&fit=crop&q=60",
    title: "Software Engineer Intern - Billing Platform",
    location: "San Francisco, CA (Hybrid)",
    stipend: "$8,000 / month",
    duration: "3 Months (Summer)",
    mentorName: "David Hansson",
    mentorRole: "Principal Infrastructure Architect",
    learningOutcomes: ["Optimize distributed background workers", "Write unit/integration tests for critical transaction pipelines", "Explore microservice event streams"],
    technologies: ["Ruby", "Go", "Docker", "PostgreSQL"],
    hasPPO: true,
    hasCertificate: true,
    category: "Summer",
    aiScore: 88
  },
  {
    id: "intern-3",
    companyId: "notion",
    companyName: "Notion",
    companyLogo: "https://images.unsplash.com/photo-1606857521015-7f9fcf423740?w=128&auto=format&fit=crop&q=60",
    title: "Mobile App Engineer Intern",
    location: "San Francisco, CA (Onsite)",
    stipend: "$5,500 / month",
    duration: "4 Months",
    mentorName: "Sarah Jenkins",
    mentorRole: "Mobile Technical Director",
    learningOutcomes: ["Master cross-platform React Native modules", "Analyze and reduce app launch times", "Write native swift modules"],
    technologies: ["React Native", "TypeScript", "iOS Swift", "Fastlane"],
    hasPPO: false,
    hasCertificate: true,
    category: "Full Stack",
    aiScore: 82
  }
];

const INITIAL_PROFILE: CandidateProfile = {
  id: "cand-default",
  name: "Alex Rivera",
  avatarUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=256&auto=format&fit=crop&q=80",
  title: "Frontend & Full Stack Engineer | Next.js Specialist",
  location: "New York, NY",
  about: "Passionate engineer focusing on building highly visual, premium web platforms with React and TypeScript. Enjoys optimizing build scripts, crafting micro-animations, and building interactive dashboard architectures.",
  experience: [
    {
      id: "exp-1",
      role: "Frontend Engineer Associate",
      company: "Linear Technologies",
      startDate: "2025-06",
      endDate: "Present",
      current: true,
      description: "Building dashboard UI components for issue trackers. Refactored lists to support virtual scroll, reducing render times by 60%. Implemented responsive keyboard navigation utilities."
    },
    {
      id: "exp-2",
      role: "Software Engineering Intern",
      company: "Vercel",
      startDate: "2024-06",
      endDate: "2024-09",
      current: false,
      description: "Assisted the devrel team in crafting documentation examples for next-gen routing. Contributed styling and fixes to core landing sites using Tailwind CSS."
    }
  ],
  education: [
    {
      id: "edu-1",
      school: "New York University",
      degree: "Bachelor of Science",
      fieldOfStudy: "Computer Science",
      startDate: "2021-09",
      endDate: "2025-05",
      grade: "3.85 / 4.00"
    }
  ],
  projects: [
    {
      id: "proj-1",
      title: "FlowState - Visual Kanban Tool",
      description: "A fast, collaborative kanban task tracker built using Next.js 14 and react-beautiful-dnd, featuring keyboard shortkeys and offline sync logs.",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Zustand"],
      link: "github.com/alexrivera/flowstate"
    }
  ],
  skills: [
    { id: "s-1", name: "React", level: 95 },
    { id: "s-2", name: "TypeScript", level: 90 },
    { id: "s-3", name: "Next.js", level: 92 },
    { id: "s-4", name: "Tailwind CSS", level: 95 },
    { id: "s-5", name: "Node.js", level: 75 },
    { id: "s-6", name: "Framer Motion", level: 85 }
  ],
  certifications: [
    { id: "c-1", name: "AWS Certified Developer - Associate", issuer: "Amazon Web Services", date: "2025-02" }
  ],
  achievements: [
    "1st Place Winner at NYU Tech Hackathon (2024)",
    "Contributed 25+ merged pull requests to open-source CSS tools"
  ],
  languages: ["English (Native)", "Spanish (Conversational)"],
  github: "github.com/alexrivera",
  linkedin: "linkedin.com/in/alexrivera",
  portfolioUrl: "alexrivera.dev",
  availability: "Immediate",
  resumeVisibility: "Public"
};

const INITIAL_RESUME_VERSIONS: ResumeVersion[] = [
  {
    id: "res-1",
    name: "Alex_Rivera_Frontend_Lead_2026.pdf",
    uploadedAt: "2026-07-15 10:23",
    atsScore: 88,
    formattingScore: 92,
    suggestions: [
      "Consider quantifying achievements: e.g., instead of 'optimized list loading', use 'optimized list rendering to decrease latency by 60%'.",
      "Add 'AWS Developer' credentials directly to the summary statement.",
      "Remove older high school indicators to keep the format strictly professional."
    ],
    keywords: [
      { word: "React", present: true, count: 8 },
      { word: "TypeScript", present: true, count: 6 },
      { word: "Next.js", present: true, count: 5 },
      { word: "Kubernetes", present: false, count: 0 },
      { word: "CI/CD", present: true, count: 2 },
      { word: "Docker", present: false, count: 0 }
    ]
  }
];

const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: "notif-1",
    type: "success",
    title: "Application Status Updated",
    description: "Your application for Vercel: 'AI Tools Intern' has been moved to AI Screening.",
    time: "2 hours ago",
    read: false
  },
  {
    id: "notif-2",
    type: "info",
    title: "New Job Match (92%)",
    description: "Stripe just posted a new role: 'Senior Full Stack Engineer - Payment Methods'.",
    time: "1 day ago",
    read: false
  },
  {
    id: "notif-3",
    type: "warning",
    title: "Interview Schedule Confirmation",
    description: "Marcus Vance from Vercel requested an availability window for a Technical Mock.",
    time: "2 days ago",
    read: true
  }
];

const MOCK_PIPELINE_APPLICATIONS: Application[] = [
  {
    id: "app-1",
    jobId: "job-1",
    candidateId: "cand-default",
    candidateName: "Alex Rivera",
    candidateTitle: "Frontend & Full Stack Engineer",
    candidateAvatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=128",
    candidateEmail: "alex@rivera.dev",
    appliedDate: "2026-07-18",
    stage: "Applied",
    atsScore: 88,
    matchScore: 92
  },
  {
    id: "app-2",
    jobId: "job-1",
    candidateId: "cand-2",
    candidateName: "Elena Rostova",
    candidateTitle: "Senior Go Engineer",
    candidateAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=128",
    candidateEmail: "elena@rostova.io",
    appliedDate: "2026-07-19",
    stage: "AI Screening",
    atsScore: 91,
    matchScore: 94,
    recruiterNotes: "Excellent backend metrics. Screener scores top-tier in concurrent processes."
  },
  {
    id: "app-3",
    jobId: "job-1",
    candidateId: "cand-3",
    candidateName: "Daniel Kweon",
    candidateTitle: "Lead UI Developer",
    candidateAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=128",
    candidateEmail: "daniel@kweon.co",
    appliedDate: "2026-07-15",
    stage: "Shortlisted",
    atsScore: 85,
    matchScore: 89,
    recruiterNotes: "Solid portfolio. Very linear-inspired interfaces."
  },
  {
    id: "app-4",
    jobId: "job-1",
    candidateId: "cand-4",
    candidateName: "Tariq Al-Sabah",
    candidateTitle: "Full Stack Developer",
    candidateAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=128",
    candidateEmail: "tariq@alsabah.dev",
    appliedDate: "2026-07-10",
    stage: "Assessment",
    atsScore: 94,
    matchScore: 95,
    recruiterNotes: "Completed code project in record time. Zero leaks."
  },
  {
    id: "app-5",
    jobId: "job-1",
    candidateId: "cand-5",
    candidateName: "Sophia Zhang",
    candidateTitle: "React Architect",
    candidateAvatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=128",
    candidateEmail: "sophia@zhang.dev",
    appliedDate: "2026-07-08",
    stage: "Technical Interview",
    atsScore: 95,
    matchScore: 97
  }
];

const INITIAL_INTERVIEWS: Interview[] = [
  {
    id: "int-1",
    applicationId: "app-1",
    title: "AI Tools Technical Mock",
    date: "2026-07-24",
    time: "14:00",
    type: "Technical Mock",
    interviewer: "Lee Robinson (Vercel VP)",
    link: "meet.google.com/wps-vercel-mock",
    notes: "Review Next.js 15 Server Action security and cache hooks beforehand.",
    status: "Upcoming"
  },
  {
    id: "int-2",
    applicationId: "app-1",
    title: "Payment Methods Exploratory Round",
    date: "2026-07-16",
    time: "10:30",
    type: "HR Interview",
    interviewer: "Sophia Martinez (Stripe)",
    status: "Completed",
    feedback: "Exceptional system design review. Recommended to proceed directly to advanced screening."
  }
];

const INITIAL_CHATS: Chat[] = [
  {
    id: "chat-1",
    participantId: "rec-1",
    participantName: "Sophia Martinez",
    participantAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=128",
    participantRole: "Lead Recruiter at Stripe",
    lastMessageText: "Looking forward to our chat tomorrow. Let me know if you need to reschedule.",
    lastMessageTime: "2 hours ago"
  },
  {
    id: "chat-2",
    participantId: "rec-2",
    participantName: "Marcus Vance",
    participantAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=128",
    participantRole: "Talent Specialist at Vercel",
    lastMessageText: "I've sent over the coding assessment guidelines. Good luck!",
    lastMessageTime: "2 days ago"
  }
];

const INITIAL_MESSAGES: Message[] = [
  {
    id: "m-1",
    chatId: "chat-1",
    senderId: "rec-1",
    senderName: "Sophia Martinez",
    senderAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=128",
    text: "Hi Alex, we reviewed your resume studio scores. We're very impressed with your work in performance optimization at Linear.",
    timestamp: "10:15 AM",
    read: true
  },
  {
    id: "m-2",
    chatId: "chat-1",
    senderId: "cand-default",
    senderName: "Alex Rivera",
    senderAvatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=256",
    text: "Hi Sophia, thanks! I've been focusing extensively on Next.js hydration optimizations lately. I'd love to learn more about the Payment Methods team.",
    timestamp: "10:30 AM",
    read: true
  },
  {
    id: "m-3",
    chatId: "chat-1",
    senderId: "rec-1",
    senderName: "Sophia Martinez",
    senderAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=128",
    text: "Looking forward to our chat tomorrow. Let me know if you need to reschedule.",
    timestamp: "11:00 AM",
    read: false
  },
  {
    id: "m-4",
    chatId: "chat-2",
    senderId: "rec-2",
    senderName: "Marcus Vance",
    senderAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=128",
    text: "Hi Alex, welcome to the Next.js Intern screening. Here is the link to the mock center coding setup.",
    timestamp: "Monday, 2:15 PM",
    read: true
  },
  {
    id: "m-5",
    chatId: "chat-2",
    senderId: "rec-2",
    senderName: "Marcus Vance",
    senderAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=128",
    text: "I've sent over the coding assessment guidelines. Good luck!",
    timestamp: "Monday, 2:18 PM",
    read: true
  }
];

const INITIAL_LEARNING_PATHS: LearningPath[] = [
  {
    id: "lp-1",
    title: "Advanced Next.js 15 Rendering Paradigms",
    category: "Frontend Development",
    progress: 75,
    skillsAcquired: ["Server Actions", "PPR (Partial Prerendering)", "Edge Middleware caching"],
    steps: [
      { id: "lp-1-1", title: "Introduction to React 19 Server Components", completed: true, type: "video" },
      { id: "lp-1-2", title: "Understanding Partial Prerendering Hooks", completed: true, type: "code" },
      { id: "lp-1-3", title: "Configuring Secure Client-to-Server Mutations", completed: true, type: "quiz" },
      { id: "lp-1-4", title: "Practical Exercise: Building a Server Action Infinite Scroller", completed: false, type: "code" }
    ]
  },
  {
    id: "lp-2",
    title: "Rust for WebAssembly and Edge Tools",
    category: "Systems & Web Tooling",
    progress: 25,
    skillsAcquired: ["WASM Memory architecture", "Rust styling parsers"],
    steps: [
      { id: "lp-2-1", title: "Rust Foundations: Ownership and Lifetimes", completed: true, type: "video" },
      { id: "lp-2-2", title: "Compiling Rust to WebAssembly Primitives", completed: false, type: "code" },
      { id: "lp-2-3", title: "Writing a Custom Markdown Parser in Rust", completed: false, type: "code" }
    ]
  }
];

// --- PROVIDER COMPONENT ---

const MockDataContext = createContext<MockDataContextType | undefined>(undefined);

export const MockDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [candidateProfile, setCandidateProfile] = useState<CandidateProfile>(INITIAL_PROFILE);
  const [applications, setApplications] = useState<Application[]>(MOCK_PIPELINE_APPLICATIONS);
  const [interviews, setInterviews] = useState<Interview[]>(INITIAL_INTERVIEWS);
  const [chats, setChats] = useState<Chat[]>(INITIAL_CHATS);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  const [learningPaths, setLearningPaths] = useState<LearningPath[]>(INITIAL_LEARNING_PATHS);
  const [resumeVersions, setResumeVersions] = useState<ResumeVersion[]>(INITIAL_RESUME_VERSIONS);

  // Synchronize initial login if saved in localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("workspot_user");
    const savedProfile = localStorage.getItem("workspot_profile");
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    } else {
      // Setup candidate by default for ease of testing
      const defaultUser: User = {
        id: "cand-default",
        name: "Alex Rivera",
        email: "alex@rivera.dev",
        role: "Candidate"
      };
      setCurrentUser(defaultUser);
      localStorage.setItem("workspot_user", JSON.stringify(defaultUser));
    }
    if (savedProfile) {
      setCandidateProfile(JSON.parse(savedProfile));
    }
  }, []);

  const login = (email: string, role: UserRole): boolean => {
    const isSupabaseConfigured = process.env.NEXT_PUBLIC_SUPABASE_URL && 
      process.env.NEXT_PUBLIC_SUPABASE_URL !== 'https://your-supabase-project.supabase.co';

    if (isSupabaseConfigured) {
      supabase.auth.signInWithPassword({
        email: email,
        password: 'Password123'
      }).then(({ data, error }) => {
        if (error) {
          console.warn("Supabase auth failed, falling back to mock details:", error.message);
        } else if (data?.user) {
          console.log("Logged in via Supabase Auth session:", data.user.email);
        }
      });
    }

    let name = "Alex Rivera";
    let avatarUrl = "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=256";
    if (role === "Recruiter") {
      name = "Sophia Martinez";
      avatarUrl = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=128";
    } else if (role === "CompanyAdmin") {
      name = "David Vercel";
      avatarUrl = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=128";
    }

    const newUser: User = {
      id: role === "Candidate" ? "cand-default" : `user-${role.toLowerCase()}`,
      name,
      email,
      role,
      avatarUrl,
      companyId: role === "Recruiter" ? "stripe" : role === "CompanyAdmin" ? "vercel" : undefined
    };
    setCurrentUser(newUser);
    localStorage.setItem("workspot_user", JSON.stringify(newUser));
    addNotification("success", "Logged In Successfully", `Welcome back, ${name}! Logged in as ${role}.`);
    return true;
  };

  const logout = () => {
    const isSupabaseConfigured = process.env.NEXT_PUBLIC_SUPABASE_URL && 
      process.env.NEXT_PUBLIC_SUPABASE_URL !== 'https://your-supabase-project.supabase.co';

    if (isSupabaseConfigured) {
      supabase.auth.signOut().then(() => {
        console.log("Logged out of Supabase Auth session");
      });
    }
    setCurrentUser(null);
    localStorage.removeItem("workspot_user");
  };

  const register = (name: string, email: string, role: UserRole, details?: any) => {
    const newUser: User = {
      id: role === "Candidate" ? "cand-default" : `user-${Date.now()}`,
      name,
      email,
      role,
      avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=128",
      companyId: details?.company || undefined
    };
    setCurrentUser(newUser);
    localStorage.setItem("workspot_user", JSON.stringify(newUser));

    if (role === "Candidate" && details) {
      const updatedProfile: CandidateProfile = {
        ...candidateProfile,
        name,
        title: details.title || candidateProfile.title,
        location: details.location || candidateProfile.location,
        availability: details.availability || candidateProfile.availability,
        skills: details.skills ? details.skills.map((s: string, idx: number) => ({ id: `s-on-${idx}`, name: s, level: 80 })) : candidateProfile.skills
      };
      setCandidateProfile(updatedProfile);
      localStorage.setItem("workspot_profile", JSON.stringify(updatedProfile));
    }
    
    addNotification("success", "Onboarding Complete!", `Welcome to WorkSpot, ${name}. Your profile is ready.`);
  };

  const applyForOpportunity = (id: string, isJob: boolean) => {
    const existing = applications.find(a => (isJob ? a.jobId === id : a.internshipId === id) && a.candidateId === "cand-default");
    if (existing) {
      addNotification("warning", "Already Applied", "You have already submitted an application for this position.");
      return;
    }

    const title = isJob 
      ? MOCK_JOBS.find(j => j.id === id)?.title || "Position"
      : MOCK_INTERNSHIPS.find(i => i.id === id)?.title || "Internship";

    const compName = isJob
      ? MOCK_JOBS.find(j => j.id === id)?.companyName || "WorkSpot Partner"
      : MOCK_INTERNSHIPS.find(i => i.id === id)?.companyName || "WorkSpot Partner";

    const newApp: Application = {
      id: `app-${Date.now()}`,
      jobId: isJob ? id : undefined,
      internshipId: !isJob ? id : undefined,
      candidateId: "cand-default",
      candidateName: candidateProfile.name,
      candidateTitle: candidateProfile.title,
      candidateAvatar: candidateProfile.avatarUrl,
      candidateEmail: "alex@rivera.dev",
      appliedDate: new Date().toISOString().split("T")[0],
      stage: "Applied",
      atsScore: Math.floor(Math.random() * 20) + 75,
      matchScore: isJob 
        ? MOCK_JOBS.find(j => j.id === id)?.aiScore || 85
        : MOCK_INTERNSHIPS.find(i => i.id === id)?.aiScore || 85
    };

    setApplications(prev => [newApp, ...prev]);
    addNotification("success", "Application Sent!", `Your application for ${title} at ${compName} has been submitted.`);
  };

  const moveApplicationStage = (applicationId: string, newStage: Application["stage"]) => {
    setApplications(prev => prev.map(app => {
      if (app.id === applicationId) {
        return { ...app, stage: newStage };
      }
      return app;
    }));
    
    // Find application name
    const app = applications.find(a => a.id === applicationId);
    if (app) {
      const jobTitle = app.jobId 
        ? MOCK_JOBS.find(j => j.id === app.jobId)?.title
        : MOCK_INTERNSHIPS.find(i => i.id === app.internshipId)?.title;
      
      addNotification(
        "info", 
        "Candidate Pipeline Updated", 
        `${app.candidateName} has been moved to '${newStage}' for ${jobTitle || "the position"}.`
      );
    }
  };

  const sendChatMessage = (chatId: string, text: string, attachments?: any) => {
    if (!currentUser) return;
    const newMessage: Message = {
      id: `m-${Date.now()}`,
      chatId,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderAvatar: currentUser.avatarUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=128",
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      read: true,
      attachments
    };

    setMessages(prev => [...prev, newMessage]);

    // Update Chats list last message
    setChats(prev => prev.map(c => {
      if (c.id === chatId) {
        return {
          ...c,
          lastMessageText: text,
          lastMessageTime: "Just now"
        };
      }
      return c;
    }));
  };

  const scheduleInterview = (interview: Omit<Interview, "id" | "status">) => {
    const newInterview: Interview = {
      ...interview,
      id: `int-${Date.now()}`,
      status: "Upcoming"
    };
    setInterviews(prev => [newInterview, ...prev]);
    addNotification("success", "Interview Scheduled", `${interview.type} scheduled with ${interview.interviewer} for ${interview.date} at ${interview.time}.`);
  };

  const updateInterviewStatus = (id: string, status: Interview["status"], feedback?: string) => {
    setInterviews(prev => prev.map(i => {
      if (i.id === id) {
        return { ...i, status, feedback };
      }
      return i;
    }));
    addNotification("info", "Interview Status Updated", `Interview has been marked as ${status}.`);
  };

  const uploadResume = (name: string, textContent?: string) => {
    const newVersion: ResumeVersion = {
      id: `res-${Date.now()}`,
      name,
      uploadedAt: new Date().toISOString().replace("T", " ").slice(0, 16),
      atsScore: Math.floor(Math.random() * 20) + 78,
      formattingScore: Math.floor(Math.random() * 15) + 82,
      suggestions: [
        "Include more action verbs like 'Architected', 'Spearheaded', and 'Optimized'.",
        "Your TypeScript project section looks good, but add metrics to the impact statements.",
        "Add key infrastructure terms if you're targeting cloud integrations."
      ],
      keywords: [
        { word: "React", present: true, count: 6 },
        { word: "TypeScript", present: true, count: 5 },
        { word: "Next.js", present: true, count: 4 },
        { word: "Tailwind CSS", present: true, count: 3 },
        { word: "AWS", present: false, count: 0 },
        { word: "Kubernetes", present: false, count: 0 }
      ]
    };
    setResumeVersions(prev => [newVersion, ...prev]);
    addNotification("success", "Resume Uploaded & Analyzed", `${name} was successfully scanned. ATS Score: ${newVersion.atsScore}%.`);
  };

  const deleteResume = (id: string) => {
    setResumeVersions(prev => prev.filter(r => r.id !== id));
    addNotification("info", "Resume Removed", "Resume version deleted from Resume Studio.");
  };

  const markNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const addNotification = (type: Notification["type"], title: string, description: string) => {
    const newNotif: Notification = {
      id: `notif-${Date.now()}`,
      type,
      title,
      description,
      time: "Just now",
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const completeLearningStep = (pathId: string, stepId: string) => {
    setLearningPaths(prev => prev.map(path => {
      if (path.id === pathId) {
        const updatedSteps = path.steps.map(step => {
          if (step.id === stepId) return { ...step, completed: true };
          return step;
        });
        const completedCount = updatedSteps.filter(s => s.completed).length;
        const progress = Math.round((completedCount / updatedSteps.length) * 100);
        return {
          ...path,
          steps: updatedSteps,
          progress
        };
      }
      return path;
    }));
    
    addNotification("success", "Course Progress Updated", "Awesome job! You completed a coding task in your path.");
  };

  return (
    <MockDataContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        candidateProfile,
        setCandidateProfile,
        companies: MOCK_COMPANIES,
        jobs: MOCK_JOBS,
        internships: MOCK_INTERNSHIPS,
        applications,
        setApplications,
        interviews,
        setInterviews,
        chats,
        messages,
        notifications,
        learningPaths,
        resumeVersions,
        login,
        logout,
        register,
        applyForOpportunity,
        moveApplicationStage,
        sendChatMessage,
        scheduleInterview,
        updateInterviewStatus,
        uploadResume,
        deleteResume,
        markNotificationsAsRead,
        addNotification,
        completeLearningStep
      }}
    >
      {children}
    </MockDataContext.Provider>
  );
};

export const useMockData = () => {
  const context = useContext(MockDataContext);
  if (!context) {
    throw new Error("useMockData must be used within a MockDataProvider");
  }
  return context;
};
