import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { BEYOND_CATEGORIES, INSPIRATION, QUOTE_CLAUSES, SOCIAL_PLACEHOLDERS } from "@/data";
import { Chip, EASE, Legend, Reveal, Section, SectionHead } from "@/ui";

/* ═══════════════════════════════════ 09 · INSPIRATION ═══════════════ */
export function Inspiration() {
  return (
    <Section id="inspiration">
      <SectionHead index="09" kicker="Inspiration" title="THINGS THAT MOVE ME." />

      <div className="mt-14">
        {INSPIRATION.map((t, i) => (
          <Reveal key={t.tag} delay={i * 0.09}>
            <article
              className={`group grid gap-4 border-t py-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12 lg:py-11 ${
                t.accent ? "border-[#4a3f27]" : "border-[#1c1e25]"
              }`}
            >
              <div className="flex items-baseline gap-4 lg:block">
                <span
                  className={`font-mono text-[0.62rem] tracking-[0.2em] tnum ${
                    t.accent ? "text-brass" : "text-blue"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3
                  className={`display mt-0 text-[clamp(2.2rem,5vw,4.2rem)] lg:mt-3 ${
                    t.accent ? "word-brass" : "text-legend"
                  }`}
                >
                  {t.tag}
                </h3>
              </div>
              <p
                className={`max-w-[58ch] self-center text-[clamp(1.05rem,1.55vw,1.35rem)] leading-[1.8] ${
                  t.accent ? "text-legend" : "text-[#a3a7b5]"
                }`}
              >
                {t.body}
              </p>
            </article>
          </Reveal>
        ))}
        <div className="border-t border-[#1c1e25]" />
      </div>

      <Reveal delay={0.2}>
        <p className="mt-8 max-w-[52ch] font-mono text-[0.66rem] leading-[2] tracking-[0.12em] text-[#8b90a1] uppercase">
          Kept deliberately general — no private details, no names, nothing beyond what was
          shared.
        </p>
      </Reveal>
    </Section>
  );
}

/* ═════════════════════════ 10 · A THOUGHT TO REMEMBER ════════════════ */
const quoteParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.5, delayChildren: 0.25 } },
};
/* opacity only: these are inline spans, and inline boxes cannot be transformed */
const quoteChild = {
  hidden: { opacity: 0.08 },
  show: { opacity: 1, transition: { duration: 1.3, ease: EASE } },
};

export function Thought() {
  return (
    <Section id="thought" bare className="grain relative flex min-h-[100svh] items-center overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 55% at 22% 30%, rgba(200,169,106,.10) 0%, rgba(6,6,8,0) 65%), radial-gradient(50% 45% at 85% 80%, rgba(76,141,255,.07) 0%, rgba(6,6,8,0) 70%), #050506",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(201,203,212,.045) 0px, rgba(201,203,212,.045) 1px, transparent 1px, transparent 4px)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 py-24 sm:px-10 lg:px-14 xl:px-20">
        <div className="grid gap-8 lg:grid-cols-[150px_minmax(0,1fr)] lg:gap-12">
          <div>
            <div className="display text-[2.4rem] leading-none text-[#6f7484] lg:text-[3.2rem]">
              10
            </div>
            <div className="mt-3 h-px w-9 bg-brass" />
            <div className="legend mt-3 block leading-[1.9]">A thought to remember</div>
          </div>

          <div>
            <motion.blockquote
              variants={quoteParent}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              className="max-w-[36ch] font-serif text-[clamp(1.35rem,2.7vw,2.7rem)] leading-[1.45] text-legend"
            >
              <span className="mr-1 font-serif text-[2.2em] leading-none text-brass align-[-0.3em]">
                “
              </span>
              {QUOTE_CLAUSES.map((c, i) => (
                <motion.span key={c} variants={quoteChild}>
                  {c}
                  {i < QUOTE_CLAUSES.length - 1 ? " " : ""}
                </motion.span>
              ))}
              <span className="text-brass">”</span>
            </motion.blockquote>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.4, delay: 2.6, ease: EASE }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <span className="h-px w-14 bg-brass" aria-hidden />
              <span className="font-mono text-[0.7rem] tracking-[0.24em] text-brass uppercase">
                Author unknown
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.4, delay: 3.1, ease: EASE }}
              className="mt-8 max-w-[54ch] font-mono text-[0.66rem] leading-[2] tracking-[0.12em] text-[#8b90a1] uppercase"
            >
              Read it once more before you scroll on.
            </motion.p>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ═════════════════════════════ 11 · BEYOND THE CLASSROOM ════════════ */
export function Beyond() {
  return (
    <Section id="beyond">
      <SectionHead
        index="11"
        kicker="Beyond the classroom"
        title="THE PART THAT ISN'T WRITTEN YET."
        lead="This section is built to grow. Nothing has been added here yet — deliberately. Categories are placeholders until Minhaj decides what belongs in them."
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {BEYOND_CATEGORIES.map((c, i) => (
          <Reveal key={c} delay={i * 0.06}>
            <article className="outline-plate group relative flex min-h-[220px] flex-col justify-between bg-[#08090c] p-6 transition-colors duration-500 hover:border-[#4c8dff]/50">
              <div className="flex items-start justify-between">
                <span className="font-mono text-[0.62rem] tracking-[0.2em] text-blue tnum">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="display text-[1.6rem] leading-none text-[#565b6b] transition-colors duration-500 group-hover:text-blue">
                  +
                </span>
              </div>
              <div>
                <h3 className="display text-[clamp(1.5rem,2.4vw,2.1rem)] text-legend">{c}</h3>
                <div className="mt-4 h-px w-full bg-[#1c1e25]" />
                <div className="mt-3 font-mono text-[0.6rem] leading-[1.9] tracking-[0.16em] text-[#8b90a1] uppercase">
                  Awaiting content
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.15}>
        <div className="mt-10 flex flex-col gap-4 border border-[#1c1e25] bg-[#0a0b0e] p-6 sm:flex-row sm:items-center sm:gap-8">
          <Chip>How to extend</Chip>
          <p className="text-[0.98rem] leading-[1.8] text-[#a3a7b5]">
            Add a category, a line of text and — if you want — an image. The grid, the type and
            the motion stay exactly as they are. No redesign required.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}

/* ═══════════════════════════════════════ 12 · CONTACT ═══════════════ */
export function Contact() {
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <Section id="contact">
      <SectionHead
        index="12"
        kicker="Contact"
        title="SAY HELLO."
        lead="No phone numbers, no student IDs, no private addresses. Only what has been approved for public view goes here."
      />

      <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
        <div>
          <Legend>Message</Legend>
          {sent ? (
            <div className="mt-6 border border-blue/40 bg-[#0b1120] p-6">
              <div className="font-mono text-[0.72rem] leading-[2] tracking-[0.14em] text-blue-light uppercase">
                Message held locally — nothing was sent.
              </div>
              <p className="mt-3 max-w-[52ch] text-[0.98rem] leading-[1.8] text-[#a3a7b5]">
                This page has no server attached, so nothing leaves your browser. Minhaj will add
                an approved way to reach him when he is ready to.
              </p>
              <button
                onClick={() => setSent(false)}
                className="mt-5 font-mono text-[0.63rem] tracking-[0.2em] text-dim uppercase underline underline-offset-4 hover:text-legend"
              >
                Write another
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="mt-6">
              <label className="block">
                <span className="legend">Your name</span>
                <input
                  required
                  type="text"
                  placeholder="Classmate, teacher, family…"
                  className="mt-2 w-full border-b border-[#2a2c34] bg-transparent py-3 text-[1.05rem] text-legend placeholder:text-[#8b90a1] focus:border-blue focus:outline-none"
                />
              </label>
              <label className="mt-7 block">
                <span className="legend">Message</span>
                <textarea
                  required
                  rows={4}
                  placeholder="Say something kind, or something honest."
                  className="mt-2 w-full resize-none border-b border-[#2a2c34] bg-transparent py-3 text-[1.05rem] leading-[1.7] text-legend placeholder:text-[#8b90a1] focus:border-blue focus:outline-none"
                />
              </label>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  type="submit"
                  className="group relative overflow-hidden border border-[#33363f] px-7 py-3.5 font-mono text-[0.66rem] tracking-[0.24em] text-legend uppercase transition-colors duration-500 hover:border-blue"
                >
                  <span className="relative z-10">Send</span>
                  <span className="absolute inset-0 origin-left scale-x-0 bg-blue-deep transition-transform duration-500 group-hover:scale-x-100" />
                </button>
                <span className="font-mono text-[0.6rem] leading-[1.9] tracking-[0.14em] text-[#8b90a1] uppercase">
                  Placeholder form · no data transmitted
                </span>
              </div>
            </form>
          )}
        </div>

        <div>
          <Legend>Approved public profiles</Legend>
          <ul className="mt-6">
            {SOCIAL_PLACEHOLDERS.map((s, i) => (
              <li
                key={s.label}
                className="flex items-center justify-between gap-4 border-b border-dashed border-[#2a2c34] py-4"
              >
                <span className="flex items-center gap-4">
                  <span className="font-mono text-[0.6rem] tracking-[0.2em] text-[#8b90a1] tnum">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[0.7rem] tracking-[0.18em] text-legend uppercase">
                    {s.label}
                  </span>
                </span>
                <span className="font-mono text-[0.62rem] tracking-[0.12em] text-[#8b90a1] uppercase">
                  {s.value}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 border border-[#1c1e25] bg-[#0a0b0e] p-6">
            <Legend>Privacy</Legend>
            <p className="mt-4 text-[0.98rem] leading-[1.85] text-[#a3a7b5]">
              This site publishes no phone numbers, no email addresses, no roll or ID numbers, no
              home address, and no photograph that has not been supplied and approved for
              publication.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ═════════════════════════════════════════ COLOPHON ═════════════════ */
export function Colophon() {
  return (
    <footer className="border-t border-[#16181e] px-6 py-12 sm:px-10 lg:px-14 xl:px-20">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="display text-[clamp(1.8rem,3vw,2.6rem)] text-legend">
            MD MINHAJ UDDIN
          </div>
          <div className="mt-2 font-serif text-[1.15rem] italic text-dim">Just Minhaj.</div>
        </div>
        <div className="flex flex-col gap-2 sm:items-end">
          <span className="legend">Class XI · HSC 2028</span>
          <span className="font-mono text-[0.6rem] tracking-[0.16em] text-[#8b90a1] uppercase">
            A personal introduction, not a résumé.
          </span>
        </div>
      </div>
    </footer>
  );
}
