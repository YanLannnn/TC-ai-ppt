"use client";

import { Pencil, Share2, Trash2, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { AestheticStyle } from "@/types/aesthetic";

interface StyleCardProps {
  style: AestheticStyle;
  variant?: "personal" | "team";
  onEdit?: (style: AestheticStyle) => void;
  onDelete?: (id: string) => void;
  onShare?: (style: AestheticStyle) => void;
}

export function StyleCard({
  style,
  variant = "personal",
  onEdit,
  onDelete,
  onShare,
}: StyleCardProps) {
  const isTeamView = variant === "team";

  return (
    <Card className="flex flex-col transition-shadow hover:shadow-md">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-base font-semibold">{style.name}</CardTitle>
          {style.isSharedToTeam ? (
            <Badge variant="secondary" className="shrink-0 text-[10px] font-normal">
              <Users className="mr-1 h-3 w-3" />
              团队共享
            </Badge>
          ) : null}
        </div>
        {isTeamView && style.sharedBy ? (
          <p className="text-xs text-muted-foreground">分享者：{style.sharedBy}</p>
        ) : null}
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4">
        <div>
          <p className="mb-2 text-xs text-muted-foreground">配色方案</p>
          <div className="flex items-center gap-1.5">
            {style.colors.map((color, i) => (
              <div
                key={i}
                className="h-5 w-5 rounded-full border border-black/5 shadow-sm"
                style={{ backgroundColor: color }}
                title={color}
              />
            ))}
          </div>
        </div>

        <div>
          <p className="mb-1.5 text-xs text-muted-foreground">字体组合</p>
          <div className="space-y-0.5 text-sm">
            <p>
              <span className="text-muted-foreground">标题：</span>
              {style.titleFont}
            </p>
            <p>
              <span className="text-muted-foreground">正文：</span>
              {style.bodyFont}
            </p>
          </div>
        </div>

        {style.layoutTags?.length ? (
          <div className="flex flex-wrap gap-1.5">
            {style.layoutTags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-[10px] font-normal">
                {tag}
              </Badge>
            ))}
          </div>
        ) : null}

        <div className="mt-auto space-y-1 border-t pt-3 text-xs text-muted-foreground">
          <p>基于 {style.sourceFileCount} 个文件学习</p>
          <p>创建于 {style.createdAt}</p>
        </div>

        {!isTeamView ? (
          <div className="flex items-center gap-1 border-t pt-3">
            <Button
              variant="ghost"
              size="sm"
              className="h-8 px-2 text-xs"
              onClick={() => onEdit?.(style)}
            >
              <Pencil className="mr-1 h-3.5 w-3.5" />
              编辑
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 px-2 text-xs text-destructive hover:text-destructive"
              onClick={() => onDelete?.(style.id)}
            >
              <Trash2 className="mr-1 h-3.5 w-3.5" />
              删除
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className={cn(
                "h-8 px-2 text-xs",
                style.isSharedToTeam && "text-muted-foreground"
              )}
              disabled={style.isSharedToTeam}
              onClick={() => onShare?.(style)}
            >
              <Share2 className="mr-1 h-3.5 w-3.5" />
              {style.isSharedToTeam ? "已分享" : "分享到团队"}
            </Button>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
