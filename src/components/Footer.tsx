import footerBg from "./qway_footer_bg.png";
import logo from "./logo.png";

export default function Footer() {
  return (
    <footer className="relative bg-ink text-bone pt-20 pb-8 overflow-hidden" style={{ background: "#121C27", color: "#F1F1F1" }}>
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <img
          src={footerBg}
          alt="Footer Background"
          className="w-full h-full object-cover object-center"
        />
        {/* Subtle top/bottom gradients to transition with adjacent dark sections */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#121C27] to-transparent"></div>
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#121C27] to-transparent"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-5">
        {/* Big wordmark */}
        <div className="border-y border-white/10 py-10 sm:py-16">
          <div className="font-display text-[11vw] sm:text-[9vw] lg:text-[7.5vw] leading-[0.85] tracking-[-0.05em]">
            QWay Healthcare
          </div>
        </div>

        <div className="mt-14 flex flex-col md:flex-row justify-between gap-10">
          {/* Left Column: Studio profile */}
          <div className="w-full md:max-w-[300px] flex-shrink-0">
            <div className="bg-white p-2 rounded-lg flex items-center justify-center max-w-[160px] shadow-sm mb-4">
              <img src={logo} alt="QWay Healthcare Logo" className="h-7 w-auto object-contain" />
            </div>
            <div className="text-[10px] font-mono uppercase tracking-[0.22em] opacity-50">[ RCM · 010 ]</div>
            <p className="mt-4 text-[15px] leading-relaxed opacity-75">
              AI-governed revenue cycle solutions that improve claim accuracy, reduce denials, and accelerate collections across every stage of the billing cycle.
            </p>

            <div className="mt-6 flex items-center gap-2">
              {[
                { l: "Facebook", s: "FB", href: "https://www.facebook.com/QwayHealthcare/" },
                { l: "Twitter", s: "X", href: "https://x.com/QwayHealth" },
                { l: "LinkedIn", s: "in", href: "https://www.linkedin.com/company/qwayhealthcare-lnc/" },
                { l: "Instagram", s: "IG", href: "https://www.instagram.com/qwayhealthcare?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" },
                { l: "YouTube", s: "YT", href: "https://www.youtube.com/channel/UCg2T8Ett8u2AuGVkhqjCwug" },
              ].map((s) => (
                <a
                  key={s.l}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid place-items-center h-10 w-10 rounded-full border border-white/15 hover:bg-[#1467B3] hover:text-bone hover:border-[#1467B3] transition text-[11px] font-medium cursor-pointer"
                >
                  {s.s}
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Links and Newsletter */}
          <div className="w-full md:max-w-[300px] flex-shrink-0 grid grid-cols-2 gap-x-4 gap-y-8">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.22em] opacity-50">RCM Governance</div>
              <ul className="mt-4 space-y-2 text-[14px]">
                <li><a href="#" className="underline-draw">Home</a></li>
                <li><a href="#services" className="underline-draw">Services & Solutions</a></li>
                <li><a href="#specialties" className="underline-draw">Specialties</a></li>
                <li><a href="#resources" className="underline-draw">Resources</a></li>
                <li><a href="#about" className="underline-draw">About Us</a></li>
                <li><a href="#contact" className="underline-draw">Contact</a></li>
              </ul>
            </div>

            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.22em] opacity-50">Key Services</div>
              <ul className="mt-4 space-y-2 text-[14px]">
                <li><a href="#services" className="underline-draw">Physician Billing</a></li>
                <li><a href="#services" className="underline-draw">Hospital Billing</a></li>
                <li><a href="#services" className="underline-draw">Medical Coding</a></li>
                <li><a href="#services" className="underline-draw">Provider Credentialing</a></li>
              </ul>
            </div>

            <div className="col-span-2">
              <div className="text-[10px] font-mono uppercase tracking-[0.22em] opacity-50">Newsletter</div>
              <p className="mt-3 text-[13px] opacity-70">Weekly updates on HIPAA compliance, payer rules, and cash flow governance.</p>
              <form onSubmit={(e) => e.preventDefault()} className="mt-4 flex items-center rounded-full border border-white/15 p-1 bg-black/40 backdrop-blur-sm">
                <input
                  type="email"
                  placeholder="you@practice.com"
                  className="flex-1 bg-transparent px-4 py-2 text-[13px] placeholder:opacity-40 focus:outline-none"
                />
                <button className="rounded-full bg-[#1467B3] text-ink px-4 py-2 text-[12px] font-semibold hover:bg-white transition">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Office Contact Info */}
        <div className="mt-16 pt-10 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Corporate HQ */}
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 hover:border-[#1467B3]/30 hover:bg-white/[0.04] hover:shadow-[0_15px_30px_-10px_rgba(20,103,179,0.15)] transition-all duration-300 group/card relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#1467B3]/30 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#1467B3] flex items-center gap-1.5 font-bold">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#FF6900] animate-pulse" />
                [ Corporate HQ ]
              </div>
              <p className="mt-3.5 text-[13px] leading-relaxed text-bone/80">
                QWay Healthcare Inc<br />
                1249 South River Road, Suite 106<br />
                <span className="text-white font-medium">Cranbury, New Jersey, 08512, US</span>
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/5">
              <a 
                href="https://maps.apple/p/dQPjs1T.XFcus_" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[10px] font-mono uppercase tracking-[0.15em] text-[#1467B3] hover:text-[#2EA3F2] flex items-center gap-1 transition-colors duration-300 font-bold"
              >
                Get Directions ↗
              </a>
            </div>
          </div>

          {/* Guindy Center */}
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 hover:border-[#1467B3]/30 hover:bg-white/[0.04] hover:shadow-[0_15px_30px_-10px_rgba(20,103,179,0.15)] transition-all duration-300 group/card relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#1467B3]/30 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#1467B3] flex items-center gap-1.5 font-bold">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1467B3] animate-pulse" />
                [ Guindy Center ]
              </div>
              <p className="mt-3.5 text-[13px] leading-relaxed text-bone/80">
                GDC - 1 (Guindy)<br />
                RR Tower III, 4th Floor, Street No. 4, SIDCO Industrial Estate<br />
                <span className="text-white font-medium">Guindy, Chennai, TN, 600032, IN</span>
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/5">
              <a 
                href="https://maps.apple/p/vZPpbv54tAvq~f" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[10px] font-mono uppercase tracking-[0.15em] text-[#1467B3] hover:text-[#2EA3F2] flex items-center gap-1 transition-colors duration-300 font-bold"
              >
                Get Directions ↗
              </a>
            </div>
          </div>

          {/* Coimbatore Center */}
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 hover:border-[#1467B3]/30 hover:bg-white/[0.04] hover:shadow-[0_15px_30px_-10px_rgba(20,103,179,0.15)] transition-all duration-300 group/card relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#1467B3]/30 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#1467B3] flex items-center gap-1.5 font-bold">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1467B3] animate-pulse" />
                [ Coimbatore Center ]
              </div>
              <p className="mt-3.5 text-[13px] leading-relaxed text-bone/80">
                GDC - 2 (Coimbatore)<br />
                JAYA Enclave, Avinashi Road, Anna Silai, P N Palayam<br />
                <span className="text-white font-medium">Coimbatore, TN, 641018, IN</span>
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/5">
              <a 
                href="https://maps.apple/p/LGse0DfsEKa6.Y" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[10px] font-mono uppercase tracking-[0.15em] text-[#1467B3] hover:text-[#2EA3F2] flex items-center gap-1 transition-colors duration-300 font-bold"
              >
                Get Directions ↗
              </a>
            </div>
          </div>

          {/* Call & Support */}
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 hover:border-green-500/30 hover:bg-white/[0.04] hover:shadow-[0_15px_30px_-10px_rgba(34,197,94,0.15)] transition-all duration-300 group/card relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-green-500/30 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#1467B3] flex items-center gap-1.5 font-bold">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                [ Call & Support ]
              </div>
              <div className="mt-3.5">
                <a href="tel:+16099057929" className="text-xl font-display font-bold text-white hover:text-green-400 transition-colors duration-300 block tracking-tight">
                  +1 (609) 905-7929
                </a>
                <a href="mailto:marketing@qwayhealthcare.ai" className="text-[13px] text-[#2EA3F2] hover:underline block mt-1.5 truncate">
                  marketing@qwayhealthcare.ai
                </a>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-white/5 text-[10px] text-white/40 font-mono">
              Mon–Fri · EST (Online Now)
            </div>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono uppercase tracking-[0.2em] opacity-50">
          <div>© {new Date().getFullYear()} QWay Healthcare, Inc. · All rights reserved</div>
          <div className="flex items-center gap-5">
            <a href="#privacy" className="hover:text-[#1467B3]">Privacy</a>
            <a href="#terms" className="hover:text-[#1467B3]">Terms</a>
            <span className="text-[#1467B3] font-bold">HIPAA COMPLIANT</span>
            <a href="#top" className="hover:text-[#1467B3]">Back to top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
