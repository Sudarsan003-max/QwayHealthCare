import { SectionHead } from "./About";

interface AboutPageProps {
  onBackToHome: () => void;
}

export default function AboutPage({ onBackToHome }: AboutPageProps) {
  const leadership = [
    { name: "Karthikeyan Sivasubramanian", role: "CEO & Co-Founder", initials: "KS" },
    { name: "Harish Kannan", role: "COO & Co-Founder", initials: "HK" },
    { name: "Pravin Mani", role: "CFO & Co-Founder", initials: "PM" },
    { name: "Ramesh Rao", role: "Senior Vice President", initials: "RR" },
    { name: "Satheesh Kumar", role: "Vice President", initials: "SK" },
    { name: "Shehan Wilson", role: "Vice President", initials: "SW" },
    { name: "Vidhu Kushvaha", role: "VP - Operations", initials: "VK" },
    { name: "Raul Beloff", role: "Director Of Account Management", initials: "RB" },
    { name: "Jessica Spitaleri", role: "Account Manager", initials: "JS" },
    { name: "Rachel Ilene", role: "Director – RCM Operations", initials: "RI" },
  ];

  const values = [
    {
      title: "OPERATIONAL EXCELLENCE",
      desc: "We hold ourselves to measurable standards. Every workflow, every claim, every interaction is an opportunity to raise the bar, and we take that seriously.",
    },
    {
      title: "TRANSPARENCY",
      desc: "Our clients have real-time visibility into their revenue performance. No surprises. No black boxes. Just clear data and honest communication.",
    },
    {
      title: "ACCOUNTABILITY",
      desc: "We own outcomes, not just activity. When something needs to be fixed, we fix it—and we build processes to prevent it from recurring.",
    },
  ];

  const approach = [
    {
      num: "01",
      title: "AI-ENABLED VALIDATION",
      desc: "Technology identifies denial-driving errors, documentation gaps, payer rule misalignment, and configuration variance before they affect reimbursement.",
    },
    {
      num: "02",
      title: "STRUCTURED OVERSIGHT",
      desc: "Defined thresholds are applied to denial rates, AR aging, enrollment timelines, coding variance, and electronic submission performance.",
    },
    {
      num: "03",
      title: "EXPERIENCED REVENUE EXPERTS",
      desc: "Certified coders, billing specialists, enrollment professionals, and revenue analysts interpret patterns and apply corrective action.",
    },
  ];

  return (
    <div className="min-h-screen bg-paper pt-36 pb-24 relative overflow-hidden">
      {/* Decorative Gradients */}
      <div className="pointer-events-none absolute -top-40 -right-40 h-[600px] w-[600px] blob bg-[#1467B3]/10 opacity-70 -z-0" />
      <div className="pointer-events-none absolute bottom-40 -left-32 h-[400px] w-[400px] rounded-full bg-[#FF6900]/5 blur-[100px] -z-0" />

      <div className="relative mx-auto max-w-[1400px] px-5 z-10">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-ink/50 mb-8">
          <button onClick={onBackToHome} className="hover:text-[#1467B3] transition">Home</button>
          <span>/</span>
          <span className="text-ink">About Us</span>
        </div>

        {/* Section Head */}
        <SectionHead n="005" label="Company Overview" />

        {/* Hero Section */}
        <div className="mt-12 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <h1 className="font-display text-[44px] sm:text-[64px] lg:text-[76px] leading-[0.92] tracking-[-0.04em] text-ink">
              About QWay <br />
              <span className="font-serif-i italic">Healthcare.</span>
            </h1>
            <p className="mt-4 text-[13px] font-mono uppercase tracking-[0.15em] text-[#1467B3] font-bold">
              The AI-Enabled Healthcare Revenue Authority
            </p>
          </div>
          <div className="lg:col-span-5 text-[15px] leading-relaxed text-ink/75 space-y-4 lg:pl-6">
            <p>
              Healthcare organizations operate in one of the most complex financial environments in the economy. Reimbursement rules shift. Payer requirements evolve. Documentation standards tighten. Small operational gaps can create an outsized financial impact.
            </p>
            <p>
              QWay Healthcare was founded to bring <span className="font-serif-i italic">structure, oversight, and accountability</span> to that complexity. We partner with physician groups, hospitals, Federally Qualified Health Centers, and healthcare technology companies to stabilize revenue performance across the full revenue cycle.
            </p>
          </div>
        </div>

        {/* Who We Are & Vision/Mission Cards */}
        <div className="mt-20 grid lg:grid-cols-12 gap-6">
          {/* Who We Are */}
          <div className="lg:col-span-6 rounded-3xl border border-ink/10 bg-bone p-8 sm:p-10 flex flex-col justify-between" style={{ background: "#F1F1F1" }}>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-ink/55">[ Who We Are ]</div>
              <h2 className="mt-4 font-display text-3xl font-semibold text-ink leading-tight">
                Focusing on financial stability and reimbursement predictability.
              </h2>
            </div>
            <div className="mt-8 text-[14.5px] leading-relaxed text-ink/70 space-y-4">
              <p>
                Our teams bring expertise across credentialing, coding, billing, accounts receivable management, EDI enrollment, and EHR configuration. We combine that experience with AI-driven validation and standardized processes to reduce denial rates, improve clean claim performance, and strengthen cash flow reliability.
              </p>
              <p>
                We are not built around volume processing. We are built around measurable outcomes. Clients work with QWay Healthcare when revenue volatility begins affecting forecasting accuracy, operational planning, or margin visibility.
              </p>
            </div>
          </div>

          {/* Vision & Mission Cards */}
          <div className="lg:col-span-6 grid sm:grid-cols-1 gap-6">
            {/* Vision */}
            <div className="rounded-3xl bg-[#1467B3] text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute top-4 right-4 text-white/10 group-hover:text-white/20 text-8xl font-display transition pointer-events-none">V</div>
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/70">[ Our Vision ]</div>
                <h3 className="mt-4 font-display text-2xl font-bold">To be the leading AI-enabled revenue authority.</h3>
              </div>
              <p className="mt-6 text-[14.5px] leading-relaxed text-white/90">
                For healthcare organizations in the United States, setting the standard for transparency, accountability, and predictable reimbursement performance. We envision a healthcare ecosystem where revenue operations are structured, measurable, and trusted.
              </p>
            </div>

            {/* Mission */}
            <div className="rounded-3xl bg-ink text-bone p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden group" style={{ background: "#121C27" }}>
              <div className="absolute top-4 right-4 text-white/5 group-hover:text-white/10 text-8xl font-display transition pointer-events-none">M</div>
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-bone/50">[ Our Mission ]</div>
                <h3 className="mt-4 font-display text-2xl font-bold">To deliver financial stability and revenue predictability.</h3>
              </div>
              <p className="mt-6 text-[14.5px] leading-relaxed text-bone/80">
                Through disciplined revenue cycle management, AI-enabled validation, and accountable operational oversight. We believe providers should be paid accurately, on time, and with clarity around performance.
              </p>
            </div>
          </div>
        </div>

        {/* Our Approach Section */}
        <div className="mt-28 border-t border-ink/10 pt-20">
          <SectionHead n="006" label="Methodology" />
          
          <div className="mt-12 text-center lg:text-left">
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-ink">Our Approach</h2>
            <p className="mt-3 text-[14px] font-mono uppercase tracking-[0.15em] text-[#1467B3] font-bold">
              QWay Healthcare integrates three components across every engagement:
            </p>
          </div>

          {/* 3 Column Grid */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {approach.map((item) => (
              <div
                key={item.num}
                className="group relative rounded-2xl bg-bone border border-ink/10 p-8 flex flex-col justify-between h-80 lift"
                style={{ background: "#F1F1F1" }}
              >
                <div>
                  <div className="flex items-center justify-between border-b border-ink/5 pb-4">
                    <span className="font-mono text-xs text-[#1467B3] font-bold">{item.num}</span>
                    <span className="text-[8px] font-mono text-ink/40 uppercase tracking-widest">Approach Domain</span>
                  </div>
                  <h3 className="mt-6 font-display text-lg font-bold text-ink group-hover:text-[#1467B3] transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-ink/65">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Strip */}
          <div className="mt-8 rounded-2xl border border-[#1467B3]/15 bg-[#1467B3]/[0.02] p-5 text-center">
            <p className="text-[12px] font-mono tracking-[0.2em] uppercase text-[#1467B3] font-bold">
              ✦ These components operate together to reduce variance and stabilize cash flow. ✦
            </p>
          </div>
        </div>

        {/* Our Values Section */}
        <div className="mt-28 border-t border-ink/10 pt-20">
          <SectionHead n="007" label="Core Values" />
          
          <div className="mt-12 text-center">
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-ink">Our Values</h2>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl border border-ink/15 p-6 bg-bone-2/20 hover:border-[#1467B3]/30 lift transition duration-300"
                style={{ background: "rgba(235,229,218,.2)" }}
              >
                <div className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#1467B3] font-bold">[ Standard ]</div>
                <h3 className="mt-4 font-display text-xl font-bold text-ink">{v.title}</h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-ink/75">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Diversity & Sustainability Split Grid */}
        <div className="mt-28 border-t border-ink/10 pt-20 grid lg:grid-cols-12 gap-8">
          {/* DEI */}
          <div className="lg:col-span-7 rounded-3xl border border-ink/10 bg-bone p-8 sm:p-10 flex flex-col justify-between" style={{ background: "#F1F1F1" }}>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#FF6900] font-bold">[ Corporate Culture ]</div>
              <h2 className="mt-4 font-display text-3xl font-bold text-ink leading-tight">
                Diversity, Equity, and Inclusion
              </h2>
              <p className="mt-2 text-xs font-mono opacity-50 uppercase tracking-widest">
                Individuality respected. Belonging is built in.
              </p>
              
              <div className="mt-6 text-[14px] leading-relaxed text-ink/75 space-y-4">
                <p>
                  At QWay Healthcare, we believe the best outcomes come from teams where every person feels seen, valued, and empowered to contribute fully.
                </p>
                <p>
                  We are a people-centered organization. Our teams span geographies, backgrounds, identities, and disciplines. That breadth is intentional. When different perspectives come together around a shared purpose, innovation follows, and so do better results for our clients.
                </p>
              </div>
            </div>

            <div className="mt-8 border-t border-ink/5 pt-6">
              <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-[#1467B3] font-bold mb-4">Our Commitments:</div>
              <ul className="space-y-3">
                {[
                  "Every voice is heard, without exception – across roles, teams, and levels of leadership.",
                  "Fair opportunity is championed consistently, not selectively.",
                  "A culture of mutual respect, curiosity, and continuous learning is actively maintained."
                ].map((c, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-[13.5px] leading-relaxed text-ink/80">
                    <span className="grid place-items-center h-5 w-5 rounded-full bg-[#1467B3]/10 text-[#1467B3] text-xs shrink-0 mt-0.5">✓</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[13px] italic text-ink/60">
                Our values extend beyond our walls – into the communities we work in and the healthcare systems we serve. Diversity is a continuous practice. One we pursue with intention, humility, and care. Because a better workplace and a better healthcare system are built the same way: by ensuring every person has what they need to thrive.
              </p>
            </div>
          </div>

          {/* Sustainability */}
          <div className="lg:col-span-5 rounded-3xl bg-ink text-bone p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden" style={{ background: "#121C27" }}>
            <div className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-[#FF6900]/10 blur-3xl" />
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#FF6900] font-bold">[ ESG Responsibility ]</div>
              <h2 className="mt-4 font-display text-3xl font-bold text-bone leading-tight">
                Sustainability and Community Engagement
              </h2>
              <p className="mt-2 text-xs font-mono opacity-50 uppercase tracking-widest text-bone/60">
                Creating healthier systems starts with caring for the world we work in.
              </p>
              
              <div className="mt-8 text-[14px] leading-relaxed text-bone/70 space-y-4">
                <p>
                  At QWay Healthcare, we believe the organizations building healthier revenue systems have a responsibility to build a healthier world. That belief shapes how we operate internally and externally.
                </p>
                <p>
                  We are committed to sustainable practices that reduce our environmental footprint across our operations and partnerships. We invest in the communities where our teams live and work, supporting initiatives that promote equity, wellness, and opportunity. And we hold ourselves accountable to long-term impact.
                </p>
              </div>
            </div>
            <div className="mt-12 border-t border-white/5 pt-6 text-[9px] font-mono uppercase tracking-wider text-bone/45">
              QWay Healthcare ESG Program © 2026
            </div>
          </div>
        </div>

        {/* Leadership Team Grid */}
        <div className="mt-28 border-t border-ink/10 pt-20">
          <SectionHead n="008" label="Executive Board" />

          <div className="mt-12 text-center max-w-2xl mx-auto">
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-ink">Leadership</h2>
            <p className="mt-3 text-xs font-mono uppercase tracking-[0.15em] text-[#1467B3] font-bold">
              Visionaries steering QWay Healthcare into the future.
            </p>
            <p className="mt-4 text-[14px] leading-relaxed text-ink/65">
              Our leadership team brings together deep expertise in revenue cycle management, healthcare technology, operations, and client success.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-10 gap-x-6">
            {leadership.map((leader) => (
              <div key={leader.name} className="group text-center">
                {/* Stylized Abstract Technology Vector Avatar */}
                <div className="relative mx-auto h-28 w-28 rounded-full overflow-hidden border border-ink/10 bg-[#121C27] shadow-sm flex items-center justify-center transition-all duration-500 group-hover:scale-105 group-hover:border-[#1467B3]/30 group-hover:shadow-[0_0_20px_rgba(20, 103, 179,0.25)]">
                  {/* Decorative internal lines */}
                  <svg className="absolute inset-0 h-full w-full opacity-10 group-hover:opacity-20 transition-opacity" viewBox="0 0 100 100" fill="none">
                    <circle cx="50" cy="50" r="40" stroke="white" strokeWidth="0.5" />
                    <line x1="10" y1="50" x2="90" y2="50" stroke="white" strokeWidth="0.5" />
                    <line x1="50" y1="10" x2="50" y2="90" stroke="white" strokeWidth="0.5" />
                  </svg>
                  
                  {/* Glowing background halo */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#1467B3]/5 via-transparent to-[#FF6900]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Initials */}
                  <span className="relative font-display text-2xl font-bold tracking-tight text-[#1467B3] group-hover:text-[#FF6900] transition-colors duration-300">
                    {leader.initials}
                  </span>
                </div>
                
                <h3 className="mt-5 font-display text-[15px] font-bold text-ink leading-tight">
                  {leader.name}
                </h3>
                <p className="mt-1 text-[10px] font-mono uppercase tracking-[0.15em] text-ink/50 group-hover:text-[#1467B3] transition-colors">
                  {leader.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
