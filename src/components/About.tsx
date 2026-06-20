import { useEffect, useRef, useState } from "react";
import aboutBg from "./about_bg.png";
import use3DTilt from "../utils/use3DTilt";

type TabType = "charts" | "clean" | "providers" | "ar" | "credentialing" | "roi";

interface TabDetails {
  title: string;
  subtitle: string;
  percentageBars: { label: string; v: number; status: string }[];
  chartTitle: string;
  chartMetric: string;
  chartData: number[];
  chartTooltips: string[];
  bottomMetrics: { k: string; v: string }[];
  logs: string[];
}

const tabData: Record<TabType, TabDetails> = {
  charts: {
    title: "Coding Governance",
    subtitle: "AI-Powered Coding Accuracy",
    percentageBars: [
      { label: "ICD-10 Coding Accuracy", v: 99.1, status: "OPTIMAL" },
      { label: "DRG Validation Rate", v: 98.5, status: "EXCELLENT" },
      { label: "Audit Compliance Index", v: 100, status: "SECURE" },
      { label: "Automated Coding Velocity", v: 96.8, status: "EFFICIENT" },
    ],
    chartTitle: "CHARTS CODED · WEEKLY VELOCITY",
    chartMetric: "▲ +14% AUDIT YIELD",
    chartData: [40, 45, 42, 50, 48, 55, 60, 58, 62, 65, 70, 68, 72, 75, 80, 85, 82, 88, 90, 92, 95, 98, 97, 100],
    chartTooltips: [
      "Wk 1: 350k", "Wk 2: 380k", "Wk 3: 400k", "Wk 4: 420k",
      "Wk 5: 410k", "Wk 6: 430k", "Wk 7: 450k", "Wk 8: 480k",
      "Wk 9: 470k", "Wk 10: 490k", "Wk 11: 520k", "Wk 12: 500k",
      "Wk 13: 540k", "Wk 14: 530k", "Wk 15: 560k", "Wk 16: 580k",
      "Wk 17: 600k", "Wk 18: 590k", "Wk 19: 620k", "Wk 20: 640k",
      "Wk 21: 630k", "Wk 22: 660k", "Wk 23: 680k", "Wk 24: 700k"
    ],
    bottomMetrics: [
      { k: "Accuracy", v: "99.1%" },
      { k: "Audits Done", v: "100%" },
      { k: "Auto-Code", v: "84.2%" },
    ],
    logs: [
      "[15:10:04] [CODE-AI] Chart #419042 successfully parsed (Cardiology)",
      "[15:10:06] [AUDIT-BOT] 99.4% confidence score matched for ICD-10 codes",
      "[15:10:07] [BILLING-HUB] Charge entry generated, queued for submission",
    ],
  },
  clean: {
    title: "Submission Gateway",
    subtitle: "Clean Claim Rate Optimization",
    percentageBars: [
      { label: "Clean Claim Rate", v: 99.2, status: "OPTIMAL" },
      { label: "Payer Clearinghouse Match", v: 99.8, status: "MAXIMUM" },
      { label: "Pre-Bill Edit Pass Rate", v: 98.9, status: "EXCELLENT" },
      { label: "Eligibility Success Ratio", v: 99.5, status: "SECURE" },
    ],
    chartTitle: "CLEAN CLAIM RATE · 30D TREND",
    chartMetric: "▲ 99.2% GLOBAL AVG",
    chartData: [85, 86, 88, 87, 89, 90, 89, 91, 92, 90, 93, 94, 93, 95, 96, 95, 96, 97, 98, 97, 98, 99, 99.2, 99.2],
    chartTooltips: [
      "Day 1: 98.0%", "Day 2: 98.1%", "Day 3: 98.2%", "Day 4: 98.2%",
      "Day 5: 98.3%", "Day 6: 98.4%", "Day 7: 98.5%", "Day 8: 98.5%",
      "Day 9: 98.6%", "Day 10: 98.7%", "Day 11: 98.7%", "Day 12: 98.8%",
      "Day 13: 98.9%", "Day 14: 98.9%", "Day 15: 99.0%", "Day 16: 99.0%",
      "Day 17: 99.1%", "Day 18: 99.1%", "Day 19: 99.1%", "Day 20: 99.1%",
      "Day 21: 99.2%", "Day 22: 99.2%", "Day 23: 99.2%", "Day 24: 99.2%"
    ],
    bottomMetrics: [
      { k: "Clean Claim", v: "99.2%" },
      { k: "First Pass", v: "98.7%" },
      { k: "Payer Accept", v: "99.9%" },
    ],
    logs: [
      "[15:10:04] [GATEWAY] Batch #8812 passed all pre-bill validation rules",
      "[15:10:05] [PAYER-CHECK] 1,482 claims verified for active eligibility",
      "[15:10:07] [TRANSMIT] Batch transmitted successfully to UnitedHealth",
    ],
  },
  providers: {
    title: "Network Operations",
    subtitle: "Provider Scaling & Onboarding",
    percentageBars: [
      { label: "Provider Portal Uptime", v: 100, status: "STABLE" },
      { label: "Support SLA Resolution", v: 97.5, status: "EXCELLENT" },
      { label: "Schedule Optimization Uptime", v: 94.2, status: "OPTIMAL" },
      { label: "System Sync Rate", v: 96.0, status: "EFFICIENT" },
    ],
    chartTitle: "ACTIVE PROVIDERS · BY MONTH",
    chartMetric: "▲ +12% GROWTH",
    chartData: [50, 52, 53, 55, 54, 56, 58, 60, 62, 65, 64, 68, 70, 72, 75, 76, 78, 80, 82, 85, 87, 90, 92, 95],
    chartTooltips: [
      "Jan: 5.2k", "Feb: 5.2k", "Mar: 5.3k", "Apr: 5.3k",
      "May: 5.4k", "Jun: 5.4k", "Jul: 5.5k", "Aug: 5.5k",
      "Sep: 5.6k", "Oct: 5.6k", "Nov: 5.7k", "Dec: 5.7k",
      "Jan: 5.8k", "Feb: 5.8k", "Mar: 5.9k", "Apr: 5.9k",
      "May: 6.0k", "Jun: 6.0k", "Jul: 6.0k", "Aug: 6.0k",
      "Sep: 6.0k", "Oct: 6.0k", "Nov: 6.0k", "Dec: 6.0k"
    ],
    bottomMetrics: [
      { k: "Providers", v: "6,000+" },
      { k: "SLA Match", v: "99.8%" },
      { k: "Locations", v: "340+" },
    ],
    logs: [
      "[15:10:04] [ONBOARD] Provider profile sync complete for Dr. J. Miller",
      "[15:10:05] [PORTAL] Credentials verified against CAQH database",
      "[15:10:07] [SCHEDULER] Practice schedule optimization run completed",
    ],
  },
  ar: {
    title: "A/R & Liquidity",
    subtitle: "Cash Flow Acceleration",
    percentageBars: [
      { label: "A/R Days Under 30", v: 94.5, status: "OPTIMAL" },
      { label: "Denial Recovery Rate", v: 85.2, status: "EXCELLENT" },
      { label: "Old Debt Liquidation", v: 78.4, status: "STABLE" },
      { label: "Payment Posting Accuracy", v: 99.9, status: "MAXIMUM" },
    ],
    chartTitle: "A/R TRANSACTIONS · 30D VOLUME",
    chartMetric: "▲ +128% CASH FLOW",
    chartData: [30, 45, 35, 60, 50, 75, 65, 80, 70, 90, 85, 75, 80, 85, 95, 90, 80, 88, 92, 94, 96, 95, 98, 100],
    chartTooltips: [
      "Day 1: $1.0M", "Day 2: $1.1M", "Day 3: $1.0M", "Day 4: $1.2M",
      "Day 5: $1.1M", "Day 6: $1.3M", "Day 7: $1.2M", "Day 8: $1.4M",
      "Day 9: $1.3M", "Day 10: $1.5M", "Day 11: $1.4M", "Day 12: $1.3M",
      "Day 13: $1.4M", "Day 14: $1.4M", "Day 15: $1.5M", "Day 16: $1.5M",
      "Day 17: $1.4M", "Day 18: $1.5M", "Day 19: $1.6M", "Day 20: $1.6M",
      "Day 21: $1.6M", "Day 22: $1.6M", "Day 23: $1.7M", "Day 24: $1.8M"
    ],
    bottomMetrics: [
      { k: "A/R Days", v: "< 28" },
      { k: "Recovered", v: "85.2%" },
      { k: "Auto-Post", v: "98.9%" },
    ],
    logs: [
      "[15:10:04] [AR-RESOLVER] Ageing claim #84102 resolved with Aetna",
      "[15:10:05] [RECONCILE] Automated payment match for $14,850 completed",
      "[15:10:07] [LIQUIDITY] Cash acceleration run deposited pending funds",
    ],
  },
  credentialing: {
    title: "Credentialing Engine",
    subtitle: "Payer Enrollment Speed",
    percentageBars: [
      { label: "Enrollment Turnaround Time", v: 95.8, status: "EXCELLENT" },
      { label: "Payer Directory Accuracy", v: 99.1, status: "OPTIMAL" },
      { label: "Re-credentialing Sync", v: 100, status: "SECURE" },
      { label: "Application Accuracy Index", v: 99.6, status: "MAXIMUM" },
    ],
    chartTitle: "APPLICATIONS PROCESSED · BY QUARTER",
    chartMetric: "▲ 500K+ APPS TOTAL",
    chartData: [45, 48, 52, 50, 55, 58, 62, 60, 65, 68, 70, 72, 75, 78, 80, 82, 85, 88, 90, 92, 95, 94, 96, 98],
    chartTooltips: [
      "Q1: 15k", "Q2: 18k", "Q3: 20k", "Q4: 22k",
      "Q5: 21k", "Q6: 24k", "Q7: 26k", "Q8: 25k",
      "Q9: 28k", "Q10: 30k", "Q11: 32k", "Q12: 31k",
      "Q13: 34k", "Q14: 35k", "Q15: 38k", "Q16: 40k",
      "Q17: 42k", "Q18: 41k", "Q19: 44k", "Q20: 46k",
      "Q21: 45k", "Q22: 48k", "Q23: 50k", "Q24: 52k"
    ],
    bottomMetrics: [
      { k: "Apps Done", v: "500K+" },
      { k: "Payer Links", v: "180+" },
      { k: "SLA Speed", v: "14 Days" },
    ],
    logs: [
      "[15:10:04] [PAYER-SYNC] Application status updated for BCBS Texas",
      "[15:10:06] [RE-CRED] Automated 90-day alert triggered for Dr. S. Patel",
      "[15:10:07] [COMPLETION] Enrollment approved, NPI linked to billing",
    ],
  },
  roi: {
    title: "Value Delivery",
    subtitle: "Return on Investment Analysis",
    percentageBars: [
      { label: "Average Client ROI Ratio", v: 98.0, status: "3.5x AVG" },
      { label: "Revenue Leakage Prevented", v: 97.4, status: "OPTIMAL" },
      { label: "Cost to Collect Reduction", v: 92.5, status: "EFFICIENT" },
      { label: "Payer Audit Defense Rating", v: 99.0, status: "SECURE" },
    ],
    chartTitle: "AVERAGE CLIENT NET MARGIN GROWTH",
    chartMetric: "▲ 3.5x NET ROI",
    chartData: [60, 62, 65, 64, 68, 70, 72, 71, 75, 78, 80, 82, 85, 87, 86, 88, 90, 92, 91, 93, 95, 96, 98, 100],
    chartTooltips: [
      "Client 1: 3.1x", "Client 2: 3.2x", "Client 3: 3.2x", "Client 4: 3.3x",
      "Client 5: 3.3x", "Client 6: 3.4x", "Client 7: 3.4x", "Client 8: 3.5x",
      "Client 9: 3.5x", "Client 10: 3.5x", "Client 11: 3.6x", "Client 12: 3.6x",
      "Client 13: 3.6x", "Client 14: 3.7x", "Client 15: 3.7x", "Client 16: 3.7x",
      "Client 17: 3.8x", "Client 18: 3.8x", "Client 19: 3.8x", "Client 20: 3.9x",
      "Client 21: 3.9x", "Client 22: 4.0x", "Client 23: 4.0x", "Client 24: 4.1x"
    ],
    bottomMetrics: [
      { k: "ROI", v: "3.5x" },
      { k: "Leakage Saved", v: "97.4%" },
      { k: "Collections", v: "+18.4%" },
    ],
    logs: [
      "[15:10:04] [ROI-TRACK] Financial review model refreshed for System West",
      "[15:10:05] [LEAKAGE] Blocked $84,200 in incorrect coding denials",
      "[15:10:07] [VALUE] Net collection improvement verified at +18.4%",
    ],
  },
};

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const [animate, setAnimate] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>("clean");

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setAnimate(true), { threshold: 0.25 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const currentTab = tabData[activeTab];
  const aboutCardRef = use3DTilt(6);

  return (
    <section id="work" className="relative py-28 overflow-hidden bg-[#063E70] text-bone border-b border-white/5">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none opacity-20 mix-blend-screen">
        <img
          src={aboutBg}
          alt="About Background"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#063E70] to-transparent"></div>
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#063E70] to-transparent"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-5">
        <SectionHead n="004" label="RCM Authority" light />

        <div className="mt-12 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[44px] sm:text-[64px] lg:text-[80px] leading-[0.92] tracking-[-0.04em] text-white">
              Governance that <span className="font-serif-i">protects.</span>
              <br />
              Systems that <span className="relative inline-block">
                optimize
                <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 300 14" fill="none">
                  <path d="M3 9 Q 80 -2 150 6 T 297 5" stroke="#1467B3" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>.
            </h2>
            <p className="mt-8 max-w-lg text-[16px] leading-relaxed text-white/80">
              QWay Healthcare is a leading AI-enabled healthcare revenue authority. We identify and prevent denial-driving errors upstream, where revenue loss actually starts, delivering structured governance and predictable outcomes.
            </p>

            {/* Bento metrics */}
            <div ref={ref} className="mt-10 grid grid-cols-6 gap-3">
              <BentoCard
                span="col-span-3"
                big="15M+"
                k="Charts coded annually"
                tone="dark"
                active={activeTab === "charts"}
                onClick={() => setActiveTab("charts")}
              />
              <BentoCard
                span="col-span-3"
                big="99.2%"
                k="Clean claim rate"
                tone="lime"
                active={activeTab === "clean"}
                onClick={() => setActiveTab("clean")}
              />
              <BentoCard
                span="col-span-2"
                big="6,000+"
                k="Providers supported"
                active={activeTab === "providers"}
                onClick={() => setActiveTab("providers")}
              />
              <BentoCard
                span="col-span-2"
                big="18B+"
                k="A/R transactions"
                active={activeTab === "ar"}
                onClick={() => setActiveTab("ar")}
              />
              <BentoCard
                span="col-span-2"
                big="500K+"
                k="Credentialing apps"
                active={activeTab === "credentialing"}
                onClick={() => setActiveTab("credentialing")}
              />
              <BentoCard
                span="col-span-3"
                big="3.5x"
                k="Average client ROI"
                tone="dark"
                active={activeTab === "roi"}
                onClick={() => setActiveTab("roi")}
              />
              
              {/* About Link Bento Card */}
              <div 
                ref={aboutCardRef}
                className="col-span-3 magnetic-card-hover relative rounded-2xl p-5 border bg-white/5 text-bone border-white/10 flex flex-col justify-between overflow-hidden cursor-pointer hover:bg-white/10 transition-colors"
                data-cursor="hover"
                onClick={() => {
                  window.location.hash = "#about";
                }}
              >
                <div>
                  <div className="font-display text-xl sm:text-2xl tracking-tight text-white font-semibold">QWay Systems</div>
                  <div className="text-[9px] font-mono uppercase tracking-[0.2em] text-white/50 mt-0.5">AI-Governed Revenue Cycle</div>
                </div>
                <p className="mt-4 text-[11px] leading-relaxed text-white/70">
                  We combine machine learning with deep regulatory expertise to audit clinical charts, automate charge entry, and fast-track appeals.
                </p>
                <div className="mt-3 flex items-center justify-between text-[8px] font-mono tracking-[0.2em] uppercase text-white/30 border-t border-white/5 pt-2">
                  <span>Corporate Profile</span>
                  <span>Read Details →</span>
                </div>
              </div>
            </div>

            <div className="mt-10 grid sm:grid-cols-2 gap-4">
              <MissionCard
                k="Our mission"
                text="To protect reimbursement integrity and stabilize cash flow for healthcare systems by embedding intelligent, predictive governance at every interface of the revenue cycle."
              />
              <MissionCard
                k="Our vision"
                text="To build the world's most transparent, compliant, and autonomous healthcare administration infrastructure, eliminating administrative waste."
              />
            </div>
          </div>

          {/* Right: Apple Studio Display Mockup with Live Dashboard */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 flex flex-col items-center">
            {/* Monitor Wrapper */}
            <div className="relative w-full max-w-[500px] sm:max-w-[550px] lg:max-w-full">
              
              {/* Live Badge sticker */}
              <div className="absolute -top-6 -left-4 z-30 sticker-pop">
                <div className="bg-[#FF6900] text-bone text-[10px] font-mono uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full -rotate-[8deg] shadow-lg" style={{ color: "#F1F1F1" }}>
                  ● LIVE NOW
                </div>
              </div>

              {/* Monitor Screen Frame (Apple Bezel Style) */}
              <div 
                className="relative rounded-[24px] bg-[#121C27] border-[12px] border-black outline outline-2 outline-gray-300/30 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.5)] overflow-hidden"
              >
                {/* Screen Content - Dashboard */}
                <div className="relative bg-[#121C27] text-bone overflow-hidden p-1 flex flex-col h-full select-none" style={{ background: "#121C27" }}>
                  
                  {/* Browser chrome inside monitor */}
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                    </div>
                    <div className="flex-1 mx-4">
                      <div className="rounded-md bg-white/5 text-[9px] font-mono text-bone/40 px-3 py-1 text-center truncate" style={{ color: "rgba(245,241,234,.4)" }}>
                        qway.live / dashboard
                      </div>
                    </div>
                    <div className="text-[9px] font-mono text-white/30">v1.42</div>
                  </div>

                  {/* Dashboard body */}
                  <div className="p-4 sm:p-5">
                    {/* Dashboard Header */}
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-[9px] font-mono uppercase tracking-[0.22em] text-[#1467B3] font-bold">{currentTab.subtitle}</div>
                        <div className="mt-1 font-display text-xl sm:text-2xl font-bold tracking-tight text-white">{currentTab.title}<span className="text-[#1467B3]">.</span></div>
                      </div>
                      <div className="relative h-12 w-12 flex-shrink-0">
                        <div className="spin-slow absolute inset-0 rounded-full" style={{ background: "conic-gradient(from 0deg, #1467B3, #FF6900, #1467B3)" }} />
                        <div className="absolute inset-[3px] rounded-full bg-[#121C27] grid place-items-center text-[#1467B3] text-sm">✦</div>
                      </div>
                    </div>

                    {/* Interactive Segments */}
                    <div className="mt-6 space-y-3.5">
                      {currentTab.percentageBars.map((b) => {
                        const totalSegments = 20;
                        const activeSegments = Math.round((b.v / 100) * totalSegments);
                        return (
                          <div
                            key={b.label}
                            className="group relative rounded-xl border border-white/5 bg-white/[0.01] p-3 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.03]"
                          >
                            <div className="flex items-center justify-between text-[11px]">
                              <div className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#1467B3] group-hover:animate-pulse" />
                                <span className="font-semibold text-white/80 group-hover:text-white transition-colors duration-300">{b.label}</span>
                              </div>
                              <div>
                                <span className="rounded bg-[#1467B3]/10 border border-[#1467B3]/20 px-2 py-0.5 font-mono text-[8px] text-[#1467B3] font-bold tracking-wider">
                                  {b.status}
                                </span>
                              </div>
                            </div>
                            
                            {/* Segmented LED Indicator */}
                            <div className="mt-2.5 flex gap-1 h-2.5 w-full items-center">
                              {Array.from({ length: totalSegments }).map((_, segIdx) => {
                                const isActive = segIdx < activeSegments;
                                return (
                                  <div
                                    key={segIdx}
                                    className={`h-full flex-1 rounded-[1px] transition-all duration-500 ease-out ${
                                      isActive && animate
                                        ? "bg-[#1467B3] shadow-[0_0_4px_rgba(20,103,179,0.3)]"
                                        : "bg-white/5"
                                    }`}
                                  />
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                  </div>
                </div>
              </div>

              {/* Apple-style Monitor Stand Neck */}
              <div 
                className="mx-auto w-12 h-20 bg-gradient-to-r from-gray-300 via-gray-100 to-gray-300 relative -mt-[2px] z-10 flex items-center justify-center"
                style={{
                  clipPath: "polygon(15% 0%, 85% 0%, 100% 100%, 0% 100%)",
                }}
              >
                {/* Signature Apple Stand Cable Routing Hole */}
                <div 
                  className="w-4 h-6 rounded-full bg-[#063E70] border border-gray-400/20 shadow-inner"
                  style={{ transform: "translateY(5px)" }}
                />
              </div>

              {/* Apple-style Monitor Stand Base */}
              <div 
                className="mx-auto w-36 h-2.5 bg-gradient-to-r from-gray-400 via-gray-100 to-gray-400 rounded-t-[4px] relative z-10"
                style={{
                  clipPath: "polygon(5% 0%, 95% 0%, 100% 100%, 0% 100%)",
                  boxShadow: "0 6px 15px rgba(0,0,0,0.4)"
                }}
              />

              {/* Floor Shadow */}
              <div className="mx-auto w-44 h-3 bg-black/40 rounded-full blur-sm -mt-0.5 opacity-70" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BentoCard({
  span, big, k, tone, wide, active, onClick
}: {
  span: string;
  big: string;
  k: string;
  tone?: "dark" | "lime";
  wide?: boolean;
  active: boolean;
  onClick: () => void;
}) {
  const isDark = tone === "dark";
  const isLime = tone === "lime";
  const tiltRef = use3DTilt(6);

  return (
    <div
      ref={tiltRef}
      onClick={onClick}
      className={`${span} magnetic-card-hover relative rounded-2xl p-5 border cursor-pointer select-none transition-all duration-300 ${
        active 
          ? "border-[#FF6900] ring-2 ring-[#FF6900]/50 shadow-[0_0_20px_rgba(255, 105, 0,0.3)] scale-[1.03]" 
          : isDark 
            ? "bg-ink text-bone border-ink hover:border-white/20" 
            : isLime 
              ? "bg-[#1467B3] text-ink border-[#1467B3] hover:brightness-110" 
              : "bg-bone text-ink border-ink/10 hover:border-[#1467B3]"
      }`}
      style={isDark && !active ? { background: "#121C27", color: "#F1F1F1", borderColor: "#121C27" } : {}}
      data-cursor="hover"
    >
      <div className={`font-display ${wide ? "text-6xl sm:text-7xl" : "text-4xl"} tracking-[-0.04em]`}>{big}</div>
      <div className={`mt-2 text-[10px] font-mono uppercase tracking-[0.2em] ${isDark ? "opacity-60" : "opacity-70"}`}>{k}</div>
      {isLime && <span className="absolute top-3 right-3 text-xl">✦</span>}
      {active && (
        <span className="absolute top-3 right-3 text-[8px] bg-[#FF6900] text-white px-1.5 py-0.5 rounded font-mono uppercase tracking-[0.1em] scale-75 origin-top-right">
          Active
        </span>
      )}
    </div>
  );
}

function MissionCard({ k, text }: { k: string; text: string }) {
  return (
    <div className="rounded-2xl border border-white/10 p-5 bg-white/[0.02] text-bone lift" style={{ background: "rgba(255,255,255,0.02)" }}>
      <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/50">[ {k} ]</div>
      <p className="mt-3 text-[14px] leading-relaxed text-white/80">{text}</p>
    </div>
  );
}

export function SectionHead({ n, label, light }: { n: string; label: string; light?: boolean }) {
  return (
    <div className={`flex items-center justify-between border-b pb-4 ${light ? "border-bone/20 text-bone" : "border-ink/15 text-ink"}`} style={light ? { borderColor: "rgba(245,241,234,.2)", color: "#F1F1F1" } : {}}>
      <div className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-[0.22em]">
        <span className={`grid place-items-center h-6 w-6 rounded-full text-[9px] ${light ? "bg-bone text-ink" : "bg-ink text-bone"}`} style={light ? { background: "#F1F1F1", color: "#121C27" } : { background: "#121C27", color: "#F1F1F1" }}>
          §
        </span>
        <span className="opacity-60">{n}</span>
        <span>/</span>
        <span>{label}</span>
      </div>
      <div className="hidden sm:flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.22em] opacity-50">
        <span>scroll</span><span>↓</span>
      </div>
    </div>
  );
}
