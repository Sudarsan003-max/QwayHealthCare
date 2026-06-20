import { useEffect, useRef, useState } from "react";

function useCount(target: number, duration = 1800, start = false) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start]);
  return v;
}

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold: 0.1 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  // Animating the short form metrics
  const chartsCount = useCount(15, 1800, inView);
  const arCount = useCount(180, 2000, inView);
  const credentialingCount = useCount(500, 1800, inView);
  const providersCount = useCount(6, 1800, inView);

  return (
    <section id="top" ref={ref} className="relative pt-36 pb-0 overflow-hidden bg-paper">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -top-20 -right-40 h-[560px] w-[560px] blob bg-[#1467B3] opacity-90 -z-0 parallax-blob" />
      <div className="pointer-events-none absolute top-40 -left-32 h-[360px] w-[360px] rounded-full bg-[#FF6900]/30 blur-[80px] -z-0 parallax-blob" />

      <div className="relative mx-auto max-w-[1400px] px-5">
        {/* Top meta strip */}
        <div className="flex items-center text-[10px] font-mono uppercase tracking-[0.22em] text-ink/60 mb-12">
          <div className="flex items-center gap-3">
            <span>[ COMPLIANCE · HIPAA ]</span>
            <span className="hidden sm:inline opacity-50">/</span>
            <span className="hidden sm:inline">AI‑Governed Revenue Cycle Management</span>
          </div>
        </div>

        {/* Centered Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto text-center mt-6 mb-16 px-4">

          {/* Subtitle */}
          <div className="reveal">
            <span className="inline-block text-[11px] sm:text-[12px] font-mono uppercase tracking-[0.3em] text-[#1467B3] font-bold mb-6">
              FEWER DENIALS. FASTER REIMBURSEMENT. PREDICTABLE CASH FLOW.
            </span>
          </div>

          {/* Title */}
          <h1 className="font-display font-bold leading-[1.0] tracking-[-0.04em] text-ink uppercase text-[38px] sm:text-[56px] lg:text-[76px] reveal">
            AI-Driven Revenue Governance <br />
            Built for <span className="font-serif-i normal-case font-normal text-[#FF6900]">Healthcare Complexity</span>
          </h1>

          {/* Body Copy */}
          <div className="mt-8 space-y-4 max-w-3xl mx-auto text-[16px] sm:text-[18px] leading-relaxed text-ink/75 reveal">
            <p>
              QWay Healthcare is the leading AI-enabled healthcare revenue authority for organizations 
              dealing with constant unpredictability.
            </p>
            <p>
              We prevent denial-driving errors before claims are submitted, increase clean claim rates, 
              accelerate reimbursement, and stabilize cash flow — without adding headcount.
            </p>
            <p className="font-serif-i text-xl sm:text-2xl text-ink mt-6 font-semibold normal-case">
              The result: <span className="text-[#1467B3]">measurable control</span> instead of constant reaction.
            </p>
          </div>

          {/* Request consultation button */}
          <div className="mt-10 reveal">
            <a
              href="#contact"
              className="group relative inline-flex items-center gap-3 rounded-full bg-[#121C27] text-bone pl-6 pr-2 py-2.5 text-[13px] font-semibold overflow-hidden hover:bg-[#1467B3] transition-colors"
              style={{ color: "#F1F1F1" }}
            >
              <span className="relative z-10">REQUEST A CONSULTATION</span>
              <span className="relative z-10 grid place-items-center h-9 w-9 rounded-full bg-[#1467B3] text-[#121C27] group-hover:bg-bone transition-transform group-hover:rotate-45">
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Full-width Stats row bar matching the image details (white background bar) */}
      <div className="relative mt-20 border-t border-ink/15 bg-white py-12 px-5 shadow-[0_-10px_45px_rgba(10,10,10,0.03)] reveal">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 lg:divide-x divide-ink/10">
            {/* Stat 1 */}
            <div className="flex flex-col items-center justify-center p-4">
              <span className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#1467B3]">
                {chartsCount}M+
              </span>
              <span className="mt-3 text-[10px] font-mono uppercase tracking-[0.2em] text-ink/60 text-center">
                Charts Coded Annually
              </span>
            </div>

            {/* Stat 2 */}
            <div className="flex flex-col items-center justify-center p-4 pt-8 sm:pt-4">
              <span className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#1467B3]">
                {arCount}B+
              </span>
              <span className="mt-3 text-[10px] font-mono uppercase tracking-[0.2em] text-ink/60 text-center">
                A/R Transactions Annually
              </span>
            </div>

            {/* Stat 3 */}
            <div className="flex flex-col items-center justify-center p-4 pt-8 sm:pt-4">
              <span className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#1467B3]">
                {credentialingCount}K+
              </span>
              <span className="mt-3 text-[10px] font-mono uppercase tracking-[0.2em] text-ink/60 text-center">
                Credentialing Applications Submitted
              </span>
            </div>

            {/* Stat 4 */}
            <div className="flex flex-col items-center justify-center p-4 pt-8 sm:pt-4">
              <span className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#1467B3]">
                {providersCount}K+
              </span>
              <span className="mt-3 text-[10px] font-mono uppercase tracking-[0.2em] text-ink/60 text-center">
                Providers Supported
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee strip below the stats bar */}
      <div className="relative border-y border-ink/15 bg-bone overflow-hidden">
        <div className="marquee-track inline-flex whitespace-nowrap py-5">
          {[...Array(2)].map((_, j) => (
            <div key={j} className="inline-flex items-center gap-10 pr-10">
              {["Credentialing", "Medical Coding Services", "Physician Billing Services", "EDI Enrollment", "EHR Support", "Denial Management", "Old A/R Recovery", "Clean Claim Governance"].map((t, i) => (
                <span key={`${j}-${i}`} className="inline-flex items-center gap-6">
                  <span className="font-display text-[28px] sm:text-[36px] tracking-tight text-ink">{t}</span>
                  <span className="text-[#1467B3] text-2xl">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
