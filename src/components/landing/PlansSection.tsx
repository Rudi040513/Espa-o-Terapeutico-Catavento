import { ArrowUpRight, CheckCircle2, Phone } from "lucide-react";
import { HEALTH_PLANS, PHONE_DISPLAY, PHONE_HREF, WHATS_URL } from "@/data/clinic";
import { cn } from "@/lib/utils";
import { Reveal } from "./MotionPrimitives";

const PLAN_BENEFITS = [
  "Conferência rápida de cobertura antes da avaliação",
  "Orientação prática para guias e autorizações",
  "Opção particular com agendamento direto",
] as const;

export function PlansSection() {
  return (
    <section id="planos" className="border-y border-border/70 bg-surface-warm py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-12 lg:gap-12">
        {/* Editorial narrative & CTA */}
        <div className="lg:col-span-5">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-flame">Convênios</p>
            <h2 className="mt-3 text-3xl font-bold leading-[1.08] text-foreground sm:text-4xl">
              Planos que aceitamos
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Atendemos pelos principais planos da região e também de forma particular, facilitando
              o início do acompanhamento da criança.
            </p>
          </Reveal>

          <Reveal delay={0.06}>
            <ul className="mt-6 space-y-2.5">
              {PLAN_BENEFITS.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2.5 text-sm font-medium text-foreground/85"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden="true" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={WHATS_URL}
                target="_blank"
                rel="noreferrer"
                className="tactile-btn group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-ink-foreground shadow-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-base"
              >
                <span>Consultar meu plano</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={PHONE_HREF}
                className="tactile-btn inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-5 py-3.5 text-sm font-bold text-foreground shadow-[0_1px_2px_color-mix(in_oklab,var(--ink)_4%,transparent)] hover:border-foreground/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <Phone className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                <span className="tabular-nums">{PHONE_DISPLAY}</span>
              </a>
            </div>
          </Reveal>
        </div>

        {/* Clean 3x2 Optical Partner Logo Grid */}
        <div className="lg:col-span-7">
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4">
            {HEALTH_PLANS.map((plan, idx) => (
              <Reveal key={plan.id} delay={idx * 0.035} y={12}>
                <div className="flex h-36 items-center justify-center rounded-3xl border border-border/90 bg-card p-6 shadow-card">
                  <img
                    src={plan.logo}
                    alt={plan.name}
                    className={cn("w-auto object-contain", plan.logoClass)}
                    loading="lazy"
                  />
                </div>
              </Reveal>
            ))}

            {/* 6th slot: Private care option */}
            <Reveal delay={HEALTH_PLANS.length * 0.035} y={12}>
              <div className="flex h-36 flex-col items-center justify-center rounded-3xl border border-dashed border-foreground/20 bg-background/85 p-6 text-center">
                <p className="font-display text-lg font-bold leading-tight text-foreground">
                  Atendimento Particular
                </p>
                <p className="mt-1.5 text-xs font-medium text-muted-foreground">
                  Agendamento direto
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
