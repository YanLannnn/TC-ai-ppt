"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { CreateStyleDialog } from "@/components/aesthetics/create-style-dialog";
import { StyleCard } from "@/components/aesthetics/style-card";
import { Button } from "@/components/ui/button";
import { cn, generateId } from "@/lib/utils";
import { mockAestheticStyles, mockTeamAestheticStyles } from "@/mocks/aesthetics";
import type { AestheticStyle, ParsedStyleResult } from "@/types/aesthetic";

type AestheticsTab = "mine" | "team";

export function AestheticsManager() {
  const [activeTab, setActiveTab] = useState<AestheticsTab>("mine");
  const [styles, setStyles] = useState<AestheticStyle[]>(mockAestheticStyles);
  const [teamStyles] = useState<AestheticStyle[]>(mockTeamAestheticStyles);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleSave = ({
    name,
    parseResult,
    fileCount,
  }: {
    name: string;
    parseResult: ParsedStyleResult;
    fileCount: number;
  }) => {
    const newStyle: AestheticStyle = {
      id: generateId(),
      name,
      colors: parseResult.colors,
      primaryColor: parseResult.primaryColor,
      secondaryColor: parseResult.secondaryColor,
      accentColor: parseResult.accentColor,
      titleFont: parseResult.titleFont,
      bodyFont: parseResult.bodyFont,
      layoutTags: parseResult.layoutTags,
      sourceFileCount: fileCount,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setStyles((prev) => [newStyle, ...prev]);
  };

  const handleDelete = (id: string) => {
    setStyles((prev) => prev.filter((s) => s.id !== id));
  };

  const handleEdit = (style: AestheticStyle) => {
    alert(`编辑风格「${style.name}」（Demo 占位）`);
  };

  const handleShare = (style: AestheticStyle) => {
    setStyles((prev) =>
      prev.map((s) =>
        s.id === style.id ? { ...s, isSharedToTeam: true } : s
      )
    );
  };

  const displayedStyles = activeTab === "mine" ? styles : teamStyles;

  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex items-center justify-between border-b px-8 py-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">审美库</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            管理个人风格与团队共享风格
          </p>
        </div>
        {activeTab === "mine" ? (
          <Button onClick={() => setDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            新建风格
          </Button>
        ) : null}
      </div>

      <div className="border-b px-8">
        <div className="flex gap-1">
          {(
            [
              { key: "mine" as const, label: "我的审美库" },
              { key: "team" as const, label: "团队风格库" },
            ] as const
          ).map(({ key, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveTab(key)}
              className={cn(
                "border-b-2 px-4 py-3 text-sm font-medium transition-colors",
                activeTab === key
                  ? "border-foreground text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              {label}
              {key === "team" ? (
                <span className="ml-1.5 text-xs text-muted-foreground">
                  ({teamStyles.length})
                </span>
              ) : null}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 px-8 py-6">
        {displayedStyles.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <p className="text-muted-foreground">
              {activeTab === "mine" ? "还没有保存的风格" : "团队暂无共享风格"}
            </p>
            {activeTab === "mine" ? (
              <Button className="mt-4" variant="outline" onClick={() => setDialogOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                创建第一个风格
              </Button>
            ) : null}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {displayedStyles.map((style) => (
              <StyleCard
                key={style.id}
                style={style}
                variant={activeTab === "team" ? "team" : "personal"}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onShare={handleShare}
              />
            ))}
          </div>
        )}
      </div>

      <CreateStyleDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSave={handleSave}
      />
    </div>
  );
}
