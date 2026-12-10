import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import heroImage from "@/assets/hero.jpg";
import { HERO_STATS, WHATS_URL } from "@/data/clinic";
import { EASE_OUT_EXPO } from "./motionTokens";
import { Reveal } from "./MotionPrimitives";
import { PinwheelMark } from "./PinwheelMark";

export function Hero() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden pb-16 pt-10 md:pb-24 md:pt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-12 lg:gap-10">
        {/* Editorial copy column */}
        <div className="lg:col-span-6">
          <Reveal immediate delay={0}>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-bold tracking-wide text-foreground/85 shadow-[0_1px_2px_color-mix(in_oklab,var(--ink)_4%,transparent)]">
              <span className="h-2 w-2 rounded-full bg-leaf" aria-hidden="true" />
              <span>Gravataí · RS · Clínica multidisciplinar</span>
            </div>
          </Reveal>

          <Reveal immediate delay={0.05} y={16}>
            <h1 className="mt-6 text-4xl font-bold leading-[1.03] text-foreground sm:text-5xl lg:text-[3.65rem]">
              O movimento que{" "}
              <span className="relative inline-block whitespace-nowrap text-ink">
                <span className="relative z-10">desenvolve</span>
                <svg
                  viewBox="0 0 220 18"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1 left-0 h-3.5 w-full"
                >
                  <motion.path
                    d="M3 12.5C58 4.5 148 3.5 217 11.5"
                    stroke="var(--primary)"
                    strokeWidth="7"
                    strokeLinecap="round"
                    initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.65, delay: 0.25, ease: EASE_OUT_EXPO }}
                  />
                </svg>
              </span>
              .
            </h1>
          </Reveal>

          <Reveal immediate delay={0.1} y={14}>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Clínica multidisciplinar com sete especialidades trabalhando juntas pelo
              desenvolvimento da criança — com acolhimento, ciência e muito brincar.
            </p>
          </Reveal>

          <Reveal immediate delay={0.15} y={12}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={WHATS_URL}
                target="_blank"
                rel="noreferrer"
                className="tactile-btn group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-ink-foreground shadow-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-base"
              >
                <span>Falar no WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#especialidades"
                className="tactile-btn group inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-sm font-bold text-foreground shadow-[0_1px_2px_color-mix(in_oklab,var(--ink)_4%,transparent)] hover:border-foreground/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-base"
              >
                <span>Conhecer especialidades</span>
                <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5" />
              </a>
            </div>
          </Reveal>

          <Reveal immediate delay={0.2} y={10}>
            <dl className="mt-11 grid max-w-md grid-cols-3 gap-6 border-t border-border/90 pt-7">
              {HERO_STATS.map((stat, idx) => {
                const dotColors = ["bg-primary", "bg-leaf", "bg-tangerine"];
                return (
                  <div key={stat.label}>
                    <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${dotColors[idx % dotColors.length]}`}
                        aria-hidden="true"
                      />
                      <span>{stat.label}</span>
                    </dt>
                    <dd className="tabular-nums mt-1.5 font-display text-2xl font-bold text-foreground sm:text-3xl">
                      {stat.value}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </Reveal>
        </div>

        {/* Photography + signature shapes & spinning pinwheel badge */}
        <div className="lg:col-span-6">
          <Reveal immediate delay={0.08} y={16}>
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, delay: 0.14, ease: EASE_OUT_EXPO }}
                className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-sun"
                aria-hidden="true"
              />
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, delay: 0.18, ease: EASE_OUT_EXPO }}
                className="absolute -bottom-6 -left-6 h-24 w-24 rounded-3xl bg-coral"
                aria-hidden="true"
              />
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.22, ease: EASE_OUT_EXPO }}
                className="absolute -left-7 top-1/3 hidden h-6 w-6 rounded-full bg-leaf lg:block"
                aria-hidden="true"
              />
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.24, ease: EASE_OUT_EXPO }}
                className="absolute -right-9 bottom-1/4 hidden h-10 w-10 rounded-2xl bg-tangerine lg:block"
                aria-hidden="true"
              />

              <img
                src={heroImage}
                alt="Terapeuta brincando com criança na clínica"
                className="relative aspect-[4/3] w-full rounded-[2rem] object-cover shadow-elevated"
              />

              <div className="relative mt-4 flex items-center gap-3 rounded-2xl border border-border/80 bg-card/95 p-3 pr-5 shadow-card backdrop-blur-sm sm:absolute sm:-bottom-5 sm:right-5 sm:mt-0">
                <PinwheelMark className="animate-spin-slow h-10 w-10 shrink-0" />
                <div className="text-sm">
                  <b>Atendimento integrado</b>
                  <br />
                  <span className="text-muted-foreground">equipe que conversa entre si</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
