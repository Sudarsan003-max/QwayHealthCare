import { useEffect, useState } from "react";
import logo from "./logo.png";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const t = setInterval(() => {
      const d = new Date();
      setTime(
        d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata" }) + " IST"
      );
    }, 1000);
    return () => { window.removeEventListener("scroll", onScroll); clearInterval(t); };
  }, []);

  const links = [
    { href: "#", label: "Home", n: "01" },
    { href: "#services", label: "Services & Solutions", n: "02" },
    { href: "#specialties", label: "Specialties", n: "03" },
    { href: "#resources", label: "Resources", n: "04" },
    { href: "#about", label: "About Us", n: "05" },
  ];

  return (
    <>
      {/* Top ticker */}
      <div className="fixed top-0 inset-x-0 z-40 bg-white text-ink border-b border-ink/10" style={{ background: "#FFFFFF", color: "#121C27" }}>
        <div className="flex items-center justify-between px-5 py-2 text-[10px] font-mono tracking-[0.2em] uppercase">
          <div className="flex items-center gap-4">
            <span className="opacity-70 font-semibold">CRANBURY · CHENNAI</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden md:inline opacity-70 font-semibold">6,000+ providers supported</span>
            <span className="opacity-30 hidden md:inline">·</span>
            <span className="tabular-nums font-semibold">{time || "— —:— IST"}</span>
          </div>
        </div>
      </div>

      <header className="fixed top-9 inset-x-0 z-50 transition-all duration-500" style={{ paddingTop: scrolled ? 8 : 16 }}>
        <div className="mx-auto max-w-[1400px] px-5">
          <div
            className={`flex items-center justify-between rounded-full pl-3 pr-2 py-2 transition-all duration-500 ${
              scrolled
                ? "bg-white/90 backdrop-blur-xl border border-ink/10 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)]"
                : "bg-white border border-ink/10"
            }`}
          >
            <a href="#" className="flex items-center gap-3 group pl-2 cursor-pointer">
              <img src={logo} alt="QWay Healthcare Logo" className="h-7 w-auto object-contain" />
            </a>

            <nav className="hidden md:flex items-center gap-1 text-[12px]" style={{ color: "#121C27" }}>
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="group flex items-center gap-2 px-4 py-2.5 rounded-full hover:bg-[#1467B3]/5 transition-all duration-300"
                >
                  <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#1467B3]/8 text-[#1467B3] font-mono text-[9px] font-bold group-hover:bg-[#1467B3] group-hover:text-white transition-all duration-300">
                    {l.n}
                  </span>
                  <span className="font-semibold transition-colors duration-300 group-hover:text-[#1467B3]">{l.label}</span>
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href="#contact"
                className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#121C27] text-white pl-4 pr-1.5 py-1.5 text-[12px] font-semibold hover:bg-[#1467B3] transition group"
              >
                Get Free Audit
                <span className="grid place-items-center h-7 w-7 rounded-full bg-white text-[#121C27] transition-transform group-hover:rotate-45">
                  <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17 17 7M9 7h8v8" />
                  </svg>
                </span>
              </a>
              <button
                onClick={() => setOpen((o) => !o)}
                className="md:hidden grid place-items-center h-10 w-10 rounded-full border border-ink/10 cursor-pointer"
                aria-label="Menu"
                style={{ color: "#121C27" }}
              >
                <div className="space-y-1.5">
                  <span className={`block h-px w-5 bg-current transition ${open ? "translate-y-1.5 rotate-45" : ""}`} />
                  <span className={`block h-px w-5 bg-current transition ${open ? "opacity-0" : ""}`} />
                  <span className={`block h-px w-5 bg-current transition ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
                </div>
              </button>
            </div>
          </div>

          <div className={`md:hidden overflow-hidden transition-all duration-500 ${open ? "max-h-96 mt-2 opacity-100" : "max-h-0 opacity-0"}`}>
            <div className="rounded-3xl p-3 flex flex-col bg-white border border-ink/10 shadow-lg">
              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="flex items-center justify-between px-4 py-3 rounded-2xl hover:bg-ink/5" style={{ color: "#121C27" }}>
                  <span className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#1467B3]/8 text-[#1467B3] font-mono text-[9px] font-bold">
                      {l.n}
                    </span> 
                    <span className="font-semibold">{l.label}</span>
                  </span>
                  <span className="text-[#1467B3] font-bold">↗</span>
                </a>
              ))}
              <a href="#contact" onClick={() => setOpen(false)} className="mt-1 mx-1 inline-flex justify-center rounded-2xl bg-[#121C27] text-white px-4 py-3 text-sm font-semibold hover:bg-[#1467B3] transition">
                Get Free Audit →
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
