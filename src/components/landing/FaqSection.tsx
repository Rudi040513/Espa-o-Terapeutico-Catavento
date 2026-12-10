import { useState } from "react";
import { Plus } from "lucide-react";
import { FAQS } from "@/data/clinic";
import { cn } from "@/lib/utils";
import { Reveal } from "./MotionPrimitives";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-5">
        <Reveal>
          <p className="text-center text-sm font-bold uppercase tracking-[0.14em] text-muted-foreground">
            Perguntas frequentes
          </p>
          <h2 className="mt-3 text-center text-3xl font-bold text-foreground sm:text-4xl">
            Dúvidas frequentes
          </h2>
        </Reveal>

        <div className="mt-10 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const triggerId = `faq-trigger-${idx}`;

            return (
              <Reveal key={item.question} delay={idx * 0.04} y={10}>
                <div
                  className={cn(
                    "rounded-2xl border bg-card transition-colors duration-200",
                    isOpen
                      ? "border-foreground/20 shadow-card"
                      : "border-border hover:border-foreground/15",
                  )}
                >
                  <button
                    type="button"
                    id={triggerId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 rounded-2xl p-5 text-left font-display text-base font-bold text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:px-6 sm:text-lg"
                  >
                    <span>{item.question}</span>
                    <span
                      className={cn(
                        "grid h-8 w-8 shrink-0 place-items-center rounded-full bg-surface-warm transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]",
                        item.accentClass,
                        isOpen && "rotate-45",
                      )}
                      aria-hidden="true"
                    >
                      <Plus className="h-4 w-4 stroke-[2.5]" />
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    data-open={isOpen}
                    className="accordion-panel"
                  >
                    <div>
                      <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground sm:px-6 sm:text-base">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
