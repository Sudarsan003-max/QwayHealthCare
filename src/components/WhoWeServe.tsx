import { SectionHead } from "./About";
import hospitalsHealthSystemsImg from "./hospitals_health_systems.png";
import physicianGroupsImg from "./physician_groups.png";
import medicalBillingRcmImg from "./medical_billing_rcm.png";
import ehrTechCompaniesImg from "./ehr_tech_companies.png";
import ScrollRevealParagraph from "./ScrollRevealParagraph";
import use3DTilt from "../utils/use3DTilt";

export default function WhoWeServe() {
  const cards = [
    {
      title: "HOSPITALS AND HEALTH SYSTEMS",
      text: "Organizations managing complex payer environments, compliance requirements, and margin pressure where revenue predictability is essential.",
      img: hospitalsHealthSystemsImg,
    },
    {
      title: "PHYSICIAN GROUPS AND MEDICAL PRACTICES",
      text: "Practices seeking faster reimbursement, improved coding accuracy, and reduced administrative burden without increasing overhead.",
      img: physicianGroupsImg,
    },
    {
      title: "MEDICAL BILLING AND RCM ORGANIZATIONS",
      text: "Companies that partner with QWay Healthcare to reduce denials, streamline workflows, and improve outcomes for their provider clients through AI-enabled revenue governance.",
      img: medicalBillingRcmImg,
    },
    {
      title: "EHR AND HEALTHCARE TECHNOLOGY COMPANIES",
      text: "Technology providers that integrate QWay Healthcare's expertise to strengthen revenue performance, enhance client outcomes, and extend the value of their platforms.",
      img: ehrTechCompaniesImg,
    },
  ];

  return (
    <section id="who-we-serve" className="relative py-24 overflow-hidden bg-paper border-b border-ink/10">
      <div className="relative z-10 mx-auto max-w-[1400px] px-5">
        <SectionHead n="003" label="Who We Serve" />

        {/* Intro Layout */}
        <div className="mt-12 grid lg:grid-cols-12 gap-10 items-start reveal">
          <div className="lg:col-span-5">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#1467B3] block mb-3">
              [ Market Segments ]
            </span>
            <h2 className="font-display text-[36px] sm:text-[46px] lg:text-[52px] font-semibold leading-[1.05] tracking-[-0.03em] text-ink uppercase">
              FOR HEALTHCARE ORGANIZATIONS WHERE REVENUE PERFORMANCE IS <span className="font-serif-i normal-case font-normal text-[#1467B3]">MISSION-CRITICAL</span>
            </h2>
          </div>
          <div className="lg:col-span-7 text-[15px] sm:text-[16px] leading-[1.65] text-ink/75 lg:pl-10">
            <ScrollRevealParagraph text="QWay Healthcare works with healthcare organizations where revenue performance directly impacts leadership decisions, operational stability, and long-term growth. These organizations operate in complex environments with multiple payers, evolving regulations, and rising denial pressure, where even small breakdowns in the revenue cycle create outsized financial risk." />
            <ScrollRevealParagraph className="mt-4" text="We support senior leaders who are accountable for outcomes, not activity, including CFOs, COOs, Revenue Cycle Directors, and Billing and Coding leaders who need revenue to behave predictably without adding headcount or operational complexity." />
          </div>
        </div>

        {/* 4 Cards Grid */}
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6 reveal-stagger">
          {cards.map((c, i) => (
            <WhoWeServeCard key={i} c={c} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function WhoWeServeCard({ c, i }: { c: { title: string; text: string; img: string }; i: number }) {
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
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-display text-[14px] sm:text-[15px] font-semibold tracking-tight text-ink uppercase mb-2">
            {c.title}
          </h3>
          <p className="text-[12px] sm:text-[13px] leading-relaxed text-ink/65">
            {c.text}
          </p>
        </div>
        <div className="mt-6 pt-3 border-t border-ink/5 flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.2em] opacity-40 group-hover:opacity-80 transition-opacity">
          <span>View Solutions</span>
          <span>→</span>
        </div>
      </div>
    </div>
  );
}
