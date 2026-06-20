import { SectionHead } from "./About";
import testimonialsBg from "./testimonials_bg.png";

const items = [
  {
    quote: "As a pediatrician, I was having a lot of trouble with insurance denials and spending a lot of energy figuring out why my claims were being denied. I decided to try QWay Healthcare for my medical billing services, and I’m so glad I did! They have helped me to reduce my denial rates by over 50%. I would recommend QWay Healthcare to any physician who is struggling with denials.",
    name: "Dr. Sarah Miller",
    role: "Pediatrician · Pediatric Partners",
    initials: "SM",
    tag: "Denials Reduced",
    metric: "-50%",
  },
  {
    quote: "We have been struggling with our payment collection rates in our radiology billing. We were losing a lot of money on unpaid accounts and were recommended by QWay Healthcare for our payment collection services. QWay Healthcare helped us to improve our collection rates by over 20%, resulting in clearing our revenue funnel.",
    name: "Michael Vance",
    role: "Director · Metro Radiology Group",
    initials: "MV",
    tag: "Collections Growth",
    metric: "+20%",
  },
  {
    quote: "QWay Healthcare's AI-enabled revenue cycle system has given us measurable control over our billing operations. Our clean claim rate is up, coding errors are down, and our cash flow is completely stable.",
    name: "Elena Rostova",
    role: "Billing Lead · United Health Network",
    initials: "ER",
    tag: "Clean Claim Rate",
    metric: "99.2%",
  },
];

export default function Testimonials() {
  return (
    <section id="results" className="relative py-28 bg-[#1467B3]/5 overflow-hidden">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none opacity-40 mix-blend-multiply">
        <img
          src={testimonialsBg}
          alt="Testimonials Background"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#ecf4fa]/10 to-transparent"></div>
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#ecf4fa]/10 to-transparent"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-5">
        <SectionHead n="008" label="The receipts" />

        <div className="mt-12 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[44px] sm:text-[64px] lg:text-[80px] leading-[0.92] tracking-[-0.04em] text-ink">
              Outcomes from <span className="font-serif-i">healthcare</span>
              <br />
              leaders we support.
            </h2>
          </div>
          <p className="lg:col-span-5 text-[15px] leading-relaxed text-ink/70 max-w-md lg:ml-auto">
            Measurable results across practices and specialties. Our AI‑enabled controls deliver immediate performance gains and long‑term revenue stability.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-5">
          {items.map((t, i) => (
            <figure
              key={t.name}
              className={`group relative rounded-[28px] p-7 lg:p-8 lift overflow-hidden ${
                i === 1 ? "bg-[#1467B3] text-white" : "bg-white border border-ink/5 shadow-sm"
              }`}
              style={i === 1 ? {} : { background: "#ffffff" }}
            >
              <div className="flex items-center justify-between">
                <div className={`flex text-[14px] ${i === 1 ? "text-white" : "text-ink"}`}>★★★★★</div>
                <span className={`text-[10px] font-mono uppercase tracking-[0.22em] px-2.5 py-1 rounded-full ${i === 1 ? "bg-ink text-bone" : "bg-ink/5 text-ink/70"}`} style={i === 1 ? { background: "#121C27", color: "#F1F1F1" } : {}}>
                  {t.tag}
                </span>
              </div>

              <div className="mt-5 font-display text-6xl leading-none opacity-20">"</div>
              <blockquote className={`mt-2 text-[15.5px] leading-[1.55] ${i === 1 ? "text-white/85" : "text-ink/85"}`}>
                {t.quote}
              </blockquote>

              <div className={`mt-8 flex items-end justify-between gap-3 pt-5 border-t ${i === 1 ? "border-white/20" : "border-ink/15"}`}>
                <figcaption className="flex items-center gap-3">
                  <span className={`grid place-items-center h-11 w-11 rounded-full font-semibold text-[12px] ${i === 1 ? "bg-ink text-[#1467B3]" : "bg-ink text-bone"}`} style={{ background: "#121C27", color: i === 1 ? "#1467B3" : "#F1F1F1" }}>
                    {t.initials}
                  </span>
                  <div>
                    <div className="text-[13.5px] font-medium">{t.name}</div>
                    <div className="text-[11px] opacity-60">{t.role}</div>
                  </div>
                </figcaption>
                <div className="text-right">
                  <div className="font-display text-3xl tracking-[-0.03em]">{t.metric}</div>
                </div>
              </div>
            </figure>
          ))}
        </div>

        {/* Stats strip */}
        <div className="mt-12 rounded-3xl bg-ink text-bone p-8 grid grid-cols-2 md:grid-cols-4 gap-6" style={{ background: "#121C27", color: "#F1F1F1" }}>
          {[
            { n: "6,000+", k: "Providers supported" },
            { n: "99.2%", k: "Clean claim rate" },
            { n: "15M+", k: "Charts coded annually" },
            { n: "18B+", k: "A/R transactions" },
          ].map((s) => (
            <div key={s.k}>
              <div className="font-display text-3xl sm:text-4xl tracking-[-0.04em]">{s.n}</div>
              <div className="mt-2 text-[10px] font-mono uppercase tracking-[0.22em] opacity-60">{s.k}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
