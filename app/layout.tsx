import type { Metadata } from "next";
import "./globals.css";
import { TaskProvider } from "@/context/TaskContext";

export const metadata: Metadata = {
  title: "StudyNest | Smart Student Planner",
  description: "Plan your study sessions, assignments and deadlines with a little help from AI."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body><TaskProvider>{children}</TaskProvider></body>
    </html>
  );
}
