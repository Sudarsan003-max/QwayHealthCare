import { useEffect, useState } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

// Dynamic subpage views
import ServicesSolutions from "./components/ServicesSolutions";
import Specialties from "./components/Specialties";
import Resources from "./components/Resources";
import Legal from "./components/Legal";

import AboutPage from "./components/AboutPage";

// New homepage sections
import HowWeHelp from "./components/HowWeHelp";
import WhoWeServe from "./components/WhoWeServe";
import WhitepaperCTA from "./components/WhitepaperCTA";

export default function App() {
  const [hash, setHash] = useState(window.location.hash);

  // Track scroll position for progress bar and parallax background blobs
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

      document.documentElement.style.setProperty("--scroll-y", `${scrollY}px`);
      
      const progressBar = document.querySelector<HTMLElement>(".scroll-progress");
      if (progressBar) {
        progressBar.style.width = `${scrollPercent}%`;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Reveal on scroll and hash change listener
  useEffect(() => {
    const handleHash = () => {
      setHash(window.location.hash);
      // Reset scroll position on route changes
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("hashchange", handleHash);

    // Handle scroll reveal animation styling
    const handleScrollAnim = () => {
      const els = document.querySelectorAll<HTMLElement>(".reveal, .reveal-stagger, .mask-up");
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      els.forEach((el) => io.observe(el));
    };

    handleScrollAnim();
    
    return () => {
      window.removeEventListener("hashchange", handleHash);
    };
  }, [hash]);

  const handleBackToHome = () => {
    window.location.hash = "";
  };

  const renderContent = () => {
    if (hash.startsWith("#services")) {
      return <ServicesSolutions onBackToHome={handleBackToHome} />;
    }
    if (hash.startsWith("#specialties")) {
      return <Specialties onBackToHome={handleBackToHome} />;
    }
    if (hash.startsWith("#resources") || hash.startsWith("#blog")) {
      return <Resources onBackToHome={handleBackToHome} />;
    }
    if (hash === "#privacy") {
      return <Legal type="privacy" onBackToHome={handleBackToHome} />;
    }
    if (hash === "#terms") {
      return <Legal type="terms" onBackToHome={handleBackToHome} />;
    }
    if (hash === "#about") {
      return <AboutPage onBackToHome={handleBackToHome} />;
    }

    // Default Home Page layout
    return (
      <>
        <Hero />
        <HowWeHelp />
        <WhoWeServe />
        <About />
        <WhitepaperCTA />
        <Testimonials />
        <Contact />
      </>
    );
  };

  return (
    <div className="relative min-h-screen bg-paper text-ink grain overflow-x-hidden">
      <div className="scroll-progress" />
      <Nav />
      <main>
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
}
