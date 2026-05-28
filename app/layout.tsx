import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ThemeProvider } from "@/components/theme-context";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kanap Pratik Popat ",
  description:
    "Portfolio of Kanap Pratik Popat, a Java Backend and Full Stack Developer focused on scalable APIs and modern web applications.",
  keywords: [
    "Kanap Pratik Popat",
    "Java Backend Developer",
    "Full Stack Developer",
    "Spring Boot",
    "Portfolio"
  ],
  openGraph: {
    title: "Kanap Pratik Popat | Portfolio",
    description:
      " Full Stack Developer | ASP .NET Backend | Java Backend ",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
