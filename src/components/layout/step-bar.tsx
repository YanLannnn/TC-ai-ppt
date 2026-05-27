"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  WORKFLOW_STEPS,
  getStepIndex,
  usePptStore,
  type WorkflowStep,
} from "@/store/ppt-store";

const PATH_TO_STEP: Record<string, WorkflowStep> = {
  "/": "create",
  "/outline": "outline",
  "/design": "design",
  "/preview": "preview",
};

export function StepBar() {
  const pathname = usePathname();
  const router = useRouter();
  const currentStep = usePptStore((s) => s.currentStep);
  const maxReachedStep = usePptStore((s) => s.maxReachedStep);
  const setCurrentStep = usePptStore((s) => s.setCurrentStep);

  useEffect(() => {
    const step = PATH_TO_STEP[pathname];
    if (step) {
      setCurrentStep(step);
    }
  }, [pathname, setCurrentStep]);

  if (!PATH_TO_STEP[pathname]) return null;

  const currentIndex = getStepIndex(currentStep);

  const handleStepClick = (step: WorkflowStep, path: string, index: number) => {
    if (index > maxReachedStep) return;
    setCurrentStep(step);
    router.push(path);
  };

  return (
    <div className="border-b bg-background px-4 py-4 shadow-sm xl:px-8">
      <div className="mx-auto flex max-w-3xl items-center justify-between">
        {WORKFLOW_STEPS.map(({ key, label, path }, index) => {
          const isActive = key === currentStep;
          const isCompleted = index < currentIndex;
          const isClickable = index <= maxReachedStep;
          const isLast = index === WORKFLOW_STEPS.length - 1;

          return (
            <div key={key} className="flex flex-1 items-center">
              <button
                type="button"
                disabled={!isClickable}
                onClick={() => handleStepClick(key, path, index)}
                className={cn(
                  "flex items-center gap-2 transition-colors duration-200",
                  isClickable ? "cursor-pointer" : "cursor-default",
                  isActive && "text-primary",
                  !isActive && isCompleted && "text-foreground/70 hover:text-primary",
                  !isActive && !isCompleted && "text-muted-foreground"
                )}
              >
                <span
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-medium transition-all duration-200",
                    isActive && "bg-primary text-primary-foreground shadow-sm",
                    !isActive && isCompleted && "bg-primary/10 text-primary",
                    !isActive && !isCompleted && "bg-muted text-muted-foreground"
                  )}
                >
                  {isCompleted && !isActive ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    index + 1
                  )}
                </span>
                <span className={cn("hidden text-sm font-medium sm:inline", isActive && "font-semibold")}>
                  {label}
                </span>
              </button>
              {!isLast ? (
                <div
                  className={cn(
                    "mx-2 h-px flex-1 xl:mx-3",
                    index < currentIndex ? "bg-primary/40" : "bg-border"
                  )}
                />
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
