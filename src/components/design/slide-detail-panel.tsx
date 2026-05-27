"use client";

import {
  BarChart3,
  CalendarRange,
  CheckCircle2,
  Columns2,
  FileText,
  GitBranch,
  LayoutTemplate,
  List,
  ListOrdered,
  Quote,
  Trophy,
  UserCircle,
  type LucideIcon,
} from "lucide-react";
import { LayoutPreview } from "@/components/design/layout-preview";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  IMAGE_STRATEGY_LABELS,
  SLIDE_TYPE_DEFINITIONS,
  getLayoutsForType,
  type ImageStrategy,
  type SlideFunctionType,
  type SlidePage,
} from "@/types/slide";

const ICON_MAP: Record<string, LucideIcon> = {
  LayoutTemplate,
  List,
  FileText,
  ListOrdered,
  Columns2,
  CalendarRange,
  GitBranch,
  CheckCircle2,
  BarChart3,
  Trophy,
  UserCircle,
  Quote,
};

interface SlideDetailPanelProps {
  slide: SlidePage | null;
  pageNumber?: number;
  onUpdate: (patch: Partial<SlidePage>) => void;
}

export function SlideDetailPanel({ slide, pageNumber, onUpdate }: SlideDetailPanelProps) {
  if (!slide) {
    return (
      <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
        选择一个页面进行详细设置
      </div>
    );
  }

  const layouts = getLayoutsForType(slide.functionType);

  const handleTypeChange = (type: SlideFunctionType) => {
    const newLayouts = getLayoutsForType(type);
    onUpdate({
      functionType: type,
      layoutTemplateId: newLayouts[0]?.id ?? slide.layoutTemplateId,
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-sm font-semibold">页面设置</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          {pageNumber ? `第 ${pageNumber} 页 · ` : ""}配置功能类型与版式
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="slide-title">页面标题</Label>
        <Input
          id="slide-title"
          value={slide.title}
          onChange={(e) => onUpdate({ title: e.target.value })}
        />
      </div>

      <div className="space-y-3">
        <Label>页面功能类型</Label>
        <div className="grid grid-cols-2 gap-2 xl:grid-cols-3">
          {SLIDE_TYPE_DEFINITIONS.map(({ type, label, description, icon }) => {
            const Icon = ICON_MAP[icon];
            const isActive = slide.functionType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => handleTypeChange(type)}
                className={cn(
                  "flex flex-col items-start rounded-lg border p-3 text-left transition-all duration-200",
                  isActive
                    ? "scale-[1.02] border-primary bg-accent shadow-card ring-2 ring-primary/20"
                    : "border-border bg-background shadow-card hover:scale-105 hover:border-primary/40 hover:shadow-card-hover"
                )}
              >
                {Icon ? (
                  <Icon className={cn("mb-2 h-4 w-4", isActive ? "text-primary" : "text-muted-foreground")} />
                ) : null}
                <span className="text-xs font-medium">{label}</span>
                <span className="mt-0.5 text-[10px] leading-snug text-muted-foreground">
                  {description}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-3">
        <Label>版式候选</Label>
        <div className="grid grid-cols-3 gap-3">
          {layouts.map((layout) => {
            const isActive = slide.layoutTemplateId === layout.id;
            return (
              <button
                key={layout.id}
                type="button"
                onClick={() => onUpdate({ layoutTemplateId: layout.id })}
                className={cn(
                  "rounded-lg border p-2 text-left transition-all duration-200",
                  isActive
                    ? "border-primary bg-accent shadow-card ring-2 ring-primary/20"
                    : "border-border shadow-card hover:border-primary/30 hover:shadow-card-hover"
                )}
              >
                <LayoutPreview preview={layout.preview} />
                <span className="mt-2 block text-xs font-medium">{layout.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        <Label>图片策略</Label>
        <div className="space-y-2 rounded-lg border bg-muted/20 p-3">
          {(Object.keys(IMAGE_STRATEGY_LABELS) as ImageStrategy[]).map((strategy) => (
            <label
              key={strategy}
              className="flex cursor-pointer items-center gap-2 text-sm"
            >
              <input
                type="radio"
                name={`image-${slide.id}`}
                checked={slide.imageStrategy === strategy}
                onChange={() => onUpdate({ imageStrategy: strategy })}
                className="accent-primary"
              />
              {IMAGE_STRATEGY_LABELS[strategy]}
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="slide-note">备注</Label>
        <Textarea
          id="slide-note"
          placeholder="给 AI 的额外指令，如「这页突出数据对比」"
          value={slide.note ?? ""}
          onChange={(e) => onUpdate({ note: e.target.value })}
          className="min-h-[80px]"
        />
      </div>
    </div>
  );
}
