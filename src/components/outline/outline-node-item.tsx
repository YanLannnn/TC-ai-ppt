"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  ChevronRight,
  GripVertical,
  MessageCircle,
  MessageSquarePlus,
  Minus,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
} from "lucide-react";
import { AnimatedNumber } from "@/components/outline/animated-number";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PAGE_TYPE_LABELS } from "@/types/outline";
import type { OutlineNode } from "@/types/outline";

interface OutlineNodeItemProps {
  node: OutlineNode;
  depth: number;
  parentId: string | null;
  isSelected: boolean;
  displayPageCount: number;
  canAdjustPages: boolean;
  commentCount: number;
  hasChildren: boolean;
  isCollapsed: boolean;
  showDropIndicator: boolean;
  onSelect: () => void;
  onAdjustPageCount: (delta: number) => void;
  onDelete: () => void;
  onAddChild: () => void;
  onExpand: () => void;
  onAddComment: () => void;
  onToggleCollapse: () => void;
}

export function OutlineNodeItem({
  node,
  depth,
  parentId,
  isSelected,
  displayPageCount,
  canAdjustPages,
  commentCount,
  hasChildren,
  isCollapsed,
  showDropIndicator,
  onSelect,
  onAdjustPageCount,
  onDelete,
  onAddChild,
  onExpand,
  onAddComment,
  onToggleCollapse,
}: OutlineNodeItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: node.id,
    data: { parentId },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    paddingLeft: `${depth * 20 + (hasChildren ? 4 : 12)}px`,
  };

  return (
    <div className="relative">
      {showDropIndicator ? (
        <div className="absolute left-0 right-0 top-0 z-10 h-0.5 rounded-full bg-primary shadow-[0_0_6px_rgba(22,119,255,0.5)]" />
      ) : null}

      <div
        ref={setNodeRef}
        style={style}
        className={cn(
          "group relative flex items-center gap-2 rounded-lg border px-3 py-2.5 transition-all duration-200",
          isSelected
            ? "border-primary/30 bg-accent shadow-sm"
            : "border-transparent hover:border-border hover:bg-muted/50 hover:shadow-card",
          isDragging && "opacity-40 shadow-card-hover"
        )}
        onClick={onSelect}
        onContextMenu={(e) => {
          e.preventDefault();
          onAddComment();
        }}
      >
        {hasChildren ? (
          <button
            type="button"
            className="shrink-0 rounded p-0.5 text-muted-foreground transition-transform duration-200 hover:bg-muted hover:text-foreground"
            style={{ transform: isCollapsed ? "rotate(0deg)" : "rotate(90deg)" }}
            onClick={(e) => {
              e.stopPropagation();
              onToggleCollapse();
            }}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        ) : null}

        <button
          type="button"
          className="cursor-grab touch-none text-muted-foreground hover:text-primary active:cursor-grabbing"
          {...attributes}
          {...listeners}
          onClick={(e) => e.stopPropagation()}
        >
          <GripVertical className="h-4 w-4" />
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="truncate text-sm font-medium">{node.title}</span>
            <Badge variant="secondary" className="shrink-0 text-[10px] font-normal">
              {PAGE_TYPE_LABELS[node.pageType]}
            </Badge>
            {commentCount > 0 ? (
              <button
                type="button"
                className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-accent px-1.5 py-0.5 text-[10px] text-primary hover:bg-primary/10"
                onClick={(e) => {
                  e.stopPropagation();
                  onAddComment();
                }}
              >
                <MessageCircle className="h-3 w-3" />
                {commentCount}
              </button>
            ) : null}
          </div>
        </div>

        <div
          className="flex items-center gap-1 text-sm text-muted-foreground"
          onClick={(e) => e.stopPropagation()}
        >
          {canAdjustPages ? (
            <>
              <button
                type="button"
                className="rounded p-0.5 transition-colors hover:bg-muted hover:text-primary"
                onClick={() => onAdjustPageCount(-1)}
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-6 text-center">
                <AnimatedNumber value={displayPageCount} />
              </span>
              <button
                type="button"
                className="rounded p-0.5 transition-colors hover:bg-muted hover:text-primary"
                onClick={() => onAdjustPageCount(1)}
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </>
          ) : (
            <span className="w-16 text-center tabular-nums">
              <AnimatedNumber value={displayPageCount} /> 页
            </span>
          )}
        </div>

        <div
          className="flex items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100"
          onClick={(e) => e.stopPropagation()}
        >
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            title="添加评论"
            onClick={onAddComment}
          >
            <MessageSquarePlus className="h-3.5 w-3.5" />
          </Button>
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onSelect}>
            <Pencil className="h-3.5 w-3.5" />
          </Button>
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onDelete}>
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onAddChild}>
            <Plus className="h-3.5 w-3.5" />
          </Button>
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onExpand}>
            <Sparkles className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
