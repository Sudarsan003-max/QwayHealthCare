import { useState } from "react";
import { services, solutions, PageData } from "../utils/websiteData";
import MarkdownRenderer from "./MarkdownRenderer";
import { SectionHead } from "./About";
import use3DTilt from "../utils/use3DTilt";
import servicesSolutionsBg from "./services_solutions_bg.png";

interface ServicesSolutionsProps {
  onBackToHome: () => void;
}

const flowSteps = [
  {
    step: "01",
    name: "Patient Intake",
    description: "Eligibility verification, prior authorization, and demographic capture to block front-end denials.",
    metric: "99.8% eligibility verification match rate",
    icon: "📋"
  },
  {
    step: "02",
    name: "Charge & Code",
    description: "Specialty-aligned certified coding (CPC/CCS) and pre-submission DRG/HCC verification.",
    metric: "99.1% ICD-10 coding audit accuracy",
    icon: "🛡️"
  },
  {
    step: "03",
    name: "Submission Gateway",
    description: "EDI clearinghouse transmission validation and automated rejection resolution.",
    metric: "99.2% clean claim submission rate",
    icon: "📡"
  },
  {
    step: "04",
    name: "A/R & Reconcile",
    description: "Prioritized aged A/R recovery, payment posting accuracy, and underpayment monitoring.",
    metric: "< 28 days average collections cycle",
    icon: "💸"
  },
  {
    step: "05",
    name: "Denial Resolver",
    description: "Automated appeal routing, payer denial root-cause analytics, and provider feedback loops.",
    metric: "85.2% denial recovery & overturn rate",
    icon: "⚡"
  }
];

const stats = [
  { label: "Clean Claim Rate", val: "99.2%", desc: "vs. 75-80% average", sparkline: [30, 45, 60, 55, 70, 85, 99.2], color: "#1467B3" },
  { label: "Denial Reduction", val: "-65%", desc: "within 90-120 days", sparkline: [80, 70, 55, 45, 30, 20, 15], color: "#FF6900" },
  { label: "A/R Collection Cycle", val: "< 28 Days", desc: "vs. 45-60 days standard", sparkline: [60, 55, 48, 42, 35, 30, 28], color: "#1467B3" },
  { label: "Average Client ROI", val: "3.5x", desc: "guaranteed value yields", sparkline: [10, 15, 20, 25, 30, 32, 35], color: "#FF6900" }
];

function Sparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const width = 120;
  const height = 40;
  const points = data.map((val, idx) => {
    const x = (idx / (data.length - 1)) * width;
    const y = height - ((val - min) / range) * (height - 6) - 3;
    return `${x},${y}`;
  }).join(" ");

  return (
    <svg width={width} height={height} className="overflow-visible">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

export default function ServicesSolutions({ onBackToHome }: ServicesSolutionsProps) {
  const [activeTab, setActiveTab] = useState<"services" | "solutions">("services");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<PageData | null>(null);
  const [activeStep, setActiveStep] = useState(0);

  const items = activeTab === "services" ? services : solutions;

  const filteredItems = items.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getExcerpt = (content: string, length = 140) => {
    const clean = content
      .replace(/[#*`>]/g, "")
      .replace(/\[(.*?)\]\(.*?\)/g, "$1")
      .trim();
    return clean.length > length ? clean.slice(0, length) + "..." : clean;
  };

  return (
    <div className="min-h-screen bg-paper pt-32 pb-24 relative overflow-hidden">
      {/* Decorative gradients */}
      <div className="pointer-events-none absolute -top-40 -right-40 h-[600px] w-[600px] blob bg-[#1467B3]/10 opacity-70 -z-0 parallax-blob" />
      <div className="pointer-events-none absolute bottom-20 -left-32 h-[400px] w-[400px] rounded-full bg-[#FF6900]/5 blur-[100px] -z-0 parallax-blob" />

      <div className="relative mx-auto max-w-[1400px] px-5 z-10">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-ink/50 mb-8">
          <button onClick={onBackToHome} className="hover:text-[#1467B3] transition cursor-pointer">Home</button>
          <span>/</span>
          <span className="text-ink">Services & Solutions</span>
        </div>

        {/* Section Head */}
        <SectionHead n="002" label="Revenue Cycle Infrastructure" />

        {/* Header Content */}
        <div className="mt-12 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6">
            <h1 className="font-display text-[44px] sm:text-[64px] lg:text-[76px] leading-[0.92] tracking-[-0.04em] text-ink uppercase">
              Financial <span className="font-serif-i normal-case font-normal text-[#FF6900]">precision</span>
              <br />
              At scale.
            </h1>
            <p className="mt-6 text-[11px] font-mono uppercase tracking-[0.15em] text-[#1467B3] font-bold">
              {activeTab === "services" 
                ? "[ Healthcare Revenue Cycle Management Services Built on Financial Control ]" 
                : "[ Medical Billing Solutions That Improve Collections & Strengthen Cash Flow ]"}
            </p>
          </div>
          <div className="lg:col-span-6 text-[15px] leading-relaxed text-ink/75 space-y-4 lg:pl-6">
            <p>
              QWay Healthcare is the leading RCM authority, combining deep domain regulatory compliance with AI-powered controls. We eliminate leakage points across the full lifecycle to assure financial margin integrity for provider systems.
            </p>
          </div>
        </div>

        {/* Stats Grid Dashboard */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, idx) => (
            <div key={idx} className="rounded-2xl border border-ink/10 bg-bone p-5 flex flex-col justify-between h-36 hover:border-[#1467B3]/30 transition-all duration-300">
              <div>
                <span className="text-[9px] font-mono uppercase tracking-wider text-ink/50">{s.label}</span>
                <div className="font-display text-3xl font-bold tracking-tight text-ink mt-1">{s.val}</div>
              </div>
              <div className="flex items-center justify-between mt-2 pt-2 border-t border-ink/5">
                <span className="text-[10px] text-ink/60 font-mono">{s.desc}</span>
                <Sparkline data={s.sparkline} color={s.color} />
              </div>
            </div>
          ))}
        </div>

        {/* Interactive RCM Process Flow Section */}
        <div className="mt-24 rounded-3xl border border-ink/10 bg-white p-8 sm:p-10 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 font-mono text-[9px] text-[#1467B3] tracking-widest uppercase opacity-40">
            Flow-Gov // v1.2
          </div>
          <div className="border-b border-ink/5 pb-4 mb-8">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#FF6900] font-bold">
              [ Interactive RCM Workflow Explorer ]
            </span>
            <h2 className="font-display text-2xl sm:text-3xl tracking-tight text-ink font-semibold mt-1">
              Structured Revenue Governance in Motion
            </h2>
          </div>

          {/* Desktop flow steps */}
          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-2">
            {/* Background progress track */}
            <div className="hidden lg:block absolute top-[28px] left-[5%] right-[5%] h-0.5 bg-ink/5 z-0" />
            
            {flowSteps.map((step, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className="w-full lg:w-auto relative z-10 flex lg:flex-col items-center gap-4 lg:gap-2 group focus:outline-none cursor-pointer"
                >
                  {/* Step Dot */}
                  <div
                    className={`h-14 w-14 rounded-full flex items-center justify-center border font-mono text-xs transition-all duration-300 ${
                      isActive
                        ? "bg-[#1467B3] border-[#1467B3] text-white shadow-[0_0_15px_rgba(20,103,179,0.4)] scale-110"
                        : "bg-bone border-ink/10 text-ink/65 group-hover:border-[#1467B3]/40 group-hover:text-ink"
                    }`}
                  >
                    <span className="text-sm">{step.icon}</span>
                  </div>
                  
                  {/* Label */}
                  <div className="text-left lg:text-center leading-tight">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#1467B3]">Step {step.step}</div>
                    <div className="text-[13px] font-semibold text-ink mt-0.5">{step.name}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Step Detail Panel */}
          <div className="mt-10 rounded-2xl bg-bone border border-ink/5 p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="max-w-xl">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-[#FF6900] font-bold">● ACTIVE SEGMENT</span>
                <span className="text-[10px] font-mono text-ink/40 uppercase">/ STEP {flowSteps[activeStep].step}</span>
              </div>
              <h4 className="font-display text-xl font-bold text-ink mt-2">
                {flowSteps[activeStep].name}
              </h4>
              <p className="mt-2 text-[14px] leading-relaxed text-ink/75">
                {flowSteps[activeStep].description}
              </p>
            </div>
            <div className="rounded-xl bg-white border border-ink/10 p-5 text-center min-w-[240px] shadow-sm">
              <div className="text-[8px] font-mono uppercase tracking-[0.2em] text-ink/50 mb-1">Target Outcome</div>
              <div className="font-display text-2xl font-bold text-[#1467B3]">{flowSteps[activeStep].metric.split(" ")[0]}</div>
              <div className="text-[11px] text-ink/70 font-mono mt-1 leading-snug">
                {flowSteps[activeStep].metric.substring(flowSteps[activeStep].metric.indexOf(" ") + 1)}
              </div>
            </div>
          </div>
        </div>

        {/* 4K Glass Dashboard Container for Grid */}
        <div className="mt-24 relative rounded-[32px] overflow-hidden border border-white/10 p-8 sm:p-12 shadow-2xl">
          {/* 4K Background Image */}
          <div className="absolute inset-0 z-0 select-none pointer-events-none opacity-90">
            <img
              src={servicesSolutionsBg}
              alt="Services Background"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#121C27]/75 via-[#121C27]/95 to-[#121C27]" />
          </div>

          <div className="relative z-10">
            {/* Tabs and Search Controls */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/10 pb-8">
              <div className="flex items-center gap-2 p-1 bg-white/5 rounded-full border border-white/10 max-w-xs">
                <button
                  onClick={() => { setActiveTab("services"); setSearchQuery(""); }}
                  className={`px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                    activeTab === "services" ? "bg-white text-[#121C27] shadow-lg" : "text-white/60 hover:text-white"
                  }`}
                >
                  Services ({services.length})
                </button>
                <button
                  onClick={() => { setActiveTab("solutions"); setSearchQuery(""); }}
                  className={`px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                    activeTab === "solutions" ? "bg-white text-[#121C27] shadow-lg" : "text-white/60 hover:text-white"
                  }`}
                >
                  Solutions ({solutions.length})
                </button>
              </div>

              {/* Search box */}
              <div className="relative w-full md:max-w-sm">
                <input
                  type="text"
                  placeholder={`Search ${activeTab}...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-3 text-[13.5px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#1467B3] transition"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white text-xs font-mono"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            {/* Items Grid with Glassmorphic 3D Tilt Cards */}
            {filteredItems.length > 0 ? (
              <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map((item, idx) => (
                  <ItemCard
                    key={item.slug}
                    item={item}
                    idx={idx}
                    activeTab={activeTab}
                    onClick={() => setSelectedItem(item)}
                    excerpt={getExcerpt(item.content)}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-20 text-center py-16 rounded-3xl border border-dashed border-white/10">
                <p className="text-white/40 text-sm font-mono">No matching {activeTab} found.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Slide-over Detail Drawer */}
      {selectedItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-end bg-ink/80 backdrop-blur-md transition-all duration-500">
          {/* Backdrop click closer */}
          <div className="absolute inset-0" onClick={() => setSelectedItem(null)} />
          
          <div className="relative h-full w-full max-w-[840px] bg-paper shadow-[20px_0_80px_rgba(0,0,0,0.5)] flex flex-col md:flex-row overflow-hidden animate-slide-in">
            {/* Left Column: Side Pane / Facts */}
            <div className="w-full md:w-1/3 bg-[#121C27] text-[#F1F1F1] p-8 flex flex-col justify-between border-r border-white/5">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#FF6900] font-bold">
                  Quick Details
                </span>
                <div className="mt-8 space-y-6">
                  <div>
                    <div className="text-[10px] font-mono uppercase text-white/40">Target Audience</div>
                    <div className="text-[14px] font-medium text-white/90 mt-1">CFOs, COOs, RCM Directors</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase text-white/40">Implementation</div>
                    <div className="text-[14px] font-medium text-white/90 mt-1">30–90 Days Onboarding</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase text-white/40">Payer Integrations</div>
                    <div className="text-[14px] font-medium text-white/90 mt-1">Commercial, Govt, Managed Care</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase text-white/40">Standards</div>
                    <div className="text-[14px] font-medium text-white/90 mt-1">HIPAA, SOC 2, ISO 9001</div>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-6 border-t border-white/5">
                <div className="text-[10px] font-mono text-white/30 uppercase">Revenue Governance System</div>
                <div className="text-[11px] text-white/50 mt-1">Structured financial performance assurance.</div>
              </div>
            </div>

            {/* Right Column: Main Article / Markdown Content */}
            <div className="w-full md:w-2/3 bg-white p-8 sm:p-12 overflow-y-auto flex flex-col justify-between text-ink">
              <div>
                {/* Header inside modal */}
                <div className="flex items-center justify-between border-b border-ink/10 pb-6">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#1467B3] font-bold">
                    QWay {activeTab === "services" ? "Service Details" : "Solution Details"}
                  </span>
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="group grid place-items-center h-10 w-10 rounded-full border border-ink/10 hover:border-ink/20 hover:bg-ink/5 transition cursor-pointer"
                    aria-label="Close details"
                  >
                    <span className="font-mono text-xs text-ink group-hover:rotate-90 transition-transform duration-300">✖</span>
                  </button>
                </div>

                {/* Scrollable Content */}
                <article className="mt-8 space-y-6">
                  <span className="inline-block bg-[#1467B3]/10 border border-[#1467B3]/20 px-3 py-1 rounded-full font-mono text-[9px] text-[#1467B3] uppercase tracking-[0.1em] font-semibold">
                    {activeTab === "services" ? "Core Healthcare Service" : "Strategic RCM Solution"}
                  </span>
                  
                  <h2 className="font-display text-3xl sm:text-4xl leading-tight text-ink tracking-tight mt-3 font-semibold uppercase">
                    {selectedItem.title}
                  </h2>

                  <div className="mt-6 border-t border-ink/5 pt-6 text-[14.5px] leading-relaxed text-ink/80 article-content">
                    <MarkdownRenderer content={selectedItem.content} />
                  </div>
                </article>
              </div>

              <div className="mt-12 border-t border-ink/10 pt-6 flex items-center justify-between">
                <span className="text-[11px] font-mono opacity-50 uppercase tracking-[0.1em]">QWay Healthcare Systems</span>
                <button
                  onClick={() => { setSelectedItem(null); window.location.hash = "contact"; }}
                  className="rounded-full bg-ink text-bone px-6 py-3 text-xs font-semibold hover:bg-[#1467B3] hover:text-ink transition cursor-pointer"
                  style={{ background: "#121C27", color: "#F1F1F1" }}
                >
                  Schedule Consultation →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

interface ItemCardProps {
  item: PageData;
  idx: number;
  activeTab: "services" | "solutions";
  onClick: () => void;
  excerpt: string;
}

function ItemCard({ item, idx, activeTab, onClick, excerpt }: ItemCardProps) {
  const cardRef = use3DTilt(6);
  const num = String(idx + 1).padStart(2, "0");
  
  return (
    <div
      ref={cardRef}
      onClick={onClick}
      className="magnetic-card-hover group relative rounded-2xl bg-white/[0.02] border border-white/10 p-6 flex flex-col justify-between h-72 cursor-pointer hover:bg-white/[0.06] hover:border-[#1467B3]/40 transition-all duration-300"
    >
      <div>
        <div className="flex items-center justify-between border-b border-white/5 pb-4">
          <span className="font-mono text-[10px] text-white/40 group-hover:text-[#2EA3F2] transition font-bold">{num}</span>
          <span className="rounded-full bg-[#1467B3]/20 border border-[#1467B3]/35 px-3 py-0.5 font-mono text-[8px] text-[#2EA3F2] font-semibold uppercase tracking-wider">
            {activeTab === "services" ? "Service" : "Solution"}
          </span>
        </div>

        <h3 className="mt-5 font-display text-xl font-semibold text-white group-hover:text-[#2EA3F2] transition-colors duration-300">
          {item.title}
        </h3>
        <p className="mt-3 text-[13.5px] leading-relaxed text-white/60 group-hover:text-white/85 transition-colors">
          {excerpt}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between text-[10px] font-mono tracking-wider uppercase border-t border-white/5 pt-4 text-white/40 group-hover:text-white transition">
        <span>Read Details</span>
        <span className="transform group-hover:translate-x-1 transition-transform">→</span>
      </div>
    </div>
  );
}
