"use client";
import { useRef, useState } from "react";
import { Editor } from "./components/Editor";
import { Toolbar } from "./components/Toolbar";
import { Preview } from "./components/Preview";

export default function Home() {
  const [markdown, setMarkdown] = useState<string>("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const insertAt = (before: string, after = "") => {
    const el = textareaRef.current;
    if (!el) return;

    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = markdown.slice(start, end);
    const newVal =
      markdown.slice(0, start) +
      before +
      selected +
      after +
      markdown.slice(end);

    setMarkdown(newVal);

    requestAnimationFrame(() => {
      el.selectionStart = start + before.length;
      el.selectionEnd = end + before.length;
      el.focus();
    });
  };
  
  return (
    <div className="flex flex-col h-screen bg-zinc-950 text-white">
      <div className="flex items-center justify-between px-4 py-2 bg-zinc-900 border-b border-zinc-800">
        <span className="text-xs font-mono text-zinc-500">
          md-builder / untitled.md
        </span>
      </div>
      <Toolbar onInsert={insertAt} />
      <div className="flex flex-1 overflow-hidden">
        <div className="w-1/2 border-r border-zinc-800 overflow-hidden">
          <Editor
            value={markdown}
            onChange={setMarkdown}
            textareaRef={textareaRef}
          />
        </div>
        <div className="w-1/2 overflow-auto p-4">
          <Preview markdown={markdown} />
        </div>
      </div>
    </div>
  );
}
