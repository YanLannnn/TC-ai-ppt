"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Bot, GripHorizontal, Minus, Send, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, generateId } from "@/lib/utils";
import { ASSISTANT_SUGGESTIONS, getMockAiResponse } from "@/lib/ai-assistant";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

interface AiAssistantProps {
  context: "outline" | "preview";
}

function TypewriterText({
  text,
  onComplete,
}: {
  text: string;
  onComplete?: () => void;
}) {
  const [displayed, setDisplayed] = useState("");
  const completedRef = useRef(false);

  useEffect(() => {
    setDisplayed("");
    completedRef.current = false;
    let index = 0;

    const timer = setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));
      if (index >= text.length) {
        clearInterval(timer);
        if (!completedRef.current) {
          completedRef.current = true;
          onComplete?.();
        }
      }
    }, 30);

    return () => clearInterval(timer);
  }, [text, onComplete]);

  return (
    <span>
      {displayed}
      {displayed.length < text.length ? (
        <span className="ml-0.5 inline-block h-3.5 w-0.5 animate-pulse bg-primary" />
      ) : null}
    </span>
  );
}

export function AiAssistant({ context }: AiAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "你好，我是 AI 助手。可以用自然语言告诉我如何调整大纲或版式。",
    },
  ]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [typingMessageId, setTypingMessageId] = useState<string | null>("welcome");
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const dragOffset = useRef({ x: 0, y: 0 });

  const suggestions = ASSISTANT_SUGGESTIONS[context];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking, typingMessageId]);

  const handleDragStart = useCallback(
    (e: React.MouseEvent) => {
      if ((e.target as HTMLElement).closest("button")) return;
      e.preventDefault();

      const panel = panelRef.current;
      if (!panel) return;

      const rect = panel.getBoundingClientRect();
      dragOffset.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };

      if (!position) {
        setPosition({ x: rect.left, y: rect.top });
      }

      setIsDragging(true);
    },
    [position]
  );

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      const panel = panelRef.current;
      if (!panel) return;

      const maxX = window.innerWidth - panel.offsetWidth;
      const maxY = window.innerHeight - panel.offsetHeight;

      setPosition({
        x: Math.max(8, Math.min(e.clientX - dragOffset.current.x, maxX)),
        y: Math.max(8, Math.min(e.clientY - dragOffset.current.y, maxY)),
      });
    };

    const handleMouseUp = () => setIsDragging(false);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isThinking) return;

    const userMsg: ChatMessage = { id: generateId(), role: "user", content: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsThinking(true);
    setTypingMessageId(null);

    await new Promise((r) => setTimeout(r, 600 + Math.random() * 400));

    const reply = getMockAiResponse(trimmed);
    const assistantMsg: ChatMessage = {
      id: generateId(),
      role: "assistant",
      content: reply,
    };

    setMessages((prev) => [...prev, assistantMsg]);
    setIsThinking(false);
    setTypingMessageId(assistantMsg.id);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const panelStyle = position
    ? { left: position.x, top: position.y, right: "auto", bottom: "auto" }
    : { right: 24, bottom: 24, left: "auto", top: "auto" };

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-card-hover transition-all duration-200 hover:scale-105 hover:bg-primary/90"
        title="AI 助手"
      >
        <Sparkles className="h-6 w-6" />
      </button>
    );
  }

  return (
    <div
      ref={panelRef}
      style={panelStyle as React.CSSProperties}
      className={cn(
        "fixed z-50 flex w-[380px] flex-col overflow-hidden rounded-xl border bg-background shadow-card-hover",
        isDragging && "select-none"
      )}
    >
      <div
        className="flex cursor-grab items-center justify-between border-b bg-accent/50 px-4 py-3 active:cursor-grabbing"
        onMouseDown={handleDragStart}
      >
        <div className="flex items-center gap-2">
          <GripHorizontal className="h-4 w-4 text-muted-foreground" />
          <Bot className="h-4 w-4 text-primary" />
          <span className="text-sm font-semibold">AI 助手</span>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => setIsOpen(false)}
            title="最小化"
          >
            <Minus className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => setIsOpen(false)}
            title="关闭"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex h-[360px] flex-col">
        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex",
                msg.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              <div
                className={cn(
                  "max-w-[85%] rounded-lg px-3 py-2 text-sm leading-relaxed",
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground"
                )}
              >
                {msg.role === "assistant" && typingMessageId === msg.id ? (
                  <TypewriterText
                    text={msg.content}
                    onComplete={() => setTypingMessageId(null)}
                  />
                ) : (
                  msg.content
                )}
              </div>
            </div>
          ))}

          {isThinking ? (
            <div className="flex justify-start">
              <div className="rounded-lg bg-muted px-3 py-2 text-sm text-muted-foreground">
                <span className="inline-flex gap-1">
                  <span className="animate-bounce [animation-delay:0ms]">·</span>
                  <span className="animate-bounce [animation-delay:150ms]">·</span>
                  <span className="animate-bounce [animation-delay:300ms]">·</span>
                </span>
              </div>
            </div>
          ) : null}

          <div ref={messagesEndRef} />
        </div>

        {messages.length <= 1 ? (
          <div className="flex flex-wrap gap-1.5 border-t px-3 py-2">
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => sendMessage(s)}
                className="rounded-full border bg-background px-2.5 py-1 text-[11px] text-muted-foreground transition-colors hover:border-primary/30 hover:bg-accent hover:text-primary"
              >
                {s}
              </button>
            ))}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="flex items-end gap-2 border-t p-3">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              context === "outline"
                ? "如：把第3章拆成4页..."
                : "如：给总结页换个版式..."
            }
            rows={1}
            className="max-h-20 min-h-[36px] flex-1 resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendMessage(input);
              }
            }}
          />
          <Button
            type="submit"
            size="icon"
            className="h-9 w-9 shrink-0"
            disabled={!input.trim() || isThinking}
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
