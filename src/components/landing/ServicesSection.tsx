import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SERVICES, WHATS_URL } from "@/data/clinic";
import { cn } from "@/lib/utils";
import { EASE_OUT_EXPO, SPRING_SNAPPY } from "./motionTokens";
import { Reveal } from "./MotionPrimitives";

export function ServicesSection() {
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(() => SERVICES[0]?.id ?? "fonoaudiologia");
  const activeService = SERVICES.find((s) => s.id === activeId) ?? SERVICES[0];

  if (!activeService) {
    return null;
  }

  return (
    <section id="especialidades" className="relative bg-ink py-20 text-ink-foreground md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-primary">
              Nossas especialidades
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold leading-[1.08] sm:text-4xl lg:text-[2.75rem]">
              Um olhar completo para cada fase do desenvolvimento
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="max-w-sm text-sm leading-relaxed text-ink-foreground/70 sm:text-base">
              Sete áreas trabalhando de forma integrada para construir autonomia, comunicação e
              vínculo no ritmo de cada criança.
            </p>
          </Reveal>
        </div>

        {/* Interactive Master-Detail layout */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Selector rail */}
          <div
            role="tablist"
            aria-label="Especialidades terapêuticas"
            className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
          >
            {SERVICES.map((service) => {
              const isSelected = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`panel-${service.id}`}
                  id={`tab-${service.id}`}
                  onClick={() => setActiveId(service.id)}
                  className={cn(
                    "tactile-btn relative flex w-full items-center justify-between gap-4 rounded-2xl px-4 py-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                    isSelected
                      ? "text-ink-foreground"
                      : "border border-ink-foreground/8 bg-ink-foreground/[0.03] text-ink-foreground/70 hover:bg-ink-foreground/[0.06] hover:text-ink-foreground",
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="active-specialty-surface"
                      transition={SPRING_SNAPPY}
                      className={cn(
                        "absolute inset-0 rounded-2xl border bg-ink-elevated shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]",
                        service.borderActiveClass,
                      )}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-3.5">
                    <span
                      className={cn(
                        "tabular-nums grid h-8 w-8 shrink-0 place-items-center rounded-xl font-display text-xs font-bold transition-transform duration-200",
                        isSelected
                          ? service.badgeClass
                          : "bg-ink-foreground/10 text-ink-foreground/80",
                      )}
                    >
                      {service.code}
                    </span>
                    <span className="font-display text-base font-semibold sm:text-lg">
                      {service.name}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "relative z-10 h-2 w-2 shrink-0 rounded-full transition-opacity duration-200",
                      service.dotClass,
                      isSelected ? "opacity-100" : "opacity-35",
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Detail stage */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-[2rem] border border-ink-foreground/12 bg-ink-elevated p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:p-10">
              <motion.div
                key={activeService.id}
                role="tabpanel"
                id={`panel-${activeService.id}`}
                aria-labelledby={`tab-${activeService.id}`}
                initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold",
                      activeService.badgeClass,
                    )}
                  >
                    <span className="tabular-nums">{activeService.code}</span>
                    <span>·</span>
                    <span>{activeService.focusLabel}</span>
                  </span>
                </div>

                <h3 className="mt-6 text-3xl font-bold text-ink-foreground sm:text-4xl">
                  {activeService.name}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-ink-foreground/80 sm:text-lg">
                  {activeService.summary}
                </p>

                <div className="mt-8 border-t border-ink-foreground/10 pt-6">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-foreground/55">
                    O que trabalhamos nas sessões
                  </p>
                  <ul className="mt-4 space-y-3">
                    {activeService.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-3 text-sm leading-relaxed text-ink-foreground/85 sm:text-base"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>

              <div className="mt-10 flex flex-col justify-between gap-4 rounded-2xl border border-ink-foreground/10 bg-ink/55 p-5 sm:flex-row sm:items-center">
                <div>
                  <p className="font-display text-base font-bold text-ink-foreground">
                    Não sabe por onde começar?
                  </p>
                  <p className="text-xs text-ink-foreground/65 sm:text-sm">
                    Nossa avaliação inicial identifica o melhor caminho para a criança.
                  </p>
                </div>
                <a
                  href={WHATS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="tactile-btn group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span>Agendar avaliação</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
