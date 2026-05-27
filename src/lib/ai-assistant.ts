export function getMockAiResponse(input: string): string {
  const trimmed = input.trim();

  if (/拆|分/.test(trimmed)) {
    const pageMatch = trimmed.match(/(\d+)\s*页/);
    const pages = pageMatch ? pageMatch[1] : String(Math.floor(Math.random() * 3) + 3);
    return `好的，已将该章节拆分为${pages}页，请查看大纲变化。`;
  }

  if (/换|改/.test(trimmed)) {
    return "已为您更换版式，请查看预览。";
  }

  return "收到，我来帮您调整。";
}

export const ASSISTANT_SUGGESTIONS = {
  outline: ["把第3章拆成4页", "给总结页换个版式", "帮我把业绩总览扩充一下"],
  preview: ["给总结页换个版式", "把封面改成深色风格", "调整第5页的布局"],
};
