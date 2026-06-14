type Props = {
  onInsert: (before: string, after?: string) => void;
  //   onFileUpload: (content: string) => void;
  //   onDownload: () => void;
};

const TOOLS = [
  { label: "B", title: "Bold", before: "**", after: "**" },
  { label: "I", title: "Italic", before: "_", after: "_" },
  { label: "U", title: "Underline", before: "<u>", after: "</u>" },
  { label: "H1", title: "Heading 1", before: "# " },
  { label: "H2", title: "Heading 2", before: "## " },
  { label: "H3", title: "Heading 3", before: "### " },
  { label: "• List", title: "Bullet List", before: "- " },
  { label: "1. List", title: "Numbered", before: "1. " },
  { label: "Code", title: "Inline Code", before: "\u0060", after: "\u0060" },
  { label: "---", title: "Divider", before: "\n---\n" },
];

export function Toolbar({ onInsert }: Props) {
  return (
    <div className="flex gap-1 flex-wrap items-center px-4 py-2 bg-zinc-900 border-b border-zinc-800">
      {TOOLS.map((tool) => (
        <button
          key={tool.title}
          title={tool.title}
          onClick={() => onInsert(tool.before, tool.after)}
          className="text-xs px-2 py-1 rounded border border-zinc-700 bg-zinc-800 
                     text-zinc-400 hover:bg-zinc-700 hover:text-zinc-200 
                     font-mono transition-colors"
        >
          {tool.label}
        </button>
      ))}
    </div>
  );
}
