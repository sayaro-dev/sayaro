import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

// Raw HTML in the source is ignored by react-markdown, so CMS text cannot inject markup.
export function Markdown({ children }: { children: string }) {
  return (
    <div className="markdown">
      {/* The page already has an h1 */}
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ h1: "h2" }}>
        {children}
      </ReactMarkdown>
    </div>
  );
}
