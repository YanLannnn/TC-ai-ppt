"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { SLIDE_TYPE_LABELS, type SlidePage } from "@/types/slide";

interface SlideListItemProps {
  slide: SlidePage;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
}

export function SlideListItem({
  slide,
  index,
  isSelected,
  onSelect,
}: SlideListItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: slide.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "group flex cursor-pointer items-start gap-2 rounded-lg border p-3 transition-all duration-200",
        isSelected
          ? "border-primary/30 bg-accent shadow-card ring-1 ring-primary/20"
          : "border-transparent bg-muted/30 hover:border-border hover:bg-muted/60 hover:shadow-card",
        isDragging && "opacity-40"
      )}
      onClick={onSelect}
    >
      <button
        type="button"
        className="mt-0.5 cursor-grab touch-none text-muted-foreground hover:text-primary active:cursor-grabbing"
        {...attributes}
        {...listeners}
        onClick={(e) => e.stopPropagation()}
      >
        <GripVertical className="h-4 w-4" />
      </button>

      <div className="min-w-0 flex-1">
        <div className="mb-1.5 flex items-center gap-2">
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-background text-[10px] font-medium text-muted-foreground">
            {index + 1}
          </span>
          <Badge variant="secondary" className="text-[10px] font-normal">
            {SLIDE_TYPE_LABELS[slide.functionType]}
          </Badge>
        </div>
        <p className="truncate text-sm font-medium">{slide.title}</p>
        <div className="mt-2 aspect-[16/10] rounded border bg-background/80">
          <div className="flex h-full items-center justify-center">
            <div className="h-1.5 w-1/2 rounded bg-muted-foreground/15" />
          </div>
        </div>
      </div>
    </div>
  );
}
