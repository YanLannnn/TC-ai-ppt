"use client";

import { Loader2 } from "lucide-react";
import { SlideMockThumbnail } from "@/components/preview/slide-mock-thumbnail";
import { cn } from "@/lib/utils";
import { SLIDE_TYPE_LABELS, type SlidePage } from "@/types/slide";

interface SlideThumbnailCardProps {
  slide: SlidePage;
  index: number;
  isCompleted: boolean;
  onClick?: () => void;
}

export function SlideThumbnailCard({
  slide,
  index,
  isCompleted,
  onClick,
}: SlideThumbnailCardProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-muted-foreground">
          第 {index + 1} 页
        </span>
        {isCompleted ? (
          <span className="text-[10px] text-primary">
            {SLIDE_TYPE_LABELS[slide.functionType]}
          </span>
        ) : null}
      </div>

      <button
        type="button"
        disabled={!isCompleted}
        onClick={onClick}
        className={cn(
          "relative aspect-[16/10] w-full overflow-hidden rounded-lg border transition-all duration-200",
          isCompleted
            ? "animate-thumbnail-pop cursor-pointer border-border shadow-card hover:border-primary/40 hover:shadow-card-hover"
            : "cursor-default border-dashed border-muted-foreground/20"
        )}
      >
        {isCompleted ? (
          <SlideMockThumbnail
            title={slide.title}
            functionType={slide.functionType}
            className="h-full w-full"
          />
        ) : (
          <div className="flex h-full flex-col p-3">
            <div className="mb-3 h-2 w-2/3 animate-skeleton rounded" />
            <div className="flex flex-1 flex-col gap-2">
              <div className="h-full animate-skeleton rounded" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Loader2 className="h-5 w-5 animate-spin text-primary/50" />
            </div>
          </div>
        )}
      </button>

      {isCompleted ? (
        <p className="truncate text-xs text-foreground">{slide.title}</p>
      ) : (
        <p className="text-xs text-muted-foreground">等待生成...</p>
      )}
    </div>
  );
}
