import { cn } from "@/lib/utils";
import type { LayoutTemplate } from "@/types/slide";

interface LayoutPreviewProps {
  preview: LayoutTemplate["preview"];
  className?: string;
}

export function LayoutPreview({ preview, className }: LayoutPreviewProps) {
  return (
    <div
      className={cn(
        "aspect-[16/10] overflow-hidden rounded border bg-muted/30 p-2",
        className
      )}
    >
      {preview === "center-title" && (
        <div className="flex h-full flex-col items-center justify-center gap-2">
          <div className="h-2 w-2/3 rounded bg-muted-foreground/25" />
          <div className="h-1.5 w-1/2 rounded bg-muted-foreground/15" />
          <div className="mt-2 h-1 w-1/3 rounded bg-muted-foreground/10" />
        </div>
      )}
      {preview === "split-left" && (
        <div className="flex h-full gap-2">
          <div className="w-2/5 rounded bg-muted-foreground/20" />
          <div className="flex flex-1 flex-col gap-1.5 pt-1">
            <div className="h-1.5 w-full rounded bg-muted-foreground/20" />
            <div className="h-1 w-4/5 rounded bg-muted-foreground/12" />
            <div className="h-1 w-3/5 rounded bg-muted-foreground/12" />
            <div className="h-1 w-4/5 rounded bg-muted-foreground/12" />
          </div>
        </div>
      )}
      {preview === "split-right" && (
        <div className="flex h-full gap-2">
          <div className="flex flex-1 flex-col gap-1.5 pt-1">
            <div className="h-1.5 w-3/4 rounded bg-muted-foreground/20" />
            <div className="h-1 w-full rounded bg-muted-foreground/12" />
            <div className="h-1 w-2/3 rounded bg-muted-foreground/12" />
          </div>
          <div className="w-2/5 rounded bg-muted-foreground/20" />
        </div>
      )}
      {preview === "grid-2x2" && (
        <div className="grid h-full grid-cols-2 grid-rows-2 gap-1.5">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="rounded bg-muted-foreground/15 p-1">
              <div className="mb-1 h-1 w-2/3 rounded bg-muted-foreground/25" />
              <div className="h-0.5 w-full rounded bg-muted-foreground/10" />
            </div>
          ))}
        </div>
      )}
      {preview === "chart-full" && (
        <div className="flex h-full flex-col gap-1.5">
          <div className="h-1.5 w-1/3 rounded bg-muted-foreground/20" />
          <div className="flex flex-1 items-end gap-1 px-1">
            {[40, 65, 50, 80, 55, 70].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-muted-foreground/20"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      )}
      {preview === "timeline-h" && (
        <div className="flex h-full flex-col justify-center gap-2 px-1">
          <div className="h-0.5 w-full bg-muted-foreground/20" />
          <div className="flex justify-between">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <div className="h-2 w-2 rounded-full bg-muted-foreground/30" />
                <div className="h-1 w-6 rounded bg-muted-foreground/12" />
              </div>
            ))}
          </div>
        </div>
      )}
      {preview === "flow-v" && (
        <div className="flex h-full flex-col items-center justify-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <div className="h-4 w-3/4 rounded bg-muted-foreground/18" />
              {i < 2 && <div className="h-2 w-0.5 bg-muted-foreground/15" />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
