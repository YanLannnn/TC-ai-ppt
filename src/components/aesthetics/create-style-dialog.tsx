"use client";

import { useCallback, useRef, useState } from "react";
import {
  FileText,
  Loader2,
  Presentation,
  Upload,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { generateId } from "@/lib/utils";
import { MOCK_PARSE_RESULT } from "@/mocks/aesthetics";
import type { ParsedStyleResult, UploadedStyleFile } from "@/types/aesthetic";

interface CreateStyleDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (data: {
    name: string;
    parseResult: ParsedStyleResult;
    fileCount: number;
  }) => void;
}

type DialogStep = "upload" | "parsing" | "parsed";

function getFileType(name: string): "pptx" | "pdf" {
  return name.toLowerCase().endsWith(".pdf") ? "pdf" : "pptx";
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function CreateStyleDialog({
  open,
  onOpenChange,
  onSave,
}: CreateStyleDialogProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState<DialogStep>("upload");
  const [name, setName] = useState("");
  const [files, setFiles] = useState<UploadedStyleFile[]>([]);
  const [parseResult, setParseResult] = useState<ParsedStyleResult | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const reset = useCallback(() => {
    setStep("upload");
    setName("");
    setFiles([]);
    setParseResult(null);
    setIsDragging(false);
  }, []);

  const handleOpenChange = (next: boolean) => {
    if (!next) reset();
    onOpenChange(next);
  };

  const addFiles = (fileList: FileList | null) => {
    if (!fileList) return;
    const newFiles: UploadedStyleFile[] = Array.from(fileList)
      .filter((f) => /\.(pptx|pdf)$/i.test(f.name))
      .map((f) => ({
        id: generateId(),
        name: f.name,
        type: getFileType(f.name),
        size: formatFileSize(f.size),
      }));
    setFiles((prev) => [...prev, ...newFiles]);
  };

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const handleParse = () => {
    if (!files.length) return;
    setStep("parsing");
    setTimeout(() => {
      setParseResult(MOCK_PARSE_RESULT);
      setStep("parsed");
    }, 1500);
  };

  const handleSave = () => {
    if (!name.trim() || !parseResult) return;
    onSave({ name: name.trim(), parseResult, fileCount: files.length });
    handleOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>新建风格</DialogTitle>
        </DialogHeader>

        <div className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="style-name">风格名称</Label>
            <Input
              id="style-name"
              placeholder="如：A公司季度汇报"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={step === "parsing"}
            />
          </div>

          {step !== "parsed" ? (
            <>
              <div
                className={`relative rounded-lg border-2 border-dashed p-8 text-center transition-colors ${
                  isDragging
                    ? "border-foreground/40 bg-accent/50"
                    : "border-muted-foreground/25 hover:border-muted-foreground/40"
                }`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  addFiles(e.dataTransfer.files);
                }}
              >
                <Upload className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
                <p className="text-sm font-medium">拖拽文件到此处上传</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  支持 .pptx / .pdf，可多文件
                </p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="mt-4"
                  disabled={step === "parsing"}
                  onClick={() => inputRef.current?.click()}
                >
                  选择文件
                </Button>
                <input
                  ref={inputRef}
                  type="file"
                  accept=".pptx,.pdf"
                  multiple
                  className="hidden"
                  onChange={(e) => addFiles(e.target.files)}
                />
              </div>

              {files.length > 0 ? (
                <div className="space-y-2">
                  <Label>已上传文件</Label>
                  <div className="max-h-36 space-y-2 overflow-y-auto rounded-lg border p-2">
                    {files.map((file) => (
                      <div
                        key={file.id}
                        className="flex items-center gap-3 rounded-md bg-muted/40 px-3 py-2"
                      >
                        {file.type === "pptx" ? (
                          <Presentation className="h-4 w-4 shrink-0 text-orange-500" />
                        ) : (
                          <FileText className="h-4 w-4 shrink-0 text-red-500" />
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm">{file.name}</p>
                          <p className="text-xs text-muted-foreground">{file.size}</p>
                        </div>
                        {step !== "parsing" ? (
                          <button
                            type="button"
                            onClick={() => removeFile(file.id)}
                            className="text-muted-foreground hover:text-foreground"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {step === "parsing" ? (
                <div className="flex items-center justify-center gap-2 py-4 text-sm text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  正在解析风格特征...
                </div>
              ) : (
                <Button
                  className="w-full"
                  disabled={!files.length || !name.trim()}
                  onClick={handleParse}
                >
                  开始解析
                </Button>
              )}
            </>
          ) : parseResult ? (
            <div className="space-y-4 rounded-lg border bg-muted/20 p-4">
              <p className="text-sm font-medium">解析结果预览</p>

              <div>
                <p className="mb-2 text-xs text-muted-foreground">配色方案</p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: "主色", color: parseResult.primaryColor },
                    { label: "辅色", color: parseResult.secondaryColor },
                    { label: "强调色", color: parseResult.accentColor },
                  ].map(({ label, color }) => (
                    <div key={label} className="space-y-1">
                      <div
                        className="h-12 rounded-md border shadow-sm"
                        style={{ backgroundColor: color }}
                      />
                      <p className="text-[10px] text-muted-foreground">{label}</p>
                      <p className="font-mono text-[10px]">{color}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-1.5">
                  {parseResult.colors.map((color, i) => (
                    <div
                      key={i}
                      className="h-4 w-4 rounded-full border"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-1.5 text-xs text-muted-foreground">字体组合</p>
                <p className="text-sm">标题：{parseResult.titleFont}</p>
                <p className="text-sm">正文：{parseResult.bodyFont}</p>
              </div>

              <div>
                <p className="mb-2 text-xs text-muted-foreground">版式偏好</p>
                <div className="flex flex-wrap gap-1.5">
                  {parseResult.layoutTags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <Button className="w-full" onClick={handleSave}>
                保存到审美库
              </Button>
            </div>
          ) : null}
        </div>
      </DialogContent>
    </Dialog>
  );
}
