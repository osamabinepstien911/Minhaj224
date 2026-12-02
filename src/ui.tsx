import { motion, type Transition } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const T: Transition = { duration: 1.1, ease: EASE };

export function Legend({
  children,
  className,
  tick = true,
}: {
  children: ReactNode;
  className?: string;
  tick?: boolean;
}) {
  return (
    <span className={cn("legend inline-flex items-center gap-0", className)}>
      {tick && <i className="legend-tick" aria-hidden />}
      {children}
    </span>
  );
}

export function Reveal({
  children,
  delay = 0,
  y = 30,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      transition={{ ...T, delay }}
    >
      {children}
    </motion.div>
  );
}

/** A hairline that draws itself left → right when scrolled into view. */
export function Rule({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div
      className={cn("hair", className)}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 1.1, ease: EASE, delay }}
    />
  );
}

export function SectionHead({
  index,
  kicker,
  title,
  lead,
}: {
  index: string;
  kicker: string;
  title: ReactNode;
  lead?: ReactNode;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[150px_minmax(0,1fr)] lg:gap-12">
      <div className="lg:pt-2">
        <Reveal>
          <div className="display text-[2.4rem] leading-none text-[#6f7484] lg:text-[3.2rem]">
            {index}
          </div>
          <div className="mt-3 h-px w-9 bg-blue" />
          <div className="legend mt-3 block max-w-[16ch] leading-[2]">{kicker}</div>
        </Reveal>
      </div>
      <div>
        <Reveal y={30}>
          <h2 className="display max-w-[18ch] text-[clamp(2.3rem,6.4vw,5.6rem)] text-legend">
            {title}
          </h2>
        </Reveal>
        {lead && (
          <Reveal delay={0.12}>
            <div className="mt-6 max-w-[62ch] text-[clamp(1rem,1.35vw,1.22rem)] leading-[1.75] text-dim">
              {lead}
            </div>
          </Reveal>
        )}
      </div>
    </div>
  );
}

export function Section({
  id,
  children,
  className,
  bare = false,
}: {
  id: string;
  children: ReactNode;
  className?: string;
  bare?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative scroll-mt-20 border-t border-[#16181e]",
        bare ? "" : "px-6 py-24 sm:px-10 lg:px-14 lg:py-32 xl:px-20",
        className,
      )}
    >
      <div className={bare ? "w-full" : "mx-auto w-full max-w-[1440px]"}>{children}</div>
    </section>
  );
}

/** Engraved index chip used on plates. */
export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center border border-[#24262e] bg-[#0c0d11] px-2.5 py-1 font-mono text-[0.6rem] tracking-[0.24em] text-dim uppercase",
        className,
      )}
    >
      {children}
    </span>
  );
}
