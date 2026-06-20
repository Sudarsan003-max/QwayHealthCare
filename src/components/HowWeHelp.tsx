import { SectionHead } from "./About";
import revenueVisibilityImg from "./revenue_visibility.png";
import denialPreventionImg from "./denial_prevention.png";
import cashAccelerationImg from "./cash_acceleration.png";
import howWeHelpBg from "./how_we_help_bg.png";
import ScrollRevealParagraph from "./ScrollRevealParagraph";
import use3DTilt from "../utils/use3DTilt";

export default function HowWeHelp() {
  const cards = [
    {
      title: "REVENUE VISIBILITY & CONTROL",
      text: "Gain immediate clarity across denial drivers, clean claim rates, backlogs, and cash flow so leadership knows exactly where risk lives.",
      img: revenueVisibilityImg,
    },
    {
      title: "AI-GUIDED DENIAL PREVENTION",
      text: "Prevent denial-driving errors before submission with AI trained on deep revenue cycle expertise – not generic automation.",
      img: denialPreventionImg,
    },
    {
      title: "CASH ACCELERATION & BACKLOG REDUCTION",
      text: "Prioritize high-impact actions that unlock trapped revenue, reduce backlog exposure, and speed reimbursement.",
      img: cashAccelerationImg,
    },
  ];

  return (
    <section id="how-we-help" className="relative py-24 overflow-hidden bg-[#1467B3]/8 border-b border-ink/10">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none opacity-40 mix-blend-multiply">
        <img
          src={howWeHelpBg}
          alt="How We Help Background"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#eaf4fc]/10 to-transparent"></div>
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#eaf4fc]/10 to-transparent"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-5">
        <SectionHead n="002" label="How We Help" />

        {/* Intro Grid */}
        <div className="mt-12 grid lg:grid-cols-12 gap-10 items-start reveal">
          <div className="lg:col-span-5">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#1467B3] block mb-3">
              [ Revenue Governance ]
            </span>
            <h2 className="font-display text-[36px] sm:text-[48px] lg:text-[56px] font-semibold leading-[1.0] tracking-[-0.03em] text-ink uppercase">
              Measurable Revenue Control <br />
              <span className="font-serif-i normal-case font-normal text-[#FF6900]">without</span> Operational Overload
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-6 text-[15px] sm:text-[16px] leading-[1.6] text-ink/75 lg:pl-10">
            <ScrollRevealParagraph text="Most revenue cycle solutions are designed to **process volume after problems occur.**" />
            <ScrollRevealParagraph
              className="border-l-2 border-[#1467B3] pl-4 italic text-ink/75"
              text="QWay is designed to **govern revenue performance before problems occur.**"
            />
            <ScrollRevealParagraph text="QWay Healthcare is a unified, AI-enabled revenue system designed to deliver predictable outcomes. Our AI is trained on deep revenue cycle expertise, not generic automation. It identifies and prevents denial-driving errors upstream, where revenue loss actually starts." />
            <ScrollRevealParagraph
              className="font-serif-i text-lg text-ink font-medium"
              text="That's why outcomes change quickly."
            />
          </div>
        </div>

        {/* Cards Row */}
        <div className="mt-16 grid md:grid-cols-3 gap-6 reveal-stagger">
          {cards.map((c, i) => (
            <HowWeHelpCard key={i} c={c} i={i} />
          ))}
        </div>

        {/* View Services Button */}
        <div className="mt-12 text-center reveal">
          <a
            href="#services"
            className="group relative inline-flex items-center gap-3 rounded-full bg-[#121C27] text-bone pl-6 pr-2 py-2.5 text-[13px] font-medium overflow-hidden hover:bg-[#1467B3] transition-colors"
            style={{ color: "#F1F1F1" }}
          >
            <span className="relative z-10">VIEW SERVICES</span>
            <span className="relative z-10 grid place-items-center h-9 w-9 rounded-full bg-[#1467B3] text-[#121C27] group-hover:bg-bone transition-transform group-hover:rotate-45">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
          </a>
        </div>

        {/* Trust Badges Row */}
        <div className="mt-24 pt-10 border-t border-ink/10">
          <div className="text-center mb-10">
            <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-ink/40">
              [ Enterprise Compliance & Governance standards ]
            </span>
          </div>
          
          <div className="flex flex-wrap justify-center items-center gap-10 sm:gap-16 max-w-7xl mx-auto opacity-80 hover:opacity-100 transition-opacity duration-300">
            {/* ISO 9001:2015 */}
            <svg width="110" height="110" viewBox="0 0 100 100" className="hover:scale-105 transition-transform duration-300">
              <circle cx="50" cy="50" r="46" fill="none" stroke="#1467B3" strokeWidth="2.5" />
              <circle cx="50" cy="50" r="42" fill="none" stroke="#1467B3" strokeWidth="1" strokeDasharray="3 2" />
              <text x="50" y="32" className="font-display font-bold text-[8px] tracking-[0.2em] fill-ink/65 text-center" dominantBaseline="middle" textAnchor="middle">CERTIFIED</text>
              <text x="50" y="47" className="font-display font-black text-[16px] tracking-tighter fill-[#1467B3] text-center" dominantBaseline="middle" textAnchor="middle">ISO</text>
              <text x="50" y="62" className="font-mono font-bold text-[7px] tracking-wider fill-ink text-center" dominantBaseline="middle" textAnchor="middle">9001:2015</text>
              <text x="50" y="73" className="font-display font-semibold text-[7px] tracking-[0.15em] fill-ink/65 text-center" dominantBaseline="middle" textAnchor="middle">COMPANY</text>
            </svg>

            {/* HIPAA COMPLIANT */}
            <svg width="220" height="88" viewBox="0 0 200 80" className="hover:scale-105 transition-transform duration-300">
              <g transform="translate(5, 5)">
                <path d="M 0,15 C 0,5 20,0 35,0 C 50,0 70,5 70,15 C 70,45 35,65 35,70 C 35,65 0,45 0,15 Z" fill="#1467B3" />
                <line x1="35" y1="16" x2="35" y2="54" stroke="#F1F1F1" strokeWidth="3" strokeLinecap="round"/>
                <path d="M23,24 C28,21 33,24 35,27 C37,24 42,21 47,24 C45,27 41,27 35,30 C29,27 25,27 23,24 Z" fill="#F1F1F1"/>
                <path d="M27,33 C33,33 37,39 35,44 C33,49 27,51 35,52" fill="none" stroke="#F1F1F1" strokeWidth="2.5" strokeLinecap="round"/>
                <path d="M43,33 C37,33 33,39 35,44 C37,49 43,51 35,52" fill="none" stroke="#F1F1F1" strokeWidth="2.5" strokeLinecap="round"/>
              </g>
              <rect x="85" y="15" width="110" height="48" rx="8" fill="#1467B3" />
              <text x="140" y="34" className="font-display font-black text-[14px] tracking-widest text-center" dominantBaseline="middle" textAnchor="middle" style={{ fill: "#F1F1F1" }}>HIPAA</text>
              <text x="140" y="49" className="font-mono text-[7px] tracking-[0.2em] text-center" dominantBaseline="middle" textAnchor="middle" style={{ fill: "#F1F1F1" }}>COMPLIANT</text>
            </svg>

            {/* ISO 27001:2022 */}
            <svg width="110" height="110" viewBox="0 0 100 100" className="hover:scale-105 transition-transform duration-300">
              <circle cx="50" cy="50" r="46" fill="none" stroke="#1467B3" strokeWidth="2.5" />
              <circle cx="50" cy="50" r="42" fill="none" stroke="#1467B3" strokeWidth="1" strokeDasharray="3 2" />
              <text x="50" y="32" className="font-display font-bold text-[8px] tracking-[0.2em] fill-ink/65 text-center" dominantBaseline="middle" textAnchor="middle">CERTIFIED</text>
              <text x="50" y="47" className="font-display font-black text-[16px] tracking-tighter fill-[#1467B3] text-center" dominantBaseline="middle" textAnchor="middle">ISO</text>
              <text x="50" y="62" className="font-mono font-bold text-[7px] tracking-wider fill-ink text-center" dominantBaseline="middle" textAnchor="middle">27001:2022</text>
              <text x="50" y="73" className="font-display font-semibold text-[7px] tracking-[0.15em] fill-ink/65 text-center" dominantBaseline="middle" textAnchor="middle">COMPANY</text>
            </svg>

            {/* SOC 2 TYPE II */}
            <svg width="220" height="88" viewBox="0 0 200 80" className="hover:scale-105 transition-transform duration-300">
              <g transform="translate(10, 10)">
                <circle cx="30" cy="30" r="28" fill="none" stroke="#121C27" strokeWidth="2"/>
                <path d="M 2,30 A 28,28 0 0,1 58,30 Z" fill="#1467B3" />
                <path d="M 58,30 A 28,28 0 0,1 2,30 Z" fill="#121C27" />
                <line x1="2" y1="30" x2="58" y2="30" stroke="#F1F1F1" strokeWidth="2"/>
                <text x="30" y="19" className="font-display font-black text-[8px] tracking-wider text-center" dominantBaseline="middle" textAnchor="middle" style={{ fill: "#F1F1F1" }}>AICPA</text>
                <text x="30" y="42" className="font-display font-black text-[10px] tracking-widest text-center" dominantBaseline="middle" textAnchor="middle" style={{ fill: "#F1F1F1" }}>SOC</text>
              </g>
              <text x="90" y="27" className="font-display font-bold text-[18px] fill-ink">SOC 2</text>
              <text x="90" y="46" className="font-display font-bold text-[15px] fill-ink/65">TYPE II</text>
              <line x1="90" y1="54" x2="180" y2="54" stroke="#1467B3" strokeWidth="2"/>
              <text x="90" y="66" className="font-mono text-[8px] tracking-[0.25em] fill-[#1467B3] font-semibold">CERTIFIED</text>
            </svg>

            {/* HBMA CHBME */}
            <svg width="220" height="88" viewBox="0 0 200 80" className="hover:scale-105 transition-transform duration-300">
              <g transform="translate(10, 10)">
                <circle cx="30" cy="30" r="28" fill="none" stroke="#1467B3" strokeWidth="2.5"/>
                <circle cx="30" cy="30" r="24" fill="none" stroke="#1467B3" strokeWidth="1" strokeDasharray="2 1"/>
                <text x="30" y="26" className="font-display font-black text-[11px] tracking-tight fill-[#1467B3] text-center" dominantBaseline="middle" textAnchor="middle">HBMA</text>
                <text x="30" y="38" className="font-mono text-[5px] tracking-[0.1em] fill-ink/70 text-center" dominantBaseline="middle" textAnchor="middle">CERTIFIED</text>
              </g>
              <text x="90" y="27" className="font-display font-bold text-[18px] fill-ink">CHBME</text>
              <text x="90" y="46" className="font-display font-bold text-[14px] fill-ink/65">CERTIFIED</text>
              <line x1="90" y1="54" x2="180" y2="54" stroke="#1467B3" strokeWidth="2"/>
              <text x="90" y="66" className="font-mono text-[7px] tracking-[0.18em] fill-[#1467B3] font-semibold">EXCELLENCE IN RCM</text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowWeHelpCard({ c, i }: { c: { title: string; text: string; img: string }; i: number }) {
  const cardRef = use3DTilt(6);
  return (
    <div
      ref={cardRef}
      className="magnetic-card-hover group relative rounded-[24px] border border-ink/10 bg-bone overflow-hidden flex flex-col justify-between"
    >
      {/* Image Container */}
      <div className="aspect-[4/3] w-full overflow-hidden bg-bone-2/30 relative border-b border-ink/5">
        <img
          src={c.img}
          alt={c.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-4 left-4 z-10">
          <span className="inline-grid place-items-center h-8 w-8 rounded-full bg-[#121C27] text-[#F1F1F1] font-mono text-[11px] border border-white/10">
            {`0${i + 1}`}
          </span>
        </div>
      </div>

      {/* Text Content */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-display text-[16px] sm:text-[18px] font-semibold tracking-tight text-ink uppercase mb-3">
            {c.title}
          </h3>
          <p className="text-[13px] sm:text-[14px] leading-relaxed text-ink/70">
            {c.text}
          </p>
        </div>
        <div className="mt-6 pt-4 border-t border-ink/5 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] opacity-40 group-hover:opacity-80 transition-opacity">
          <span>Explore Capabilities</span>
          <span>→</span>
        </div>
      </div>
    </div>
  );
}
