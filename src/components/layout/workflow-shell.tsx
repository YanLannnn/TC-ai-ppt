"use client";

import { StepBar } from "@/components/layout/step-bar";

export function WorkflowShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <StepBar />
      <div className="flex-1">{children}</div>
    </div>
  );
}
