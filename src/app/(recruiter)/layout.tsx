"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useMockData } from "@/context/MockDataContext";
import { DashboardShell } from "@/components/DashboardShell";

export default function RecruiterLayout({ children }: { children: React.ReactNode }) {
  const { currentUser } = useMockData();
  const router = useRouter();

  useEffect(() => {
    // If Candidate user attempts to access recruiter views, redirect to candidate dashboard
    if (currentUser && currentUser.role === "Candidate") {
      router.push("/dashboard");
    }
  }, [currentUser, router]);

  return <DashboardShell>{children}</DashboardShell>;
}
