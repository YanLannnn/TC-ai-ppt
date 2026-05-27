"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getCommentsByNode } from "@/mocks/collaboration";
import type { NodeComment } from "@/types/collaboration";

interface AddCommentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  nodeId: string;
  nodeTitle: string;
  comments: NodeComment[];
  onAddComment: (content: string) => void;
}

export function AddCommentDialog({
  open,
  onOpenChange,
  nodeId,
  nodeTitle,
  comments,
  onAddComment,
}: AddCommentDialogProps) {
  const [content, setContent] = useState("");
  const nodeComments = getCommentsByNode(nodeId, comments);

  const handleSubmit = () => {
    if (!content.trim()) return;
    onAddComment(content.trim());
    setContent("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>节点评论</DialogTitle>
          <p className="text-sm text-muted-foreground">{nodeTitle}</p>
        </DialogHeader>

        <div className="space-y-4">
          {nodeComments.length > 0 ? (
            <div className="max-h-48 space-y-3 overflow-y-auto rounded-lg border p-3">
              {nodeComments.map((comment) => (
                <div key={comment.id} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium">{comment.author}</span>
                    <span className="text-[10px] text-muted-foreground">
                      {comment.createdAt}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{comment.content}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">暂无评论，来发表第一条吧</p>
          )}

          <div className="space-y-2">
            <Label htmlFor="comment-content">添加评论</Label>
            <Textarea
              id="comment-content"
              placeholder="输入你的评论或建议..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-[80px]"
            />
          </div>

          <Button className="w-full" disabled={!content.trim()} onClick={handleSubmit}>
            发表评论
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
