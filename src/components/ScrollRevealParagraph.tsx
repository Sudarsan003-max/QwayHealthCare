import { useRef, useEffect, useState } from "react";

interface WordInfo {
  text: string;
  isBold?: boolean;
  isItalic?: boolean;
}

export function parseMarkdownToWords(text: string): WordInfo[] {
  const regex = /(\*\*.*?\*\*|\*.*?\*|[^\s*]+)/g;
  const matches = text.match(regex) || [];
  
  const words: WordInfo[] = [];
  matches.forEach(match => {
    if (match.startsWith("**") && match.endsWith("**")) {
      const clean = match.slice(2, -2);
      clean.split(/\s+/).forEach(w => {
        if (w) words.push({ text: w, isBold: true });
      });
    } else if (match.startsWith("*") && match.endsWith("*")) {
      const clean = match.slice(1, -1);
      clean.split(/\s+/).forEach(w => {
        if (w) words.push({ text: w, isItalic: true });
      });
    } else {
      match.split(/\s+/).forEach(w => {
        if (w) words.push({ text: w });
      });
    }
  });
  return words;
}

interface ScrollRevealParagraphProps {
  text: string;
  className?: string;
  dark?: boolean;
}

export default function ScrollRevealParagraph({ text, className = "", dark = false }: ScrollRevealParagraphProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      const start = windowHeight * 0.9;
      const end = windowHeight * 0.35;
      
      let progress = (start - rect.top) / (start - end);
      progress = Math.max(0, Math.min(1, progress));
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const words = parseMarkdownToWords(text);
  const totalWords = words.length;

  return (
    <p ref={containerRef} className={`${dark ? "dark-word-reveal" : "word-reveal"} ${className}`}>
      {words.map((word, idx) => {
        const wordThreshold = idx / totalWords;
        const isHighlighted = scrollProgress >= wordThreshold;
        
        return (
          <span
            key={idx}
            className={`${isHighlighted ? "highlighted" : ""} inline-block mr-1.5 transition-all duration-300`}
            style={{
              fontWeight: word.isBold && isHighlighted ? "700" : word.isBold ? "600" : undefined,
              fontStyle: word.isItalic ? "italic" : undefined,
            }}
          >
            {word.text}
          </span>
        );
      })}
    </p>
  );
}
