import { useState } from "react";
import { insights, caseStudies, faqs, whitepapers, PageData } from "../utils/websiteData";
import MarkdownRenderer from "./MarkdownRenderer";
import { SectionHead } from "./About";

interface ResourcesProps {
  onBackToHome: () => void;
}

type TabType = "insights" | "caseStudies" | "faqs" | "whitepapers";

export default function Resources({ onBackToHome }: ResourcesProps) {
  const [activeTab, setActiveTab] = useState<TabType>("insights");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<PageData | null>(null);

  const getExcerpt = (content: string, length = 150) => {
    const clean = content
      .replace(/[#*`>]/g, "")
      .replace(/\[(.*?)\]\(.*?\)/g, "$1")
      .trim();
    return clean.length > length ? clean.slice(0, length) + "..." : clean;
  };

  const getFilteredItems = () => {
    let list: PageData[] = [];
    if (activeTab === "insights") list = insights;
    else if (activeTab === "caseStudies") list = caseStudies;
    else if (activeTab === "whitepapers") list = whitepapers;
    else return [];

    return list.filter((item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.content.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const filteredItems = getFilteredItems();

  return (
    <div className="min-h-screen bg-paper pt-36 pb-24 relative overflow-hidden">
      {/* Decorative gradients */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-[600px] w-[600px] blob bg-[#FF6900]/5 opacity-60 -z-0" />
      <div className="pointer-events-none absolute bottom-10 -right-40 h-[500px] w-[500px] rounded-full bg-[#1467B3]/10 blur-[120px] -z-0" />

      <div className="relative mx-auto max-w-[1400px] px-5 z-10">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-ink/50 mb-8">
          <button onClick={onBackToHome} className="hover:text-[#1467B3] transition">Home</button>
          <span>/</span>
          <span className="text-ink">Resources</span>
        </div>

        {/* Section Head */}
        <SectionHead n="004" label="RCM Knowledge Hub" />

        {/* Header content */}
        <div className="mt-12 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <h1 className="font-display text-[44px] sm:text-[64px] lg:text-[80px] leading-[0.92] tracking-[-0.04em] text-ink">
              Resources & <br />
              <span className="font-serif-i italic">Insights.</span>
            </h1>
          </div>
          <p className="lg:col-span-5 text-[16px] sm:text-[18px] leading-relaxed text-ink/70 max-w-md lg:ml-auto">
            Analysis, guides, and metrics explaining the mechanics of denial drift, coding accuracy audits, and revenue governance.
          </p>
        </div>

        {/* Tabs and Search Controls */}
        <div className="mt-16 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-ink/10 pb-6">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-bone-2/45 rounded-2xl md:rounded-full border border-ink/5 max-w-2xl" style={{ background: "rgba(235,229,218,.4)" }}>
            {(
              [
                { id: "insights", label: "Insights", count: insights.length },
                { id: "caseStudies", label: "Case Studies", count: caseStudies.length },
                { id: "whitepapers", label: "Whitepapers", count: whitepapers.length },
                { id: "faqs", label: "FAQs", count: 1 },
              ] as { id: TabType; label: string; count: number }[]
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setSearchQuery(""); }}
                className={`px-5 py-2 rounded-full text-[11px] font-bold tracking-wider uppercase transition-all duration-300 ${
                  activeTab === tab.id ? "bg-ink text-bone shadow-sm" : "text-ink/60 hover:text-ink"
                }`}
                style={activeTab === tab.id ? { background: "#121C27", color: "#F1F1F1" } : {}}
              >
                {tab.label} {tab.id !== "faqs" ? `(${tab.count})` : ""}
              </button>
            ))}
          </div>

          {/* Search box (hide for FAQs since it is a single doc) */}
          {activeTab !== "faqs" && (
            <div className="relative w-full lg:max-w-sm">
              <input
                type="text"
                placeholder={`Search ${activeTab === "insights" ? "articles" : "resources"}...`}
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
          )}
        </div>

        {/* Resources Content Display */}
        {activeTab === "faqs" ? (
          <div className="mt-10 max-w-4xl bg-bone border border-ink/10 rounded-3xl p-8 md:p-12 shadow-sm" style={{ background: "#F1F1F1" }}>
            <h2 className="font-display text-3xl font-semibold mb-8 text-ink">Frequently Asked Questions</h2>
            <MarkdownRenderer content={faqs.content} />
          </div>
        ) : (
          <div className="mt-10 space-y-10">
            {/* Dynamic Intro Banners */}
            {activeTab === "caseStudies" && (
              <div className="rounded-3xl border border-[#FF6900]/15 bg-[#FF6900]/[0.02] p-8 sm:p-10">
                <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#FF6900] font-bold">[ Clinical RCM Breakthroughs ]</div>
                <h2 className="mt-4 font-display text-2xl sm:text-3xl font-semibold text-ink">Real Revenue Cycle Breakthroughs in Complex Healthcare Environments</h2>
                <div className="mt-4 text-[14.5px] leading-relaxed text-ink/70 space-y-4 max-w-5xl">
                  <p>
                    Revenue problems rarely appear overnight. They build quietly through coding gaps, claim denials, delayed follow-ups, and limited visibility into what is actually happening across the revenue cycle. By the time the finance team sees the impact on cash flow, the patterns have often been compounding for months.
                  </p>
                  <p>
                    These case studies show how healthcare organizations restored control. From multi-specialty practices to large provider groups, each story highlights the operational pressure leaders faced — and the measurable results achieved after partnering with QWay Healthcare.
                  </p>
                </div>
              </div>
            )}

            {activeTab === "insights" && (
              <div className="rounded-3xl border border-[#1467B3]/15 bg-[#1467B3]/[0.02] p-8 sm:p-10">
                <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#1467B3] font-bold">[ RCM Performance Insights ]</div>
                <h2 className="mt-4 font-display text-2xl sm:text-3xl font-semibold text-ink">Governance & Analysis Under Pressure</h2>
                <div className="mt-4 text-[14.5px] leading-relaxed text-ink/70 space-y-4 max-w-5xl">
                  <p>
                    Revenue performance rarely collapses all at once. It weakens quietly through rising denials, aging A/R, inconsistent follow-up, and limited visibility into what is actually driving results.
                  </p>
                  <p>
                    Here, we share what we are seeing across revenue cycle environments under pressure, where financial risk builds and where governance restores control. If you are responsible for revenue stability, this is written for you.
                  </p>
                </div>
              </div>
            )}

            {filteredItems.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map((item, idx) => {
                  const num = String(idx + 1).padStart(2, "0");
                  const isCaseStudy = activeTab === "caseStudies";
                  return (
                    <div
                      key={item.slug}
                      onClick={() => setSelectedItem(item)}
                      className="group relative rounded-2xl bg-bone-2/20 border border-ink/10 p-6 flex flex-col justify-between h-80 lift cursor-pointer hover:border-[#1467B3]/30"
                      style={{ background: "rgba(235,229,218,.2)" }}
                    >
                      <div>
                        <div className="flex items-center justify-between border-b border-ink/5 pb-4">
                          <span className="font-mono text-[10px] text-ink/40 group-hover:text-[#1467B3] transition font-bold">{num}</span>
                          <span className={`rounded-full border px-3 py-0.5 font-mono text-[8px] font-semibold uppercase tracking-wider ${
                            isCaseStudy 
                              ? "bg-[#FF6900]/10 border-[#FF6900]/20 text-[#FF6900]" 
                              : activeTab === "whitepapers" 
                              ? "bg-purple-500/10 border-purple-500/20 text-purple-600"
                              : "bg-[#1467B3]/10 border-[#1467B3]/20 text-[#1467B3]"
                          }`}>
                            {isCaseStudy ? "Case Study" : activeTab === "whitepapers" ? "Whitepaper" : "Insight"}
                          </span>
                        </div>

                        <h3 className="mt-5 font-display text-lg font-semibold text-ink group-hover:text-[#1467B3] transition-colors line-clamp-3 leading-snug">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-[13px] leading-relaxed text-ink/60 line-clamp-3">
                          {getExcerpt(item.content)}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between text-[10px] font-mono tracking-wider uppercase border-t border-ink/5 pt-4 opacity-50 group-hover:opacity-100 transition">
                        <span>Read Article</span>
                        <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-16 rounded-3xl border border-dashed border-ink/10">
                <p className="text-ink/50 text-sm font-mono">No matching items found.</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Fullscreen Modal Reader Drawer */}
      {selectedItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-end bg-ink/80 backdrop-blur-md transition-all duration-500">
          <div className="absolute inset-0" onClick={() => setSelectedItem(null)} />
          
          <div className="relative h-full w-full max-w-[760px] bg-paper border-l border-ink/15 p-8 sm:p-12 overflow-y-auto flex flex-col justify-between shadow-[20px_0_80px_rgba(0,0,0,0.5)]">
            <div>
              {/* Header inside modal */}
              <div className="flex items-center justify-between border-b border-ink/10 pb-6">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#1467B3] font-bold">
                  QWay Reader
                </span>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="group grid place-items-center h-10 w-10 rounded-full border border-ink/10 hover:border-ink/20 hover:bg-ink/5 transition"
                  aria-label="Close reader"
                >
                  <span className="font-mono text-xs text-ink group-hover:rotate-90 transition-transform duration-300">✖</span>
                </button>
              </div>

              {/* Scrollable Content */}
              <article className="mt-8 space-y-6">
                <span className="inline-block bg-[#1467B3]/10 border border-[#1467B3]/20 px-3 py-1 rounded-full font-mono text-[9px] text-[#1467B3] uppercase tracking-[0.1em] font-semibold">
                  {activeTab === "caseStudies" ? "Client Case Study" : activeTab === "whitepapers" ? "Technical Whitepaper" : "Industry Insight"}
                </span>
                
                <h2 className="font-display text-3xl sm:text-5xl leading-tight text-ink tracking-tight mt-3">
                  {selectedItem.title}
                </h2>

                <div className="mt-8 border-t border-ink/5 pt-6">
                  <MarkdownRenderer content={selectedItem.content} />
                </div>
              </article>
            </div>

            <div className="mt-12 border-t border-ink/10 pt-6 flex items-center justify-between">
              <span className="text-[11px] font-mono opacity-50 uppercase tracking-[0.1em]">QWay Knowledge Governance</span>
              <button
                onClick={() => { setSelectedItem(null); window.location.hash = "contact"; }}
                className="rounded-full bg-ink text-bone px-6 py-3 text-xs font-semibold hover:bg-[#1467B3] hover:text-ink transition"
                style={{ background: "#121C27", color: "#F1F1F1" }}
              >
                Discuss with an Expert →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
