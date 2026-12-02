import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { IMG } from "@/assets";
import HeroScene from "@/components/HeroScene";
import {
  ABOUT_PARAGRAPHS,
  EDUCATION,
  IDENTITY_ROWS,
  THREE_WORDS,
} from "@/data";
import { Chip, Legend, Reveal, Rule, Section, SectionHead, T } from "@/ui";

gsap.registerPlugin(ScrollTrigger);

const DRIFT = ["-9", "7", "-5"];

/* ═══════════════════════════════════════════════════ 01 · HERO ══════ */
export function Hero({ still }: { still: boolean }) {
  return (
    <section id="home" className="grain relative min-h-[100svh] w-full overflow-hidden">
      <img
        src={IMG.heroVoid}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-55"
        style={{ objectPosition: "38% 55%" }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(100deg,#060608 0%,rgba(6,6,8,.93) 32%,rgba(6,6,8,.5) 66%,rgba(6,6,8,.78) 100%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(56% 50% at 72% 44%, rgba(76,141,255,.15), rgba(6,6,8,0) 72%)",
        }}
      />
      <div className="absolute inset-0">
        <HeroScene still={still} />
      </div>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,6,8,.9) 0%, rgba(6,6,8,0) 24%, rgba(6,6,8,0) 52%, rgba(6,6,8,.92) 100%)",
        }}
      />

      <div className="pointer-events-none relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1440px] flex-col justify-end px-6 pt-32 pb-14 sm:px-10 lg:px-14 lg:pb-16 xl:px-20">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ ...T, delay: 0.2 }}>
          <Legend>01 — Identity · Class XI · HSC 2028</Legend>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 46 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...T, delay: 0.32 }}
          className="display mt-6 text-[clamp(3.2rem,12vw,11rem)] text-legend"
        >
          MD MINHAJ
          <br />
          UDDIN
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ ...T, delay: 0.62 }}
          className="mt-8 h-px w-full origin-left bg-gradient-to-r from-[#33363f] via-[#22242c] to-transparent"
        />

        <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...T, delay: 0.72 }}
            className="font-serif text-[clamp(1.9rem,3.4vw,3rem)] leading-none italic text-legend"
          >
            Just Minhaj.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...T, delay: 0.86 }}
            className="max-w-[48ch] text-[clamp(1rem,1.3vw,1.2rem)] leading-[1.8] text-[#a3a7b5]"
          >
            A person with too many interests, an unreasonable amount of curiosity, and an
            ongoing relationship with procrastination.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ ...T, delay: 1.05 }}
          className="pointer-events-auto mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#1a1c22] pt-5"
        >
          <button
            onClick={() =>
              document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
            }
            className="group flex items-center gap-3 font-mono text-[0.63rem] tracking-[0.24em] text-dim uppercase transition-colors hover:text-legend"
          >
            <span className="relative block h-6 w-px overflow-hidden bg-[#2a2c34]">
              <motion.span
                className="absolute inset-x-0 top-0 h-2 bg-blue"
                animate={still ? {} : { y: [-8, 24] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
            Scroll
          </button>
          <span className="legend">Identity Profile — Meherpur, Bangladesh</span>
          <span className="ml-auto hidden font-mono text-[0.63rem] tracking-[0.22em] text-[#8b90a1] uppercase sm:block tnum">
            Sys · Ready
          </span>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════ 02 · ABOUT ═════ */
export function About() {
  return (
    <Section id="about">
      <SectionHead
        index="02"
        kicker="About"
        title={
          <>
            THE PERSON
            <br />
            BEHIND THE NAME.
          </>
        }
      />

      <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-7 lg:grid-cols-5 lg:gap-x-10">
        {IDENTITY_ROWS.map((row, i) => (
          <Reveal key={row.k} delay={i * 0.06} className="border-t border-[#1c1e25] pt-4">
            <div className="legend block leading-[1.8]">{row.k}</div>
            <div className="mt-2 font-sans text-[clamp(1rem,1.25vw,1.18rem)] font-medium text-legend">
              {row.v}
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14">
        <Reveal>
          <div className="relative">
            <figure className="relative aspect-[3/4] w-full max-w-[220px] overflow-hidden border border-[#24262e] bg-[#0a0b0e]">
              <img
                src="./minhaj.jpg"
                alt="MD Minhaj Uddin"
                className="h-full w-full object-cover object-top opacity-75 grayscale-[0.15] transition-opacity duration-500 hover:opacity-95 hover:grayscale-0"
                onError={(e) => {
                  const el = e.currentTarget;
                  el.style.display = "none";
                  const sib = el.nextElementSibling as HTMLElement | null;
                  if (sib) sib.style.display = "flex";
                }}
              />
              <div
                className="hidden h-full w-full flex-col items-center justify-center gap-3 px-4 text-center"
              >
                <span className="block h-12 w-9 border border-[#33363f]" />
                <span className="font-mono text-[0.6rem] leading-[1.9] tracking-[0.14em] text-[#8b90a1] uppercase">
                  Photo pending
                </span>
              </div>
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(6,6,8,0) 55%, rgba(6,6,8,0.75) 100%)",
                }}
              />
            </figure>
            <div className="mt-3 flex items-center gap-3">
              <span className="h-px flex-1 bg-[#1c1e25]" />
              <Legend tick={false} className="text-[0.55rem]">02 — Portrait</Legend>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="font-serif text-[clamp(1.9rem,3.2vw,2.9rem)] leading-[1.15] text-legend">
              {ABOUT_PARAGRAPHS[0]}
            </p>
          </Reveal>
          <div className="mt-8 max-w-[64ch] space-y-6">
            {ABOUT_PARAGRAPHS.slice(1).map((p, i) => (
              <Reveal key={p} delay={0.06 * i}>
                <p
                  className={
                    i === 3
                      ? "border-l border-blue pl-5 text-[clamp(1.02rem,1.4vw,1.24rem)] leading-[1.85] text-legend"
                      : "text-[clamp(1.02rem,1.4vw,1.24rem)] leading-[1.85] text-[#a3a7b5]"
                  }
                >
                  {p}
                </p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap gap-2">
              <Chip>Class XI</Chip>
              <Chip>HSC 2028</Chip>
              <Chip>Physics</Chip>
              <Chip>Meherpur</Chip>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

/* ═══════════════════════════════════════ 03 · THREE WORDS ═══════════ */
export function ThreeWords({ still }: { still: boolean }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (still || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
        const amount = Number(el.dataset.drift ?? 0);
        gsap.fromTo(
          el,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          },
        );
      });
    }, root);
    return () => ctx.revert();
  }, [still]);

  return (
    <section
      id="three"
      className="grain relative overflow-hidden border-t border-[#16181e] px-6 py-24 sm:px-10 lg:px-14 lg:py-36 xl:px-20"
    >
      <div ref={root} className="mx-auto w-full max-w-[1440px]">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <Legend>03 — The three words</Legend>
          <span className="legend">One work in progress</span>
        </div>

        <Reveal>
          <h2 className="display mt-6 max-w-[22ch] text-[clamp(2.1rem,5.2vw,4.6rem)] text-legend">
            THREE WORDS. ONE WORK IN PROGRESS.
          </h2>
        </Reveal>
        <Rule className="mt-8" />

        <div className="mt-14 lg:mt-20">
          {THREE_WORDS.map((w, i) => (
            <Reveal key={w.word} delay={i * 0.09}>
              <div data-drift={DRIFT[i]} className="will-change-transform">
                <div
                  className={`display text-[clamp(2.6rem,11.5vw,11rem)] ${w.cls}`}
                >
                  {w.word}
                </div>
                <div className="mt-3 flex items-center gap-4 pb-6 lg:mt-1 lg:pb-8">
                  <span className="font-mono text-[0.62rem] tracking-[0.2em] text-blue tnum">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="h-px flex-1 bg-[#1c1e25]" />
                  <span className="font-sans text-[0.86rem] text-dim">{w.note}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <p className="mt-8 max-w-[58ch] border-l border-[#2a2c34] pl-5 text-[clamp(1rem,1.3vw,1.18rem)] leading-[1.85] text-dim">
            Not exactly a professional biography. Just an honest description of where I currently
            stand.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════ 04 · EDUCATION ═════════ */
export function Education() {
  const schools = [EDUCATION.previous, EDUCATION.current];

  return (
    <Section id="education">
      <SectionHead index="04" kicker="Education" title="MY EDUCATION." />

      <Reveal delay={0.1}>
        <figure className="relative mt-12 h-[240px] overflow-hidden border border-[#1c1e25] sm:h-[320px] lg:h-[380px]">
          <img
            src={IMG.school}
            alt="A quiet institutional school building at blue hour"
            className="h-full w-full object-cover opacity-70 grayscale-[0.35]"
            style={{ objectPosition: "50% 62%" }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(6,6,8,.92) 0%, rgba(6,6,8,.35) 55%, rgba(6,6,8,.7) 100%)",
            }}
          />
          <figcaption className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6">
            <Legend>Plate 04 — Institution</Legend>
          </figcaption>
        </figure>
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
        {schools.map((s, i) => (
          <Reveal key={s.name} delay={i * 0.1}>
            <article className="plate group relative h-full p-6 transition-colors duration-500 hover:border-[#33363f] sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <Legend>{s.tag}</Legend>
                <span className="font-mono text-[0.62rem] tracking-[0.2em] text-[#8b90a1] tnum">
                  {i === 0 ? "PAST" : "NOW"}
                </span>
              </div>
              <h3 className="display mt-6 text-[clamp(1.7rem,3vw,2.7rem)] text-legend">
                {s.name}
              </h3>
              {s.place && (
                <p className="mt-3 font-serif text-[1.15rem] italic text-dim">{s.place}</p>
              )}
              <span className="mt-7 block h-px w-full bg-[#1c1e25] transition-colors duration-500 group-hover:bg-blue-deep" />
              <div className="mt-4 flex items-center gap-3">
                <span
                  className={`h-1.5 w-1.5 ${i === 1 ? "bg-blue" : "bg-[#3a3d47]"}`}
                  aria-hidden
                />
                <span className="font-mono text-[0.62rem] tracking-[0.2em] text-dim uppercase">
                  {i === 1 ? "Currently enrolled" : "Completed before"}
                </span>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-px border border-[#1c1e25] bg-[#1c1e25] sm:grid-cols-3">
        {(
          [
            { k: "Current level", v: EDUCATION.level },
            { k: "Academic batch", v: EDUCATION.batch },
            { k: "Favourite subject", v: EDUCATION.favoriteSubject, big: true },
          ] as { k: string; v: string; big?: boolean }[]
        ).map((cell, i) => (
          <Reveal key={cell.k} delay={i * 0.07} className="bg-[#0b0c10] p-6 sm:p-7">
            <div className="legend block">{cell.k}</div>
            <div
              className={
                cell.big
                  ? "display mt-3 text-[clamp(2.4rem,5vw,4rem)] text-blue-light"
                  : "mt-3 font-sans text-[clamp(1.1rem,1.6vw,1.4rem)] font-medium text-legend"
              }
            >
              {cell.v}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.12}>
        <blockquote className="mt-10 max-w-[70ch] border-l-2 border-blue pl-6 font-serif text-[clamp(1.2rem,1.9vw,1.7rem)] leading-[1.6] text-legend">
          “{EDUCATION.quote}”
        </blockquote>
      </Reveal>
    </Section>
  );
}
