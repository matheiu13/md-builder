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
  { label: "`Code`", title: "Inline Code", before: "`", after: "`" },
  { label: "---", title: "Divider", before: "\n---\n" },
];

export function Toolbar({ onInsert }: Props) {
  return (
    <div>
      {TOOLS.map((tool) => (
        <button
          key={tool.title}
          onClick={() => onInsert(tool.before, tool.after)}
        >
          {tool.label}
        </button>
      ))}
    </div>
  );
}
