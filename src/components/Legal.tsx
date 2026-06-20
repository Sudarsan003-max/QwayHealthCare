import { terms, privacy } from "../utils/websiteData";
import MarkdownRenderer from "./MarkdownRenderer";
import { SectionHead } from "./About";

interface LegalProps {
  type: "terms" | "privacy";
  onBackToHome: () => void;
}

export default function Legal({ type, onBackToHome }: LegalProps) {
  const data = type === "terms" ? terms : privacy;

  if (!data) return null;

  return (
    <div className="min-h-screen bg-paper pt-36 pb-24 relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="pointer-events-none absolute top-10 -right-40 h-[400px] w-[400px] rounded-full bg-[#1467B3]/5 blur-[80px] -z-0" />
      
      <div className="relative mx-auto max-w-[900px] px-5 z-10">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-ink/50 mb-8">
          <button onClick={onBackToHome} className="hover:text-[#1467B3] transition">Home</button>
          <span>/</span>
          <span className="text-ink">{type === "terms" ? "Terms & Conditions" : "Privacy Policy"}</span>
        </div>

        {/* Section Head */}
        <SectionHead n="005" label="Compliance & Governance" />

        {/* Heading */}
        <div className="mt-12">
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-ink mb-2">
            {data.title}
          </h1>
          <div className="text-[10px] font-mono opacity-50 uppercase tracking-widest mt-2 border-b border-ink/10 pb-6 mb-8">
            Last Updated: 2026 · HIPAA Enforced
          </div>
          
          {/* Main Content Box */}
          <div className="bg-bone border border-ink/10 rounded-3xl p-8 md:p-12 shadow-sm" style={{ background: "#F1F1F1" }}>
            <MarkdownRenderer content={data.content} />
          </div>
        </div>
      </div>
    </div>
  );
}
