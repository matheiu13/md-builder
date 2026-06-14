"use client";
import { useEffect, useRef, useState } from "react";
import { Editor } from "./components/Editor";
import { Toolbar } from "./components/Toolbar";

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
      <Toolbar onInsert={insertAt}/>
      <div className="flex flex-1 overflow-hidden">
        <Editor
          value={markdown}
          onChange={setMarkdown}
          textareaRef={textareaRef}
        />
      </div>
    </div>
  );
}
