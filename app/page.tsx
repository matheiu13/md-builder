"use client";
import { useRef, useState } from "react";
import { Editor } from "./components/Editor";

export default function Home() {
  const [markdown, setMarkdown] = useState<string>("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const insertAt = (before: string, after = "") => {
    const el = textareaRef.current;
    if (!el) return;
    
  };
  return (
    <div className="flex flex-col h-screen bg-zinc-950 text-white">
      <div className="flex flex-1 overflow-hidden">
        <Editor value={markdown} onChange={setMarkdown} textareaRef={textareaRef}/>
      </div>
    </div>
  );
}
