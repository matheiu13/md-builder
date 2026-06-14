import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

export function Preview({ markdown }: { markdown: string }) {
  return (
    <div className="prose prose-invert max-w-none p-4 overflow-auto h-full">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {markdown}
      </ReactMarkdown>
    </div>
  )
}