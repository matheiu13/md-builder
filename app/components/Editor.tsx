import { RefObject } from "react";

type Props = {
  value: string;
  onChange: (val: string) => void;
  textareaRef: RefObject<HTMLTextAreaElement | null>
};

export function Editor({ value, onChange, textareaRef }: Props) {
  return <textarea value={value} onChange={(e) => onChange(e.target.value)} ref={textareaRef}/>;
}
