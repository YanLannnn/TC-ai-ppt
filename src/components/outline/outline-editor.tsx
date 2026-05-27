"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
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
import { Plus, UserPlus } from "lucide-react";
import { AddCommentDialog } from "@/components/collaboration/add-comment-dialog";
import { CollaboratorAvatars } from "@/components/collaboration/collaborator-avatars";
import { InviteCollaboratorDialog } from "@/components/collaboration/invite-dialog";
import { AiAssistant } from "@/components/assistant/ai-assistant";
import { WorkflowShell } from "@/components/layout/workflow-shell";
import { OutlineDetailPanel } from "@/components/outline/outline-detail-panel";
import { OutlineNodeItem } from "@/components/outline/outline-node-item";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  countTotalPages,
  findNodeById,
  getDisplayPageCount,
} from "@/lib/outline-utils";
import { generateId } from "@/lib/utils";
import {
  getCommentCountByNode,
  mockCollaborators,
  mockNodeComments,
} from "@/mocks/collaboration";
import { getProjectTitle, usePptStore } from "@/store/ppt-store";
import type { NodeComment } from "@/types/collaboration";
import type { OutlineNode, PageType } from "@/types/outline";

export function OutlineEditor() {
  const router = useRouter();

  const requirementText = usePptStore((s) => s.requirementText);
  const outline = usePptStore((s) => s.outline);
  const updateOutlineNode = usePptStore((s) => s.updateOutlineNode);
  const adjustOutlinePageCount = usePptStore((s) => s.adjustOutlinePageCount);
  const removeOutlineNode = usePptStore((s) => s.removeOutlineNode);
  const addOutlineChild = usePptStore((s) => s.addOutlineChild);
  const addOutlineSection = usePptStore((s) => s.addOutlineSection);
  const reorderOutlineTopLevel = usePptStore((s) => s.reorderOutlineTopLevel);
  const reorderOutlineChildren = usePptStore((s) => s.reorderOutlineChildren);
  const syncSlidesFromOutline = usePptStore((s) => s.syncSlidesFromOutline);
  const advanceToStep = usePptStore((s) => s.advanceToStep);

  const [selectedId, setSelectedId] = useState<string | null>(
    outline[0]?.id ?? null
  );
  const [activeId, setActiveId] = useState<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);
  const [collapsedIds, setCollapsedIds] = useState<Set<string>>(new Set());
  const [inviteOpen, setInviteOpen] = useState(false);
  const [comments, setComments] = useState<NodeComment[]>(mockNodeComments);
  const [commentNodeId, setCommentNodeId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    })
  );

  const projectTitle = getProjectTitle(requirementText);
  const totalPages = useMemo(() => countTotalPages(outline), [outline]);
  const selectedNode = useMemo(
    () => (selectedId ? findNodeById(outline, selectedId) : null),
    [outline, selectedId]
  );
  const activeNode = useMemo(
    () => (activeId ? findNodeById(outline, activeId) : null),
    [outline, activeId]
  );
  const commentNode = useMemo(
    () => (commentNodeId ? findNodeById(outline, commentNodeId) : null),
    [outline, commentNodeId]
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(String(event.active.id));
  };

  const handleDragOver = (event: DragOverEvent) => {
    setOverId(event.over?.id ? String(event.over.id) : null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);
    setOverId(null);
    if (!over || active.id === over.id) return;

    const activeData = active.data.current as { parentId?: string | null };
    const overData = over.data.current as { parentId?: string | null };

    if (activeData?.parentId !== overData?.parentId) return;

    if (!activeData?.parentId) {
      reorderOutlineTopLevel(String(active.id), String(over.id));
    } else {
      reorderOutlineChildren(
        activeData.parentId,
        String(active.id),
        String(over.id)
      );
    }
  };

  const handleDelete = (id: string) => {
    removeOutlineNode(id);
    if (selectedId === id) setSelectedId(null);
  };

  const handleAddChild = (parentId: string) => {
    const newNode: OutlineNode = {
      id: generateId(),
      title: "新子节点",
      pageCount: 1,
      pageType: "content",
    };
    addOutlineChild(parentId, newNode);
    setSelectedId(newNode.id);
  };

  const handleAddSection = () => {
    const newNode: OutlineNode = {
      id: generateId(),
      title: "新章节",
      pageCount: 1,
      pageType: "content",
    };
    addOutlineSection(newNode);
    setSelectedId(newNode.id);
  };

  const handleAddComment = (nodeId: string, content: string) => {
    setComments((prev) => [
      ...prev,
      {
        id: generateId(),
        nodeId,
        author: "我",
        content,
        createdAt: new Date().toLocaleString("zh-CN", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);
  };

  const toggleCollapse = (id: string) => {
    setCollapsedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleConfirmOutline = () => {
    syncSlidesFromOutline();
    advanceToStep("design");
    router.push("/design");
  };

  const renderNodeList = (
    nodeList: OutlineNode[],
    parentId: string | null = null,
    depth = 0
  ) => {
    const ids = nodeList.map((n) => n.id);

    return (
      <SortableContext items={ids} strategy={verticalListSortingStrategy}>
        <div className="space-y-1">
          {nodeList.map((node) => {
            const hasChildren = !!node.children?.length;
            const isCollapsed = collapsedIds.has(node.id);

            return (
            <div key={node.id}>
              <OutlineNodeItem
                node={node}
                depth={depth}
                parentId={parentId}
                isSelected={selectedId === node.id}
                displayPageCount={getDisplayPageCount(node)}
                canAdjustPages={!hasChildren}
                commentCount={getCommentCountByNode(node.id, comments)}
                hasChildren={hasChildren}
                isCollapsed={isCollapsed}
                showDropIndicator={overId === node.id && activeId !== node.id}
                onSelect={() => setSelectedId(node.id)}
                onAdjustPageCount={(delta) => adjustOutlinePageCount(node.id, delta)}
                onDelete={() => handleDelete(node.id)}
                onAddChild={() => handleAddChild(node.id)}
                onExpand={() =>
                  updateOutlineNode(node.id, {
                    note: node.note
                      ? `${node.note}\n[AI 扩写] 补充了更多细节内容。`
                      : "[AI 扩写] 已为此节点生成补充内容。",
                  })
                }
                onAddComment={() => setCommentNodeId(node.id)}
                onToggleCollapse={() => toggleCollapse(node.id)}
              />
              {hasChildren ? (
                <div
                  className={cn(
                    "grid transition-all duration-300 ease-in-out",
                    isCollapsed ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100"
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="mt-1">
                      {renderNodeList(node.children!, node.id, depth + 1)}
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          );
          })}
        </div>
      </SortableContext>
    );
  };

  if (outline.length === 0) {
    return (
      <WorkflowShell>
        <div className="flex min-h-[calc(100vh-73px)] flex-col items-center justify-center gap-4">
          <p className="text-muted-foreground">请先在创建页输入需求并生成大纲</p>
          <Button onClick={() => router.push("/")}>返回创建页</Button>
        </div>
        <AiAssistant context="outline" />
      </WorkflowShell>
    );
  }

  return (
    <WorkflowShell>
      <div className="flex h-[calc(100vh-73px)] flex-col">
        <div className="flex flex-col gap-4 border-b px-4 py-5 xl:flex-row xl:items-start xl:justify-between xl:px-8">
          <div>
            <h1 className="text-xl font-semibold tracking-tight">大纲编辑</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {projectTitle} · AI 已生成大纲，可拖拽排序、调整页数
            </p>
          </div>
          <div className="flex items-center gap-3">
            <CollaboratorAvatars collaborators={mockCollaborators} />
            <Button variant="outline" size="sm" onClick={() => setInviteOpen(true)}>
              <UserPlus className="mr-2 h-4 w-4" />
              邀请协作
            </Button>
          </div>
        </div>

        <div className="flex flex-col xl:flex-row xl:flex-1 xl:overflow-hidden">
          <div className="flex min-h-[400px] flex-col border-b xl:min-h-0 xl:w-[60%] xl:border-b-0 xl:border-r">
            <div className="flex-1 overflow-y-auto px-4 py-4 xl:px-6">
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDragEnd={handleDragEnd}
              >
                {renderNodeList(outline)}
                <DragOverlay>
                  {activeNode ? (
                    <div className="rounded-lg border border-primary/30 bg-background px-4 py-3 shadow-card-hover">
                      <span className="text-sm font-medium">{activeNode.title}</span>
                    </div>
                  ) : null}
                </DragOverlay>
              </DndContext>

              <Button
                variant="outline"
                className="mt-4 w-full border-dashed"
                onClick={handleAddSection}
              >
                <Plus className="mr-2 h-4 w-4" />
                添加章节
              </Button>
            </div>

            <div className="border-t px-6 py-3 text-sm text-muted-foreground">
              总计：<span className="font-medium text-foreground">{totalPages}</span> 页
            </div>
          </div>

          <div className="overflow-y-auto bg-muted/20 p-4 xl:w-[40%] xl:p-6">
            <OutlineDetailPanel
              node={selectedNode}
              onUpdate={(patch) => {
                if (selectedId) updateOutlineNode(selectedId, patch);
              }}
              onUpdatePageType={(pageType: PageType) => {
                if (selectedId) updateOutlineNode(selectedId, { pageType });
              }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between border-t bg-background px-8 py-4">
          <Button variant="outline" onClick={() => router.push("/")}>
            ← 返回修改需求
          </Button>
          <Button onClick={handleConfirmOutline}>
            确认大纲，设置分页 →
          </Button>
        </div>

        <InviteCollaboratorDialog open={inviteOpen} onOpenChange={setInviteOpen} />

        {commentNode ? (
          <AddCommentDialog
            open={!!commentNodeId}
            onOpenChange={(open) => !open && setCommentNodeId(null)}
            nodeId={commentNodeId!}
            nodeTitle={commentNode.title}
            comments={comments}
            onAddComment={(content) => handleAddComment(commentNodeId!, content)}
          />
        ) : null}

        <AiAssistant context="outline" />
      </div>
    </WorkflowShell>
  );
}
