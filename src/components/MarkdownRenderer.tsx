

interface MarkdownRendererProps {
  content: string;
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  if (!content) return null;

  // Normalize newlines and split content by double newlines to find blocks
  const blocks = content.split(/\r?\n\r?\n+/);

  const renderTextWithFormatting = (text: string) => {
    // Parse bold text **word** and links [text](url) inline
    const regex = /(\*\*.*?\*\*|\[.*?\]\(.*?\))/g;
    const tokens = text.split(regex);

    return tokens.map((token, index) => {
      if (token.startsWith("**") && token.endsWith("**")) {
        return (
          <strong key={index} className="font-semibold text-ink dark:text-bone">
            {token.slice(2, -2)}
          </strong>
        );
      }
      if (token.startsWith("[") && token.includes("](")) {
        const match = token.match(/\[(.*?)\]\((.*?)\)/);
        if (match) {
          const [, linkText, url] = match;
          return (
            <a
              key={index}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1467B3] hover:underline transition font-medium"
            >
              {linkText}
            </a>
          );
        }
      }
      return token;
    });
  };

  return (
    <div className="space-y-5 text-[15px] sm:text-[16px] leading-relaxed text-ink/80 dark:text-bone/80 font-sans">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        // Headings
        if (trimmed.startsWith("### ")) {
          return (
            <h3 key={idx} className="font-display text-2xl font-semibold text-ink dark:text-bone mt-8 mb-3">
              {renderTextWithFormatting(trimmed.slice(4))}
            </h3>
          );
        }
        if (trimmed.startsWith("#### ")) {
          return (
            <h4 key={idx} className="font-display text-xl font-medium text-ink dark:text-bone mt-6 mb-3">
              {renderTextWithFormatting(trimmed.slice(5))}
            </h4>
          );
        }
        if (trimmed.startsWith("##### ")) {
          return (
            <h5 key={idx} className="font-display text-lg font-medium text-ink dark:text-bone mt-5 mb-2">
              {renderTextWithFormatting(trimmed.slice(6))}
            </h5>
          );
        }
        if (trimmed.startsWith("## ")) {
          return (
            <h2 key={idx} className="font-display text-3xl font-semibold text-ink dark:text-bone mt-10 mb-4">
              {renderTextWithFormatting(trimmed.slice(3))}
            </h2>
          );
        }

        // Lists
        if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
          const lines = trimmed.split(/\r?\n/);
          return (
            <ul key={idx} className="list-disc list-inside space-y-2 pl-2 my-4">
              {lines.map((line, lidx) => {
                const itemText = line.replace(/^[-*]\s+/, "");
                return (
                  <li key={lidx} className="opacity-95 text-ink/90 dark:text-bone/90 pl-1">
                    {renderTextWithFormatting(itemText)}
                  </li>
                );
              })}
            </ul>
          );
        }

        // Blockquotes
        if (trimmed.startsWith("> ")) {
          const quoteText = trimmed.replace(/^>\s+/, "");
          return (
            <blockquote key={idx} className="border-l-2 border-[#1467B3] pl-4 py-1 my-6 italic text-ink/90 dark:text-bone/90 bg-[#1467B3]/5 rounded-r-lg">
              {renderTextWithFormatting(quoteText)}
            </blockquote>
          );
        }

        // Regular Paragraph
        return (
          <p key={idx} className="opacity-95 my-3">
            {renderTextWithFormatting(trimmed)}
          </p>
        );
      })}
    </div>
  );
}
