"use client";

import { useState } from "react";
import { Check, Copy, Link2, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MOCK_SHARE_LINK } from "@/mocks/collaboration";
import {
  SHARE_PERMISSION_LABELS,
  type SharePermission,
} from "@/types/collaboration";

interface InviteCollaboratorDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function InviteCollaboratorDialog({
  open,
  onOpenChange,
}: InviteCollaboratorDialogProps) {
  const [permission, setPermission] = useState<SharePermission>("edit");
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(MOCK_SHARE_LINK);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <UserPlus className="h-5 w-5" />
            邀请协作
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-5">
          <div className="space-y-2">
            <Label>分享链接</Label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Link2 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  readOnly
                  value={MOCK_SHARE_LINK}
                  className="pl-9 text-xs"
                />
              </div>
              <Button variant="outline" size="icon" onClick={handleCopy}>
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
            {copied ? (
              <p className="text-xs text-emerald-600">链接已复制到剪贴板</p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label>权限设置</Label>
            <div className="space-y-2 rounded-lg border p-3">
              {(Object.keys(SHARE_PERMISSION_LABELS) as SharePermission[]).map(
                (key) => (
                  <label
                    key={key}
                    className="flex cursor-pointer items-center gap-3 rounded-md px-2 py-1.5 hover:bg-muted/50"
                  >
                    <input
                      type="radio"
                      name="share-permission"
                      checked={permission === key}
                      onChange={() => setPermission(key)}
                      className="accent-foreground"
                    />
                    <div>
                      <p className="text-sm font-medium">
                        {SHARE_PERMISSION_LABELS[key]}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {key === "edit" && "可编辑大纲、分页和设置"}
                        {key === "comment" && "可查看并添加评论，不可编辑"}
                        {key === "view" && "仅可查看，不可编辑或评论"}
                      </p>
                    </div>
                  </label>
                )
              )}
            </div>
          </div>

          <Button className="w-full" onClick={() => onOpenChange(false)}>
            完成
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
