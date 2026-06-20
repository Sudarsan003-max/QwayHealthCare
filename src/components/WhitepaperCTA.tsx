import { useEffect, useState } from "react";
import qwayWhitepaperBookImg from "./qway_whitepaper_book.png";

export default function WhitepaperCTA() {
  const [scene, setScene] = useState(0);

  // Cycle through 3 tablet screens in a loop every 4.5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setScene((s) => (s + 1) % 3);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-28 overflow-hidden bg-gradient-to-br from-[#121c2e] via-[#1a2b44] to-[#2c476f] border-b border-white/10">
      
      {/* Subtle light leak decoration to mimic the studio backdrop lighting */}
      <div className="absolute top-[-20%] left-[-10%] h-[600px] w-[600px] rounded-full bg-[#3b6394]/25 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] h-[400px] w-[400px] rounded-full bg-[#518FF4]/15 blur-[100px] pointer-events-none" />

      <div className="relative mx-auto max-w-[1400px] px-5 reveal">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: General description details (Styled white/bone to contrast dark blue gradient) */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#518FF4] block">
              [ Knowledge Hub ]
            </span>
            <h2 className="font-display text-[32px] sm:text-[44px] lg:text-[52px] font-semibold leading-[1.05] tracking-[-0.03em] text-[#F1F1F1] uppercase">
              Download the <br className="hidden sm:inline" />
              RCM Growth <span className="font-serif-i normal-case font-normal text-[#FF6900]">Playbook</span>
            </h2>
            <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#F1F1F1]/80">
              We compile industry audits, denial prevention rules, and coding standard checklists into 
              actionable manuals for practices and health systems.
            </p>
            <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono uppercase tracking-wider text-[#F1F1F1]/60">
              <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-[#518FF4]" />
                CPT 2026 Ready
              </span>
              <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF6900]" />
                HIPAA Certified
              </span>
            </div>
          </div>

          {/* Right Side: 3D Isometric iPad Pro Mockup lying tilted on a dark block pedestal */}
          <div className="lg:col-span-7 flex justify-center items-center py-8">
            <div className="relative w-full max-w-[620px] aspect-[4/3] perspective-[2500px]">
              
              {/* Dark platform block pedestal under the iPad Pro (matches angle of second image) */}
              <div 
                className="absolute inset-0 bg-[#07090d] border border-white/10 rounded-[38px] shadow-[25px_40px_80px_rgba(0,0,0,0.8)]"
                style={{ 
                  transform: "rotateX(36deg) rotateY(-12deg) rotateZ(-26deg) translate(22px, 30px) scale(0.92)",
                  transformStyle: "preserve-3d"
                }}
              />

              {/* iPad Pro Chassis Container (Space Gray aluminum, tilted to match second image) */}
              <div 
                className="absolute inset-0 rounded-[34px] bg-[#161617] p-[12px] shadow-3xl transition-all duration-700 ease-out transform-gpu ring-2 ring-white/10"
                style={{ 
                  transform: "rotateX(36deg) rotateY(-12deg) rotateZ(-26deg) scale(0.92)",
                  transformStyle: "preserve-3d"
                }}
              >
                {/* Silver/polished outer chamfered edge reflection rim */}
                <div className="absolute inset-[-1.5px] rounded-[35.5px] border border-white/15 pointer-events-none z-30 opacity-70" />
                
                {/* Camera Notch Sensor Dot on Left Bezel for landscape iPad orientation */}
                <div className="absolute top-1/2 left-[5px] -translate-y-1/2 w-[5px] h-[5px] bg-[#050505] rounded-full z-30 border border-white/10" />
                
                {/* Camera lens highlight */}
                <div className="absolute top-1/2 left-[5px] -translate-y-1/2 w-[2px] h-[2px] bg-[#1a1a2e] rounded-full z-30 opacity-60" />

                {/* Simulated glass screen reflection overlay */}
                <div className="absolute inset-[12px] rounded-[22px] bg-gradient-to-tr from-white/0 via-white/[0.04] to-white/[0.12] pointer-events-none z-20" />
                
                {/* Tablet Screen Content View */}
                <div className="relative h-full w-full rounded-[22px] bg-gradient-to-br from-[#0c0f15] via-[#050608] to-[#0f141f] overflow-hidden flex flex-col justify-between p-6 sm:p-9 text-[#F1F1F1] border border-black/80">
                  
                  {/* Screen Header Grid */}
                  <div className="flex items-center justify-between border-b border-white/10 pb-4 text-[9px] font-mono tracking-widest text-white/40 uppercase">
                    <div className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#518FF4] animate-pulse" />
                      <span>QWAY.AI / RCM‑WHITE-PAPER</span>
                    </div>
                    <span>v.26.1</span>
                  </div>

                  {/* Loop Scenes */}
                  <div className="flex-1 my-6 relative flex flex-col justify-center">
                    
                    {/* Scene 0: Introduction Cover details */}
                    <div className={`transition-all duration-700 absolute inset-0 flex flex-col justify-between ${scene === 0 ? "opacity-100 translate-y-0 z-10" : "opacity-0 translate-y-4 pointer-events-none"}`}>
                      <div className="space-y-3">
                        <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#518FF4]">
                          [ Educational Resource ]
                        </span>
                        <h3 className="font-display font-bold text-2xl sm:text-3xl leading-[1.1] uppercase max-w-lg">
                          Turn Your Revenue Cycle <br />
                          Into a <span className="font-serif-i normal-case font-normal text-[#FF6900]">Growth Engine</span>
                        </h3>
                      </div>
                      <div className="flex items-center gap-6 mt-4">
                        <div className="h-16 w-16 rounded-xl bg-white/5 border border-white/10 grid place-items-center">
                          <img src={qwayWhitepaperBookImg} className="h-12 w-auto object-contain" alt="Book Icon" />
                        </div>
                        <div className="text-[11px] font-mono text-white/50 tracking-wider">
                          <span>FILE: QWAY_RCM_STRATEGY.PDF</span>
                          <span className="block mt-1">SIZE: 4.8 MB · PAGES: 36</span>
                        </div>
                      </div>
                    </div>

                    {/* Scene 1: Problem & Details Copy */}
                    <div className={`transition-all duration-700 absolute inset-0 flex flex-col justify-between ${scene === 1 ? "opacity-100 translate-y-0 z-10" : "opacity-0 translate-y-4 pointer-events-none"}`}>
                      <div className="space-y-4">
                        <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#FF6900]">
                          [ Executive Summary ]
                        </span>
                        <p className="text-[13px] sm:text-[14px] leading-relaxed text-white/80 max-w-md">
                          Margins are shrinking, denials are climbing, and patients now carry more of the bill than ever.
                        </p>
                        <p className="text-[13px] sm:text-[14px] leading-relaxed text-[#518FF4] italic">
                          Download our free whitepaper to see how intelligent RCM helps providers collect faster and leak less.
                        </p>
                      </div>
                      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-[#518FF4] rounded-full animate-pulse" style={{ width: "65%" }}></div>
                      </div>
                    </div>

                    {/* Scene 2: Interactive Access Form */}
                    <div className={`transition-all duration-700 absolute inset-0 flex flex-col justify-between ${scene === 2 ? "opacity-100 translate-y-0 z-10" : "opacity-0 translate-y-4 pointer-events-none"}`}>
                      <div className="space-y-3">
                        <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#518FF4]">
                          [ Get Instant Access ]
                        </span>
                        <h4 className="font-display font-bold text-lg uppercase">
                          Request Whitepaper Delivery
                        </h4>
                        <p className="text-[11px] text-white/50">
                          Enter your practice email to download our collection playbook and check claim leaks.
                        </p>
                      </div>

                      {/* Mock Form */}
                      <div className="mt-4 flex flex-col sm:flex-row gap-2">
                        <input
                          type="email"
                          placeholder="doctor@practice.com"
                          className="bg-white/5 border border-white/10 rounded-full px-4 py-2 text-[12px] focus:outline-none focus:border-[#518FF4] flex-1 text-white placeholder:text-white/20"
                          disabled
                        />
                        <a
                          href="#contact"
                          className="rounded-full bg-[#518FF4] text-ink font-semibold text-[12px] px-5 py-2 text-center hover:bg-[#F1F1F1] transition-colors"
                          style={{ color: "#121C27" }}
                        >
                          GAIN ACCESS
                        </a>
                      </div>
                    </div>

                  </div>

                  {/* Screen Footer Indicators */}
                  <div className="border-t border-white/10 pt-4 flex items-center justify-between text-[8px] font-mono text-white/40">
                    <span>SYSTEM STATS · ACTIVE LOCK</span>
                    <div className="flex items-center gap-1.5">
                      {[0, 1, 2].map((i) => (
                        <button
                          key={i}
                          onClick={() => setScene(i)}
                          className={`h-2 w-2 rounded-full transition-all ${scene === i ? "bg-[#518FF4] w-4" : "bg-white/25"}`}
                        />
                      ))}
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
