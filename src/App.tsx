import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Chrome from "@/components/Chrome";
import { About, Education, Hero, ThreeWords } from "@/components/SectionsA";
import { Black, Gaming, Media, Space } from "@/components/SectionsB";
import { Beyond, Colophon, Contact, Inspiration, Thought } from "@/components/SectionsC";
import { SECTIONS } from "@/data";

export default function App() {
  const [active, setActive] = useState("home");
  const [progress, setProgress] = useState(0);
  const [presentation, setPresentation] = useState(false);
  const [reduced, setReduced] = useState(false);

  /* Initialize smooth scrolling (Lenis) */
  useEffect(() => {
    if (presentation || reduced) return;
    
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, [presentation, reduced]);

  /* respect the OS motion preference */
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  /* presentation mode: bigger type, no drift, keyboard navigation */
  useEffect(() => {
    document.documentElement.classList.toggle("presentation", presentation);
  }, [presentation]);

  const still = presentation || reduced;

  /* active section + scroll progress */
  useEffect(() => {
    let frame = 0;
    const ids = SECTIONS.map((s) => s.id);

    const measure = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);

      const line = window.scrollY + window.innerHeight * 0.38;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= line) current = id;
      }
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /* presentation-mode keyboard paging */
  useEffect(() => {
    if (!presentation) return;
    const onKey = (e: KeyboardEvent) => {
      const ids = SECTIONS.map((s) => s.id);
      const i = Math.max(0, ids.indexOf(active));
      if (e.key === "ArrowDown" || e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        const next = ids[Math.min(ids.length - 1, i + 1)];
        document.getElementById(next)?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        const prev = ids[Math.max(0, i - 1)];
        document.getElementById(prev)?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (e.key === "Escape") {
        setPresentation(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [presentation, active]);

  return (
    <MotionConfig reducedMotion={still ? "always" : "user"}>
      <div className="relative min-h-screen bg-obsidian text-legend">
        <Chrome
          active={active}
          progress={progress}
          presentation={presentation}
          onTogglePresentation={() => setPresentation((v) => !v)}
        />

        <main className="lg:pl-[88px]">
          <Hero still={still} />
          <About />
          <ThreeWords still={still} />
          <Education />
          <Space />
          <Gaming />
          <Media />
          <Black />
          <Inspiration />
          <Thought />
          <Beyond />
          <Contact />
          <Colophon />
        </main>

        {presentation && (
          <div className="pointer-events-none fixed right-4 bottom-4 z-50 border border-blue/50 bg-[#0b1120]/90 px-3 py-2 font-mono text-[0.6rem] tracking-[0.18em] text-blue-light uppercase backdrop-blur">
            Presentation mode · ← → to page · esc to exit
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
