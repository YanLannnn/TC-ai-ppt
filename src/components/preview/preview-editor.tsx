"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Download, Monitor, Pencil, Share2 } from "lucide-react";
import { WorkflowShell } from "@/components/layout/workflow-shell";
import { AiAssistant } from "@/components/assistant/ai-assistant";
import { SlideMockThumbnail } from "@/components/preview/slide-mock-thumbnail";
import { SlideThumbnailCard } from "@/components/preview/slide-thumbnail-card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getProjectTitle, usePptStore } from "@/store/ppt-store";
import type { SlidePage } from "@/types/slide";

const GENERATION_INTERVAL_MS = 1000;

export function PreviewEditor() {
  const router = useRouter();
  const requirementText = usePptStore((s) => s.requirementText);
  const slides = usePptStore((s) => s.slides);
  const total = slides.length;

  const [completedCount, setCompletedCount] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [previewSlide, setPreviewSlide] = useState<SlidePage | null>(null);

  const projectTitle = getProjectTitle(requirementText);

  useEffect(() => {
    setCompletedCount(0);
    setIsComplete(false);
  }, [slides]);

  useEffect(() => {
    if (total === 0 || isComplete) return;

    if (completedCount >= total) {
      setIsComplete(true);
      return;
    }

    const timer = setTimeout(() => {
      setCompletedCount((c) => c + 1);
    }, GENERATION_INTERVAL_MS);

    return () => clearTimeout(timer);
  }, [completedCount, isComplete, total]);

  const progress = isComplete ? 100 : total > 0 ? (completedCount / total) * 100 : 0;

  if (slides.length === 0) {
    return (
      <WorkflowShell>
        <div className="flex min-h-[calc(100vh-73px)] flex-col items-center justify-center gap-4">
          <p className="text-muted-foreground">请先完成分页设计</p>
          <Button onClick={() => router.push("/design")}>返回分页设计</Button>
        </div>
        <AiAssistant context="preview" />
      </WorkflowShell>
    );
  }

  return (
    <WorkflowShell>
      <div className="flex h-[calc(100vh-73px)] flex-col">
        <div className="border-b px-8 py-5">
          <h1 className="text-xl font-semibold tracking-tight">生成预览</h1>
          <p className="mt-1 text-sm text-muted-foreground">{projectTitle}</p>
          {isComplete ? (
            <div className="mt-2 flex items-center gap-2 text-sm text-emerald-600">
              <CheckCircle2 className="h-4 w-4" />
              生成完成！
            </div>
          ) : (
            <div className="mt-3 space-y-2">
              <p className="text-sm text-muted-foreground">
                正在生成... {completedCount}/{total} 页
              </p>
            <div className="h-2 w-full max-w-md overflow-hidden rounded-full bg-muted">
              <div
                className="gradient-progress h-full rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            </div>
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-8 py-6">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {slides.map((slide, index) => (
              <SlideThumbnailCard
                key={slide.id}
                slide={slide}
                index={index}
                isCompleted={index < completedCount}
                onClick={() => isComplete && setPreviewSlide(slide)}
              />
            ))}
          </div>
        </div>

        {isComplete ? (
          <div className="flex flex-wrap items-center justify-center gap-3 border-t bg-background px-8 py-4">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              下载 .pptx
            </Button>
            <Button variant="outline">
              <Monitor className="mr-2 h-4 w-4" />
              在线演示
            </Button>
            <Button variant="outline" onClick={() => router.push("/design")}>
              <Pencil className="mr-2 h-4 w-4" />
              继续编辑
            </Button>
            <Button>
              <Share2 className="mr-2 h-4 w-4" />
              分享协作
            </Button>
          </div>
        ) : null}

        <Dialog
          open={!!previewSlide}
          onOpenChange={(open) => !open && setPreviewSlide(null)}
        >
          <DialogContent className="max-w-5xl">
            <DialogHeader>
              <DialogTitle>{previewSlide?.title}</DialogTitle>
            </DialogHeader>
            {previewSlide ? (
              <div className="aspect-[16/10] overflow-hidden rounded-lg border shadow-sm">
                <SlideMockThumbnail
                  title={previewSlide.title}
                  functionType={previewSlide.functionType}
                  size="lg"
                  className="h-full w-full"
                />
              </div>
            ) : null}
          </DialogContent>
        </Dialog>

        <AiAssistant context="preview" />
      </div>
    </WorkflowShell>
  );
}
