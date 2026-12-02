import { useRef, type CSSProperties } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { IMG } from "@/assets";
import { ELDEN_RING, GAMES_PLAYED, GAMES_WISHLIST, MEDIA, SPACE_TOPICS } from "@/data";
import { Chip, Legend, Reveal, Section, SectionHead } from "@/ui";
import { cn } from "@/utils/cn";

function Parallax({
  src,
  alt,
  className,
  imgClassName,
  range = 70,
  style,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  range?: number;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-range, range]);
  return (
    <div ref={ref} className={cn("overflow-hidden", className)} style={style}>
      <motion.img
        src={src}
        alt={alt}
        style={{ y }}
        className={cn(
          "absolute top-[-80px] left-0 h-[calc(100%_+_160px)] w-full object-cover",
          imgClassName,
        )}
      />
    </div>
  );
}

/* ═══════════════════════════════ 05 · DEEP SPACE & PHYSICS ══════════ */
export function Space() {
  return (
    <Section id="space" bare className="grain relative overflow-hidden">
      <div className="absolute inset-0">
        <Parallax
          src={IMG.nebula}
          alt="A cold blue emission nebula threaded with dark dust lanes"
          className="absolute inset-0 h-full w-full"
          imgClassName="opacity-55"
          range={80}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg,#060608 0%,rgba(6,6,8,.72) 22%,rgba(6,6,8,.86) 70%,#060608 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 py-24 sm:px-10 lg:px-14 lg:py-36 xl:px-20">
        <SectionHead
          index="05"
          kicker="Deep space & physics"
          title="AN INTEREST IN THE INFINITE."
          lead="There's something fascinating about the universe. The scale, the mysteries, the unanswered questions, and the scientific effort behind understanding it."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14">
          <Reveal>
            <figure className="relative overflow-hidden border border-[#1f212a]">
              <img
                src={IMG.blackhole}
                alt="A black hole bending starlight around its shadow"
                className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[520px]"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(6,6,8,.1) 0%, rgba(6,6,8,0) 40%, rgba(6,6,8,.88) 100%)",
                }}
              />
              <figcaption className="absolute right-5 bottom-5 left-5">
                <Legend>Plate 05 — Gravitational lens</Legend>
                <p className="mt-2 max-w-[46ch] text-[0.95rem] leading-[1.7] text-[#a3a7b5]">
                  Light bent around something that gives none back. Pure physics, no engine, no
                  thrust — just geometry.
                </p>
              </figcaption>
            </figure>
          </Reveal>

          <div>
            <Legend>Fascinated by</Legend>
            <ul className="mt-6">
              {SPACE_TOPICS.map((t, i) => (
                <Reveal key={t} delay={i * 0.05}>
                  <li className="group flex items-baseline gap-5 border-b border-[#1c1e25] py-5 transition-colors duration-500 hover:border-blue">
                    <span className="font-mono text-[0.62rem] tracking-[0.2em] text-blue tnum">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="display text-[clamp(1.5rem,2.7vw,2.5rem)] text-legend transition-colors duration-500 group-hover:text-blue-light">
                      {t}
                    </span>
                  </li>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={0.15}>
              <p className="mt-8 border-l border-[#2a2c34] pl-5 font-mono text-[0.68rem] leading-[2] tracking-[0.1em] text-[#8b90a1] uppercase">
                Followed from the ground, with interest — not a profession, not an affiliation.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ═══════════════════════════════════════════ 06 · GAMING ════════════ */
export function Gaming() {
  return (
    <Section id="games">
      <SectionHead
        index="06"
        kicker="Gaming"
        title="THE WORLDS I'D LOVE TO EXPLORE."
      />

      <Reveal delay={0.1}>
        <figure className="relative mt-12 h-[220px] overflow-hidden border border-[#1c1e25] sm:h-[300px] lg:h-[360px]">
          <img
            src={IMG.gaming}
            alt="A dark hall of black tiles lit by cold blue strips, reflected in water"
            className="h-full w-full object-cover opacity-80"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(6,6,8,.9) 0%, rgba(6,6,8,.25) 60%, rgba(6,6,8,.75) 100%)",
            }}
          />
          <figcaption className="absolute bottom-5 left-5">
            <Legend>Plate 06 — Unvisited worlds</Legend>
          </figcaption>
        </figure>
      </Reveal>

      <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div>
          <Reveal>
            <Legend>Games I have played</Legend>
          </Reveal>
          <ul className="mt-6">
            {GAMES_PLAYED.map((g, i) => (
              <Reveal key={g} delay={i * 0.07}>
                <li className="group border-b border-[#1c1e25] py-4">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-[0.6rem] tracking-[0.2em] text-[#8b90a1] tnum">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="display text-[clamp(1.6rem,3vw,2.6rem)] text-legend transition-transform duration-500 group-hover:translate-x-2">
                      {g}
                    </span>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.2}>
            <p className="mt-6 font-mono text-[0.66rem] leading-[1.9] tracking-[0.12em] text-[#8b90a1] uppercase">
              Three titles. Real hours. Real frustration.
            </p>
          </Reveal>
        </div>

        <div>
          <Reveal>
            <Legend>Games I am particularly interested in</Legend>
          </Reveal>
          <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
            {GAMES_WISHLIST.map((g, i) => (
              <Reveal key={g} delay={i * 0.04}>
                <li className="group flex items-center gap-4 border-b border-[#1c1e25] py-3.5 transition-colors duration-500 hover:border-[#3a3d47]">
                  <span className="font-mono text-[0.6rem] tracking-[0.18em] text-blue tnum">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[clamp(0.98rem,1.25vw,1.15rem)] text-[#a3a7b5] transition-colors duration-500 group-hover:text-legend">
                    {g}
                  </span>
                  <span className="ml-auto h-1 w-1 bg-[#2a2c34] transition-colors duration-500 group-hover:bg-blue" />
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>

      {/* ── Elden Ring feature ─────────────────────────────────────── */}
      <Reveal delay={0.1}>
        <article className="relative mt-16 overflow-hidden border border-[#22242c]">
          <img
            src={IMG.elden}
            alt="An original dark fantasy landscape: a ruined cathedral against a cliff in fog"
            className="absolute inset-0 h-full w-full object-cover opacity-60"
            style={{ objectPosition: "50% 45%" }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(6,6,8,.55) 0%, rgba(6,6,8,.35) 35%, rgba(6,6,8,.95) 100%)",
            }}
          />
          <div className="relative z-10 flex min-h-[440px] flex-col justify-end p-6 sm:p-10 lg:min-h-[520px] lg:p-14">
            <div className="flex flex-wrap items-center gap-3">
              <Chip className="border-blue/60 text-blue-light">Special highlight</Chip>
              <Legend tick={false}>High on the wishlist</Legend>
            </div>
            <h3 className="display mt-5 text-[clamp(3rem,10vw,8.5rem)] text-legend">
              {ELDEN_RING.title}
            </h3>
            <p className="mt-5 max-w-[58ch] text-[clamp(1rem,1.3vw,1.2rem)] leading-[1.85] text-[#b6bac6]">
              {ELDEN_RING.body}
            </p>
          </div>
        </article>
      </Reveal>
      <Reveal delay={0.14}>
        <p className="mt-4 font-mono text-[0.62rem] tracking-[0.14em] text-[#8b90a1] uppercase">
          Original composition — no game artwork or logos reproduced.
        </p>
      </Reveal>
    </Section>
  );
}

/* ═════════════════════════════ 07 · ENTERTAINMENT & MUSIC ═══════════ */
export function Media() {
  return (
    <Section id="media">
      <SectionHead index="07" kicker="Entertainment & music" title="ON REPEAT. ON SCREEN." />

      <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-14">
        <div>
          <Reveal>
            <div className="border-t border-[#1c1e25] pt-6">
              <Legend>Favourite anime</Legend>
              <div className="display mt-3 text-[clamp(2.6rem,7vw,5.6rem)] text-legend">
                {MEDIA.anime}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-8 border-t border-[#1c1e25] pt-6">
              <Legend>Favourite series</Legend>
              <div className="display mt-3 text-[clamp(2.6rem,7vw,5.6rem)] text-legend">
                {MEDIA.series}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-10 border-t border-[#1c1e25] pt-6">
              <Legend>Music interests</Legend>
              <ul className="mt-5 space-y-4">
                {MEDIA.music.map((m, i) => (
                  <li key={m} className="flex items-baseline gap-4">
                    <span className="font-mono text-[0.6rem] tracking-[0.2em] text-blue tnum">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[clamp(1.02rem,1.4vw,1.25rem)] leading-[1.7] text-[#a3a7b5]">
                      {m}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="h-full">
          <figure className="relative h-full min-h-[340px] overflow-hidden border border-[#1c1e25]">
            <img
              src={IMG.sound}
              alt="A ribbon microphone silhouetted against cold blue haze and rings of light"
              className="h-full w-full object-cover opacity-85"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(6,6,8,.55) 0%, rgba(6,6,8,0) 45%, rgba(6,6,8,.9) 100%)",
              }}
            />
            <figcaption className="absolute right-5 bottom-5 left-5">
              <Legend>Plate 07 — Atmosphere over lyrics</Legend>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </Section>
  );
}

/* ═════════════════════════════════ 08 · THE COLOR BLACK ═════════════ */
const SWATCHES = [
  { hex: "#000000", name: "Absolute" },
  { hex: "#060608", name: "Obsidian" },
  { hex: "#101116", name: "Panel" },
  { hex: "#17181F", name: "Raised" },
  { hex: "#2A2C34", name: "Graphite" },
];

export function Black() {
  return (
    <Section id="black" bare className="grain relative overflow-hidden bg-black">
      <div className="absolute inset-0">
        <Parallax
          src={IMG.blackArch}
          alt="Monumental black polished slabs catching a single blade of silver light"
          className="absolute inset-0 h-full w-full"
          imgClassName="opacity-60 grayscale"
          range={70}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(75% 60% at 50% 45%, rgba(6,6,8,.45) 0%, rgba(6,6,8,.9) 70%, #000 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 py-24 sm:px-10 lg:px-14 lg:py-40 xl:px-20">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <Legend>08 — Favourite colour</Legend>
          <span className="legend">Monochrome study</span>
        </div>

        <Reveal>
          <h2 className="display word-void mt-8 text-[clamp(5rem,25vw,22rem)] leading-[0.8]">
            BLACK.
          </h2>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mt-8 max-w-[34ch] font-serif text-[clamp(1.5rem,3vw,2.6rem)] leading-[1.25] italic text-legend">
            The absence of color. Somehow, still my favorite.
          </p>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="mt-14 grid grid-cols-2 gap-px border border-[#1c1e25] bg-[#1c1e25] sm:grid-cols-3 lg:grid-cols-5">
            {SWATCHES.map((s) => (
              <div key={s.hex} className="bg-[#050506] p-4">
                <div
                  className="h-16 w-full border border-[#22242c]"
                  style={{ background: s.hex }}
                  aria-hidden
                />
                <div className="mt-3 font-mono text-[0.68rem] tracking-[0.12em] text-legend tnum">
                  {s.hex}
                </div>
                <div className="mt-1 font-mono text-[0.6rem] tracking-[0.18em] text-[#8b90a1] uppercase">
                  {s.name}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
