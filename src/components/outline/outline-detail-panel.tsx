"use client";

import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  PAGE_TYPE_LABELS,
  PAGE_TYPE_OPTIONS,
  type OutlineNode,
  type PageType,
} from "@/types/outline";

interface OutlineDetailPanelProps {
  node: OutlineNode | null;
  onUpdate: (patch: Partial<OutlineNode>) => void;
  onUpdatePageType: (pageType: PageType) => void;
}

export function OutlineDetailPanel({
  node,
  onUpdate,
  onUpdatePageType,
}: OutlineDetailPanelProps) {
  if (!node) {
    return (
      <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
        选择一个节点查看详情
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-sm font-semibold">节点详情</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          编辑选中章节的标题、页数和 AI 指令
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="node-title">标题</Label>
        <Input
          id="node-title"
          value={node.title}
          onChange={(e) => onUpdate({ title: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="node-pages">页数</Label>
        <Input
          id="node-pages"
          type="number"
          min={1}
          value={node.pageCount}
          onChange={(e) =>
            onUpdate({ pageCount: Math.max(1, parseInt(e.target.value) || 1) })
          }
          disabled={!!node.children?.length}
        />
        {node.children?.length ? (
          <p className="text-xs text-muted-foreground">
            含子节点时页数由子节点自动汇总
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="node-note">备注 / 指令</Label>
        <Textarea
          id="node-note"
          placeholder="给AI的额外指令，如'这页突出数据对比'"
          value={node.note ?? ""}
          onChange={(e) => onUpdate({ note: e.target.value })}
          className="min-h-[100px]"
        />
      </div>

      <div className="space-y-2">
        <Label>页面类型</Label>
        <div className="mb-2 flex items-center gap-2">
          <span className="text-xs text-muted-foreground">AI 推荐</span>
          <Badge variant="secondary">{PAGE_TYPE_LABELS[node.pageType]}</Badge>
        </div>
        <Select value={node.pageType} onValueChange={(v) => onUpdatePageType(v as PageType)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {PAGE_TYPE_OPTIONS.map((type) => (
              <SelectItem key={type} value={type}>
                {PAGE_TYPE_LABELS[type]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
