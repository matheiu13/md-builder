import { RefObject } from "react";

type Props = {
  value: string;
  onChange: (val: string) => void;
  textareaRef: RefObject<HTMLTextAreaElement | null>;
};

export function Editor({ value, onChange, textareaRef }: Props) {
  return (
    <textarea
      spellCheck={false}
      autoCorrect="off"
      autoCapitalize="off"
      ref={textareaRef}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full h-full resize-none font-mono text-sm p-4 
             bg-zinc-950 text-zinc-300 outline-none leading-relaxed"
      placeholder="Start writing..."
    />
  );
}
