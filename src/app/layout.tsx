import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { MockDataProvider } from "@/context/MockDataContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "WorkSpot | AI-Powered Hiring, Internship & Career Platform",
  description: "Connect students, recruiters, and companies through intelligent recruitment, AI career guidance, resume analysis, internship matching, and job recommendations.",
  keywords: ["AI hiring", "jobs", "internships", "ATS score", "resume studio", "career platform", "recruiter", "mock interviews"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-background text-foreground flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          forcedTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <MockDataProvider>
            {children}
          </MockDataProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}


