import { useState } from "react";
import { specialties, PageData } from "../utils/websiteData";
import MarkdownRenderer from "./MarkdownRenderer";
import { SectionHead } from "./About";

interface SpecialtiesProps {
  onBackToHome: () => void;
}

export default function Specialties({ onBackToHome }: SpecialtiesProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState<PageData | null>(null);

  // Group specialties alphabetically or just sort them
  const sortedSpecialties = [...specialties].sort((a, b) => a.title.localeCompare(b.title));

  const filteredSpecialties = sortedSpecialties.filter((spec) =>
    spec.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    spec.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getExcerpt = (content: string, length = 120) => {
    const clean = content
      .replace(/[#*`>]/g, "")
      .replace(/\[(.*?)\]\(.*?\)/g, "$1")
      .trim();
    return clean.length > length ? clean.slice(0, length) + "..." : clean;
  };

  return (
    <div className="min-h-screen bg-paper pt-36 pb-24 relative overflow-hidden">
      {/* Decorative background blobs */}
      <div className="pointer-events-none absolute top-1/4 -left-40 h-[500px] w-[500px] blob bg-[#FF6900]/5 opacity-60 -z-0" />
      <div className="pointer-events-none absolute top-3/4 -right-32 h-[450px] w-[450px] rounded-full bg-[#1467B3]/5 blur-[90px] -z-0" />

      <div className="relative mx-auto max-w-[1400px] px-5 z-10">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-ink/50 mb-8">
          <button onClick={onBackToHome} className="hover:text-[#1467B3] transition">Home</button>
          <span>/</span>
          <span className="text-ink">Specialties</span>
        </div>

        {/* Section Head */}
        <SectionHead n="003" label="Practice Area Governance" />

        {/* Header content */}
        <div className="mt-12 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6">
            <h1 className="font-display text-[44px] sm:text-[64px] lg:text-[76px] leading-[0.92] tracking-[-0.04em] text-ink">
              Multi-Specialty <br />
              <span className="font-serif-i italic">Billing & Coding.</span>
            </h1>
            <p className="mt-4 text-[13px] font-mono uppercase tracking-[0.15em] text-[#1467B3] font-bold">
              Specialty-Specific Billing & Coding That Reduces Denials, Captures Revenue, & Survives Audits
            </p>
          </div>
          <div className="lg:col-span-6 text-[15px] leading-relaxed text-ink/75 space-y-4 lg:pl-6">
            <p>
              Billing complexity varies sharply between specialties, and generic coding systems cannot see the differences. Bundling rules, modifier logic, documentation standards, and payer policies diverge across service lines, creating denial patterns and audit exposure that general billing cannot prevent.
            </p>
            <p>
              QWay Healthcare delivers specialty-specific medical billing and coding services across 34 practice areas, with certified coders and payer-specific governance tuned to each specialty’s risk profile.
            </p>
          </div>
        </div>

        {/* Search bar and counter */}
        <div className="mt-16 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-ink/10 pb-6">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-ink/65">
            Showing {filteredSpecialties.length} of {specialties.length} Specialties
          </div>

          <div className="relative w-full sm:max-w-md">
            <input
              type="text"
              placeholder="Search specialties (e.g. Cardiology, Pediatric)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-bone border border-ink/10 rounded-full px-6 py-3 text-[13.5px] focus:outline-none focus:border-[#1467B3] transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-ink/40 hover:text-ink text-xs font-mono"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Grid of Specialties */}
        {filteredSpecialties.length > 0 ? (
          <div className="mt-10 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredSpecialties.map((spec) => {
              const letter = spec.title.charAt(0).toUpperCase();
              return (
                <div
                  key={spec.slug}
                  onClick={() => setSelectedSpecialty(spec)}
                  className="group relative rounded-xl border border-ink/10 bg-bone p-5 flex flex-col justify-between h-48 lift cursor-pointer hover:border-[#1467B3]/30"
                  style={{ background: "#F1F1F1" }}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="grid place-items-center h-8 w-8 rounded-full bg-ink/5 group-hover:bg-[#1467B3]/10 group-hover:text-[#1467B3] font-mono text-xs font-bold text-ink/50 transition">
                        {letter}
                      </span>
                      <span className="text-[9px] font-mono text-ink/40 uppercase tracking-widest">Active RCM</span>
                    </div>

                    <h3 className="mt-4 font-display text-[16px] sm:text-[18px] font-bold text-ink group-hover:text-[#1467B3] transition-colors line-clamp-2">
                      {spec.title}
                    </h3>
                  </div>

                  <p className="text-[12px] leading-relaxed text-ink/55 line-clamp-2 mt-2">
                    {getExcerpt(spec.content)}
                  </p>

                  <div className="mt-4 border-t border-ink/5 pt-2 flex items-center justify-between text-[9px] font-mono uppercase tracking-wider text-ink/40 group-hover:text-ink/80 transition">
                    <span>Clinical Guidelines</span>
                    <span>View →</span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-20 text-center py-16 rounded-3xl border border-dashed border-ink/10">
            <p className="text-ink/50 text-sm font-mono">No matching specialties found.</p>
          </div>
        )}
      </div>

      {/* Slide-over Detail Drawer */}
      {selectedSpecialty && (
        <div className="fixed inset-0 z-[100] flex items-center justify-end bg-ink/80 backdrop-blur-md transition-all duration-500">
          <div className="absolute inset-0" onClick={() => setSelectedSpecialty(null)} />
          
          <div className="relative h-full w-full max-w-[760px] bg-paper border-l border-ink/15 p-8 sm:p-12 overflow-y-auto flex flex-col justify-between shadow-[20px_0_80px_rgba(0,0,0,0.5)]">
            <div>
              {/* Header inside modal */}
              <div className="flex items-center justify-between border-b border-ink/10 pb-6">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#1467B3] font-bold">
                  QWay Specialty Matrix
                </span>
                <button
                  onClick={() => setSelectedSpecialty(null)}
                  className="group grid place-items-center h-10 w-10 rounded-full border border-ink/10 hover:border-ink/20 hover:bg-ink/5 transition"
                  aria-label="Close details"
                >
                  <span className="font-mono text-xs text-ink group-hover:rotate-90 transition-transform duration-300">✖</span>
                </button>
              </div>

              {/* Scrollable Content */}
              <article className="mt-8 space-y-6">
                <span className="inline-block bg-[#1467B3]/10 border border-[#1467B3]/20 px-3 py-1 rounded-full font-mono text-[9px] text-[#1467B3] uppercase tracking-[0.1em] font-semibold">
                  Practice Area Details
                </span>
                
                <h2 className="font-display text-3xl sm:text-5xl leading-tight text-ink tracking-tight mt-3">
                  {selectedSpecialty.title}
                </h2>

                <div className="mt-6 border-t border-ink/5 pt-6">
                  <MarkdownRenderer content={selectedSpecialty.content} />
                </div>
              </article>
            </div>

            <div className="mt-12 border-t border-ink/10 pt-6 flex items-center justify-between">
              <span className="text-[11px] font-mono opacity-50 uppercase tracking-[0.1em]">HIPAA Compliant Workflows</span>
              <button
                onClick={() => { setSelectedSpecialty(null); window.location.hash = "contact"; }}
                className="rounded-full bg-ink text-bone px-6 py-3 text-xs font-semibold hover:bg-[#1467B3] hover:text-ink transition"
                style={{ background: "#121C27", color: "#F1F1F1" }}
              >
                Request Audit for Specialty →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
