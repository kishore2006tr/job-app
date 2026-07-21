"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useMockData } from "@/context/MockDataContext";
import { DashboardShell } from "@/components/DashboardShell";

export default function CandidateLayout({ children }: { children: React.ReactNode }) {
  const { currentUser } = useMockData();
  const router = useRouter();

  useEffect(() => {
    // If user is loaded and is not a Candidate/Admin, redirect to their space
    if (currentUser && currentUser.role === "Recruiter") {
      router.push("/recruiter/dashboard");
    }
  }, [currentUser, router]);

  return <DashboardShell>{children}</DashboardShell>;
}
