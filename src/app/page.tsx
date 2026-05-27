"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FileUp, Link2, ListTree, Loader2 } from "lucide-react";
import { WorkflowShell } from "@/components/layout/workflow-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  usePptStore,
  type StyleOption,
} from "@/store/ppt-store";
import type { GlobalImageStrategy } from "@/types/slide";

const quickChips = [
  { label: "上传文档", icon: FileUp },
  { label: "粘贴大纲", icon: ListTree },
  { label: "输入网页链接", icon: Link2 },
];

const imageStrategies: { value: GlobalImageStrategy; label: string }[] = [
  { value: "ai", label: "AI智能配图" },
  { value: "placeholder", label: "占位框模式" },
  { value: "text-only", label: "纯排版无图" },
  { value: "library", label: "使用我的图库" },
];

export default function CreatePage() {
  const router = useRouter();
  const requirementText = usePptStore((s) => s.requirementText);
  const style = usePptStore((s) => s.style);
  const imageStrategy = usePptStore((s) => s.imageStrategy);
  const contentDensity = usePptStore((s) => s.contentDensity);
  const estimatedPages = usePptStore((s) => s.estimatedPages);
  const setRequirementText = usePptStore((s) => s.setRequirementText);
  const setStyle = usePptStore((s) => s.setStyle);
  const setImageStrategy = usePptStore((s) => s.setImageStrategy);
  const setContentDensity = usePptStore((s) => s.setContentDensity);
  const setEstimatedPages = usePptStore((s) => s.setEstimatedPages);
  const generateOutline = usePptStore((s) => s.generateOutline);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    await new Promise((r) => setTimeout(r, 600));
    generateOutline();
    router.push("/outline");
  };

  return (
    <WorkflowShell>
      <div className="mx-auto flex min-h-[calc(100vh-73px)] max-w-3xl flex-col px-8 py-12">
        <div className="mb-10">
          <h1 className="text-2xl font-semibold tracking-tight">创建演示文稿</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            描述你的需求，AI 将为你生成专业大纲
          </p>
        </div>

        <div className="space-y-8">
          <section className="space-y-3">
            <Textarea
              placeholder="描述你想做的PPT，比如：帮我做一个Q2销售复盘..."
              value={requirementText}
              onChange={(e) => setRequirementText(e.target.value)}
              className="min-h-[140px] resize-none border-0 bg-muted/40 text-base shadow-none focus-visible:ring-1"
            />
            <div className="flex flex-wrap gap-2">
              {quickChips.map(({ label, icon: Icon }) => (
                <button
                  key={label}
                  type="button"
                  className="inline-flex items-center gap-1.5 rounded-full border bg-background px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </button>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">风格选择</CardTitle>
              </CardHeader>
              <CardContent>
                <Select value={style} onValueChange={(v) => setStyle(v as StyleOption)}>
                  <SelectTrigger>
                    <SelectValue placeholder="选择风格" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="default">默认风格</SelectItem>
                    <SelectItem value="business-blue">商务蓝</SelectItem>
                    <SelectItem value="tech">科技感</SelectItem>
                    <SelectItem value="custom-a">我的审美库-A公司风格</SelectItem>
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">图片策略</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {imageStrategies.map(({ value, label }) => (
                    <label
                      key={value}
                      className="flex cursor-pointer items-center gap-2 text-sm"
                    >
                      <input
                        type="radio"
                        name="imageStrategy"
                        value={value}
                        checked={imageStrategy === value}
                        onChange={() => setImageStrategy(value)}
                        className="accent-primary"
                      />
                      {label}
                    </label>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">内容密度</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={contentDensity}
                    onChange={(e) => setContentDensity(Number(e.target.value))}
                    className="w-full accent-primary"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>精简</span>
                    <span>详尽</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">预计页数</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3">
                  <Input
                    type="number"
                    value={estimatedPages}
                    min={1}
                    className="w-24"
                    onChange={(e) => setEstimatedPages(parseInt(e.target.value) || 1)}
                  />
                  <Badge variant="secondary">AI建议</Badge>
                </div>
              </CardContent>
            </Card>
          </section>
        </div>

        <div className="mt-12 flex justify-center">
          <Button size="lg" className="px-8" disabled={isGenerating} onClick={handleGenerate}>
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                正在生成大纲...
              </>
            ) : (
              "生成大纲 →"
            )}
          </Button>
        </div>
      </div>
    </WorkflowShell>
  );
}
