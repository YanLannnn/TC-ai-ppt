"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Plus } from "lucide-react";
import { SlideDetailPanel } from "@/components/design/slide-detail-panel";
import { SlideListItem } from "@/components/design/slide-list-item";
import { WorkflowShell } from "@/components/layout/workflow-shell";
import { Button } from "@/components/ui/button";
import { generateId } from "@/lib/utils";
import { getProjectTitle, usePptStore } from "@/store/ppt-store";
import { getDefaultLayoutId, type SlidePage } from "@/types/slide";

export function DesignEditor() {
  const router = useRouter();

  const requirementText = usePptStore((s) => s.requirementText);
  const outline = usePptStore((s) => s.outline);
  const slides = usePptStore((s) => s.slides);
  const updateSlide = usePptStore((s) => s.updateSlide);
  const reorderSlides = usePptStore((s) => s.reorderSlides);
  const addSlide = usePptStore((s) => s.addSlide);
  const syncSlidesFromOutline = usePptStore((s) => s.syncSlidesFromOutline);
  const advanceToStep = usePptStore((s) => s.advanceToStep);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (slides.length === 0 && outline.length > 0) {
      syncSlidesFromOutline();
    } else if (slides.length > 0 && !selectedId) {
      setSelectedId(slides[0].id);
    }
  }, [slides, outline.length, selectedId, syncSlidesFromOutline]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );

  const projectTitle = getProjectTitle(requirementText);

  const selectedSlide = useMemo(
    () => slides.find((s) => s.id === selectedId) ?? null,
    [slides, selectedId]
  );

  const activeSlide = useMemo(
    () => slides.find((s) => s.id === activeId) ?? null,
    [slides, activeId]
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(String(event.active.id));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);
    if (!over || active.id === over.id) return;
    reorderSlides(String(active.id), String(over.id));
  };

  const handleInsertPage = () => {
    const newSlide: SlidePage = {
      id: generateId(),
      title: "新页面",
      functionType: "bullet-points",
      layoutTemplateId: getDefaultLayoutId("bullet-points"),
      imageStrategy: "inherit",
    };
    addSlide(newSlide);
    setSelectedId(newSlide.id);
  };

  const handleStartGenerate = () => {
    advanceToStep("preview");
    router.push("/preview");
  };

  if (slides.length === 0) {
    return (
      <WorkflowShell>
        <div className="flex min-h-[calc(100vh-73px)] flex-col items-center justify-center gap-4">
          <p className="text-muted-foreground">请先完成大纲编辑</p>
          <Button onClick={() => router.push("/outline")}>返回大纲页</Button>
        </div>
      </WorkflowShell>
    );
  }

  return (
    <WorkflowShell>
      <div className="flex h-[calc(100vh-73px)] flex-col">
        <div className="border-b px-8 py-5">
          <h1 className="text-xl font-semibold tracking-tight">分页设计</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {projectTitle} · 共 {slides.length} 页 · 为每页选择功能类型与版式
          </p>
        </div>

        <div className="flex flex-col xl:flex-row xl:flex-1 xl:overflow-hidden">
          <div className="flex min-h-[320px] flex-col border-b xl:min-h-0 xl:w-[35%] xl:border-b-0 xl:border-r">
            <div className="flex-1 overflow-y-auto px-4 py-4">
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
              >
                <SortableContext
                  items={slides.map((s) => s.id)}
                  strategy={verticalListSortingStrategy}
                >
                  <div className="space-y-2">
                    {slides.map((slide, index) => (
                      <SlideListItem
                        key={slide.id}
                        slide={slide}
                        index={index}
                        isSelected={selectedId === slide.id}
                        onSelect={() => setSelectedId(slide.id)}
                      />
                    ))}
                  </div>
                </SortableContext>
                <DragOverlay>
                  {activeSlide ? (
                    <div className="rounded-lg border bg-background p-3 shadow-lg opacity-90">
                      <span className="text-sm font-medium">{activeSlide.title}</span>
                    </div>
                  ) : null}
                </DragOverlay>
              </DndContext>
            </div>

            <div className="border-t p-4">
              <Button
                variant="outline"
                className="w-full border-dashed"
                onClick={handleInsertPage}
              >
                <Plus className="mr-2 h-4 w-4" />
                插入新页面
              </Button>
            </div>
          </div>

          <div className="overflow-y-auto p-4 xl:w-[65%] xl:p-8">
            <SlideDetailPanel
              slide={selectedSlide}
              pageNumber={
                selectedId
                  ? slides.findIndex((s) => s.id === selectedId) + 1
                  : undefined
              }
              onUpdate={(patch) => {
                if (selectedId) updateSlide(selectedId, patch);
              }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between border-t bg-background px-8 py-4">
          <Button variant="outline" onClick={() => router.push("/outline")}>
            ← 返回大纲
          </Button>
          <Button onClick={handleStartGenerate}>开始生成 PPT →</Button>
        </div>
      </div>
    </WorkflowShell>
  );
}
