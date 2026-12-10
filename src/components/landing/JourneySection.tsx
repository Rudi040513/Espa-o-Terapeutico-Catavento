import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { JOURNEY_STEPS, PILLARS } from "@/data/clinic";
import { cn } from "@/lib/utils";
import { Reveal } from "./MotionPrimitives";

export function JourneySection() {
  const listRef = useRef<HTMLOListElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 80%", "end 55%"],
  });

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.5,
  });

  return (
    <section id="sobre" className="py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-5 lg:grid-cols-12 lg:gap-14">
        {/* Sticky editorial narrative */}
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-coral">
              Sobre a Catavento
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-[1.08] text-foreground sm:text-4xl">
              Como um catavento, cada cor gira junto
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Somos um espaço terapêutico onde diferentes especialidades se unem em torno de cada
              criança. Atendemos crianças com TEA, atrasos no desenvolvimento, dificuldades de
              aprendizagem e outras condições, sempre com a família por perto.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 text-sm font-bold text-foreground shadow-[0_1px_2px_color-mix(in_oklab,var(--ink)_4%,transparent)]"
                >
                  <span
                    className={cn("h-2.5 w-2.5 shrink-0 rounded-full", pillar.dotClass)}
                    aria-hidden="true"
                  />
                  <span>{pillar.title}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Progressive care timeline */}
        <div className="lg:col-span-7">
          <ol ref={listRef} className="relative space-y-5 pl-6 sm:pl-8">
            {/* Background track */}
            <span
              aria-hidden="true"
              className="absolute bottom-8 left-6 top-8 w-px bg-border sm:left-6"
            />
            {/* Scroll-linked progress line (GPU scaleY only) */}
            {!prefersReduced && (
              <motion.span
                aria-hidden="true"
                style={{ scaleY: lineScaleY }}
                className="absolute bottom-8 left-6 top-8 w-px origin-top bg-ink will-change-transform sm:left-6"
              />
            )}

            {JOURNEY_STEPS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05} y={14}>
                <li className="relative flex gap-5 rounded-3xl border border-border bg-card p-6 shadow-card sm:p-7">
                  <span
                    className={cn(
                      "tabular-nums relative z-10 -ml-12 grid h-12 w-12 shrink-0 place-items-center rounded-2xl font-display text-base font-bold ring-4 ring-background sm:-ml-14",
                      item.toneClass,
                    )}
                  >
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-foreground sm:text-xl">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
