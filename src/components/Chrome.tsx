import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV, SECTIONS } from "@/data";
import { Legend, T } from "@/ui";
import { cn } from "@/utils/cn";

type Props = {
  active: string;
  progress: number;
  presentation: boolean;
  onTogglePresentation: () => void;
};

export default function Chrome({
  active,
  progress,
  presentation,
  onTogglePresentation,
}: Props) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const pct = Math.round(progress * 100);

  return (
    <>
      {/* ── top instrument bar ─────────────────────────────────────── */}
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500",
          solid
            ? "border-[#16181e] bg-[#060608]/88 backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="flex h-[60px] items-center gap-4 px-4 sm:px-6 lg:px-5">
          <button
            onClick={() => go("home")}
            className="group flex shrink-0 items-center gap-2.5"
            aria-label="Back to top"
          >
            <span className="flex h-7 w-7 items-center justify-center border border-[#2b2e37] bg-[#0d0e12] font-display text-[0.95rem] leading-none text-legend transition-colors group-hover:border-blue group-hover:text-blue-light">
              M
            </span>
            <span className="hidden font-display text-[1.05rem] tracking-[0.16em] text-legend sm:block">
              MINHAJ
            </span>
          </button>

          <div className="ml-auto hidden items-center gap-1 xl:flex">
            {NAV.map((n, i) => {
              const on = active === n.id;
              return (
                <button
                  key={n.id}
                  onClick={() => go(n.id)}
                  className={cn(
                    "relative px-3 py-2 font-mono text-[0.63rem] font-medium tracking-[0.2em] uppercase transition-colors duration-300",
                    on ? "text-legend" : "text-dim hover:text-legend",
                  )}
                >
                  <span className={cn("mr-1.5 tnum", on ? "text-blue" : "text-[#8b90a1]")}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {n.label}
                  <span
                    className={cn(
                      "absolute inset-x-3 -bottom-px h-px origin-left bg-blue transition-transform duration-500",
                      on ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </button>
              );
            })}
          </div>

          <button
            onClick={onTogglePresentation}
            className={cn(
              "ml-auto flex items-center gap-2 border px-3 py-2 font-mono text-[0.6rem] tracking-[0.2em] uppercase transition-colors duration-300 lg:ml-4",
              presentation
                ? "border-blue bg-[#0f1a30] text-blue-light"
                : "border-[#2b2e37] text-dim hover:border-[#4a4d58] hover:text-legend",
            )}
            aria-pressed={presentation}
          >
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full transition-colors",
                presentation ? "bg-blue" : "bg-[#3a3d47]",
              )}
            />
            Presentation
          </button>

          <button
            onClick={() => setOpen(true)}
            className="border border-[#2b2e37] px-3 py-2 font-mono text-[0.6rem] tracking-[0.2em] text-dim uppercase transition-colors hover:text-legend xl:hidden"
            aria-label="Open navigation"
          >
            Menu
          </button>
        </div>

        {/* mobile scroll progress hairline */}
        <div className="absolute inset-x-0 bottom-0 h-px bg-[#16181e] lg:hidden">
          <div
            className="h-px bg-blue transition-[width] duration-150"
            style={{ width: `${pct}%` }}
          />
        </div>
      </header>

      {/* ── fixed left instrument rail ─────────────────────────────── */}
      <aside className="fixed top-[60px] bottom-0 left-0 z-40 hidden w-[88px] flex-col items-center justify-between border-r border-[#16181e] py-7 lg:flex">
        <div className="vwrite legend tracking-[0.3em] whitespace-nowrap">
          MINHAJ — HSC 2028
        </div>

        <div className="relative my-6 w-full flex-1">
          <div className="absolute top-0 bottom-0 left-1/2 w-px -translate-x-1/2 bg-[#1c1e25]" />
          <div
            className="absolute top-0 left-1/2 w-px -translate-x-1/2 bg-blue/70 transition-[height] duration-300 ease-out"
            style={{ height: `${pct}%` }}
          />
          {SECTIONS.map((s, i) => {
            const on = active === s.id;
            const top = (i / (SECTIONS.length - 1)) * 100;
            return (
              <button
                key={s.id}
                onClick={() => go(s.id)}
                style={{ top: `${top}%` }}
                className="group absolute left-0 flex w-full -translate-y-1/2 items-center justify-center py-2"
                aria-label={`Go to ${s.label}`}
              >
                <span
                  className={cn(
                    "block h-px transition-all duration-500",
                    on ? "w-8 bg-blue" : "w-4 bg-[#33363f] group-hover:w-7 group-hover:bg-legend",
                  )}
                />
                <span className="pointer-events-none absolute left-full ml-1 border border-[#24262e] bg-[#0c0d11] px-2 py-1 font-mono text-[0.58rem] tracking-[0.18em] whitespace-nowrap text-legend uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {s.index} · {s.label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col items-center gap-2">
          <span className="font-mono text-[0.68rem] tracking-[0.1em] text-legend tnum">
            {String(pct).padStart(3, "0")}
          </span>
          <span className="legend text-[0.55rem] tracking-[0.2em]">%</span>
        </div>
      </aside>

      {/* ── mobile navigation overlay ──────────────────────────────── */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] bg-[#060608]/97 backdrop-blur-xl xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="flex h-[60px] items-center justify-between border-b border-[#16181e] px-4 sm:px-6">
              <Legend>Navigation</Legend>
              <button
                onClick={() => setOpen(false)}
                className="border border-[#2b2e37] px-3 py-2 font-mono text-[0.6rem] tracking-[0.2em] text-dim uppercase"
              >
                Close
              </button>
            </div>
            <nav className="flex flex-col px-4 pt-4 sm:px-6">
              {NAV.map((n, i) => (
                <motion.button
                  key={n.id}
                  onClick={() => go(n.id)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...T, delay: 0.05 + i * 0.05 }}
                  className="flex items-baseline gap-4 border-b border-[#16181e] py-5 text-left"
                >
                  <span className="font-mono text-[0.62rem] tracking-[0.2em] text-blue tnum">
                    {n.index}
                  </span>
                  <span className="display text-[2.2rem] text-legend">{n.label}</span>
                </motion.button>
              ))}
            </nav>
            <div className="px-6 pt-8">
              <Legend>Class XI · HSC 2028</Legend>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
