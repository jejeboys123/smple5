import { Article } from "@shared/schema";
import { cn } from "@/lib/utils";

interface ArticlePanelProps {
  article?: Article;
  className?: string;
}

export default function ArticlePanel({ article, className }: ArticlePanelProps) {
  if (!article) {
    return (
      <aside className={cn("bg-white", className)}>
        <div className="p-4">
          <div className="animate-pulse">
            <div className="h-4 bg-slate-200 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-slate-200 rounded w-1/2"></div>
          </div>
        </div>
      </aside>
    );
  }

  const contentParagraphs = article.content.split('\n\n');

  return (
    <aside className={cn("bg-white", className)}>
      <div className="p-4 border-b border-slate-200">
        <h2 className="text-lg font-semibold text-slate-800 mb-2">Referensi Artikel</h2>
        <div className="text-sm text-slate-600">
          <p className="mb-1">
            <strong>Dipublikasikan:</strong> {article.publishDate}
          </p>
          <p>
            <strong>Penulis:</strong> {article.author}
          </p>
        </div>
      </div>
      
      <div className="p-4 overflow-y-auto" style={{ height: "calc(100vh - 200px)" }}>
        <h3 className="text-lg font-bold text-slate-800 mb-3">{article.title}</h3>
        
        <div className="prose prose-sm max-w-none text-slate-700 leading-relaxed">
          {contentParagraphs.map((paragraph, index) => {
            if (paragraph.trim().startsWith('•')) {
              // Handle bullet points
              const lines = paragraph.split('\n').filter(line => line.trim());
              return (
                <ul key={index} className="mb-4 space-y-1 list-none">
                  {lines.map((line, lineIndex) => (
                    <li key={lineIndex} className="text-slate-700">
                      {line.trim()}
                    </li>
                  ))}
                </ul>
              );
            } else if (paragraph.trim().endsWith(':')) {
              // Handle headers
              return (
                <h4 key={index} className="text-base font-semibold text-slate-800 mb-2 mt-4">
                  {paragraph.trim()}
                </h4>
              );
            } else {
              // Handle regular paragraphs
              return (
                <p key={index} className="mb-4">
                  {paragraph.trim()}
                </p>
              );
            }
          })}
        </div>
      </div>
    </aside>
  );
}