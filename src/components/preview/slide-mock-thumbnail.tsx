import { cn } from "@/lib/utils";
import type { SlideFunctionType } from "@/types/slide";

interface SlideMockThumbnailProps {
  title: string;
  functionType: SlideFunctionType;
  className?: string;
  size?: "sm" | "lg";
}

export function SlideMockThumbnail({
  title,
  functionType,
  className,
  size = "sm",
}: SlideMockThumbnailProps) {
  const isLarge = size === "lg";

  if (functionType === "cover") {
    return (
      <div
        className={cn(
          "flex h-full flex-col items-center justify-center bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white",
          className
        )}
      >
        <div className={cn("font-bold", isLarge ? "text-3xl" : "text-[11px]")}>
          {title}
        </div>
        <div
          className={cn(
            "mt-1 opacity-80",
            isLarge ? "text-base" : "text-[8px]"
          )}
        >
          Q2 销售复盘报告
        </div>
        <div
          className={cn(
            "mt-2 rounded-full bg-white/20",
            isLarge ? "h-1 w-24" : "h-0.5 w-10"
          )}
        />
      </div>
    );
  }

  if (functionType === "chart" || functionType === "ranking") {
    const bars = [45, 70, 55, 85, 60, 75];
    return (
      <div className={cn("flex h-full flex-col bg-white p-2", className)}>
        <div
          className={cn(
            "truncate font-medium text-slate-700",
            isLarge ? "text-sm mb-3" : "text-[8px] mb-1"
          )}
        >
          {title}
        </div>
        <div className="flex flex-1 items-end gap-1">
          {bars.map((h, i) => (
            <div
              key={i}
              className={cn(
                "flex-1 rounded-t",
                i % 2 === 0 ? "bg-blue-400" : "bg-indigo-500"
              )}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (functionType === "comparison") {
    return (
      <div className={cn("flex h-full flex-col bg-white", className)}>
        <div
          className={cn(
            "font-medium text-slate-700 truncate px-2 pt-2",
            isLarge ? "text-sm" : "text-[8px]"
          )}
        >
          {title}
        </div>
        <div className="flex flex-1 gap-1 p-2 pt-1">
          <div className="flex flex-1 flex-col rounded bg-blue-50 p-1.5">
            <div
              className={cn(
                "mb-1 font-medium text-blue-700",
                isLarge ? "text-xs" : "text-[7px]"
              )}
            >
              方案 A
            </div>
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className={cn(
                  "mb-0.5 rounded bg-blue-200/60",
                  isLarge ? "h-2" : "h-1"
                )}
              />
            ))}
          </div>
          <div className="flex flex-1 flex-col rounded bg-orange-50 p-1.5">
            <div
              className={cn(
                "mb-1 font-medium text-orange-700",
                isLarge ? "text-xs" : "text-[7px]"
              )}
            >
              方案 B
            </div>
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className={cn(
                  "mb-0.5 rounded bg-orange-200/60",
                  isLarge ? "h-2" : "h-1"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (functionType === "summary") {
    const points = ["核心业绩达成超预期", "区域差异需重点关注", "Q3 聚焦三大行动"];
    return (
      <div className={cn("flex h-full flex-col bg-white p-2", className)}>
        <div
          className={cn(
            "font-medium text-slate-700",
            isLarge ? "text-sm mb-3" : "text-[8px] mb-1"
          )}
        >
          {title}
        </div>
        <div className="flex flex-1 flex-col justify-center gap-1.5">
          {points.map((point, i) => (
            <div key={i} className="flex items-start gap-1.5">
              <div
                className={cn(
                  "mt-0.5 shrink-0 rounded-full bg-emerald-500",
                  isLarge ? "h-2 w-2" : "h-1 w-1"
                )}
              />
              <span
                className={cn(
                  "text-slate-600",
                  isLarge ? "text-xs" : "text-[7px] leading-tight"
                )}
              >
                {point}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (functionType === "toc") {
    const items = ["业绩总览", "问题分析", "下季度计划", "总结"];
    return (
      <div className={cn("flex h-full flex-col bg-white p-2", className)}>
        <div
          className={cn(
            "font-medium text-slate-700",
            isLarge ? "text-sm mb-3" : "text-[8px] mb-1"
          )}
        >
          目录
        </div>
        <div className="flex flex-1 flex-col justify-center gap-1">
          {items.map((item, i) => (
            <div key={i} className="flex items-center justify-between">
              <span className={cn("text-slate-600", isLarge ? "text-xs" : "text-[7px]")}>
                {item}
              </span>
              <span className={cn("text-slate-400", isLarge ? "text-xs" : "text-[7px]")}>
                {i + 3}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (functionType === "timeline" || functionType === "flow") {
    return (
      <div className={cn("flex h-full flex-col bg-white p-2", className)}>
        <div
          className={cn(
            "font-medium text-slate-700 truncate",
            isLarge ? "text-sm mb-2" : "text-[8px] mb-1"
          )}
        >
          {title}
        </div>
        <div className="flex flex-1 items-center">
          <div className="flex w-full items-center justify-between px-1">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col items-center gap-0.5">
                <div
                  className={cn(
                    "rounded-full bg-violet-500",
                    isLarge ? "h-3 w-3" : "h-1.5 w-1.5"
                  )}
                />
                <div
                  className={cn(
                    "rounded bg-violet-100",
                    isLarge ? "h-1.5 w-10" : "h-0.5 w-4"
                  )}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (functionType === "quote") {
    return (
      <div
        className={cn(
          "flex h-full flex-col items-center justify-center bg-slate-50 p-3 text-center",
          className
        )}
      >
        <div className={cn("text-slate-400", isLarge ? "text-4xl" : "text-lg")}>
          "
        </div>
        <p
          className={cn(
            "font-medium text-slate-700",
            isLarge ? "text-base" : "text-[8px]"
          )}
        >
          {title}
        </p>
      </div>
    );
  }

  // intro, bullet-points, profile, and fallback
  return (
    <div className={cn("flex h-full gap-2 bg-white p-2", className)}>
      <div
        className={cn(
          "shrink-0 rounded bg-gradient-to-b from-slate-200 to-slate-300",
          isLarge ? "w-1/3" : "w-2/5"
        )}
      />
      <div className="flex flex-1 flex-col justify-center gap-1">
        <div
          className={cn(
            "font-medium text-slate-700 truncate",
            isLarge ? "text-sm" : "text-[8px]"
          )}
        >
          {title}
        </div>
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={cn(
              "rounded bg-slate-100",
              isLarge ? "h-2" : "h-1",
              i === 0 ? "w-full" : "w-4/5"
            )}
          />
        ))}
      </div>
    </div>
  );
}
