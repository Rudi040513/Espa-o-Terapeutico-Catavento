import { ArrowUpRight, Copy, Instagram, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import logoFull from "@/assets/catavento-logo-full.png";
import {
  ADDRESS,
  INSTA_HANDLE,
  INSTA_URL,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATS_DISPLAY,
  WHATS_URL,
} from "@/data/clinic";
import { Reveal } from "./MotionPrimitives";

export function ContactSection() {
  const copyText = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      toast.success(`${label} copiado para a área de transferência.`);
    } catch {
      toast.error(`Não foi possível copiar o ${label.toLowerCase()}.`);
    }
  };

  return (
    <section id="contato" className="px-5 pb-20">
      <Reveal>
        <div className="mx-auto grid max-w-6xl gap-10 overflow-hidden rounded-[2.25rem] border border-ink-foreground/10 bg-ink p-8 text-ink-foreground shadow-elevated md:grid-cols-12 md:p-12 lg:p-14">
          <div className="flex flex-col justify-between md:col-span-7">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-accent">
                Agendamento
              </p>
              <h2 className="mt-3 max-w-xl text-3xl font-bold leading-[1.08] sm:text-4xl">
                Vamos conversar sobre o desenvolvimento do seu pequeno?
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-foreground/70 sm:text-base">
                Nossa equipe acolhe a sua família desde o primeiro contato para orientar a melhor
                avaliação.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={WHATS_URL}
                target="_blank"
                rel="noreferrer"
                className="tactile-btn group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-base"
              >
                <span>WhatsApp {WHATS_DISPLAY}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={PHONE_HREF}
                className="tactile-btn inline-flex items-center justify-center gap-2 rounded-full border border-ink-foreground/20 bg-ink-elevated px-6 py-3.5 text-sm font-bold text-ink-foreground hover:border-ink-foreground/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-base"
              >
                <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                <span className="tabular-nums">{PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>

          <dl className="grid gap-5 rounded-3xl border border-ink-foreground/10 bg-ink-elevated p-6 sm:p-7 md:col-span-5">
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-primary">Endereço</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-ink-foreground/90">{ADDRESS}</dd>
              <div className="mt-2.5 flex flex-wrap items-center gap-3">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-sun hover:underline"
                >
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ver no mapa</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyText(ADDRESS, "Endereço")}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-foreground/65 transition-colors hover:text-ink-foreground"
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copiar endereço</span>
                </button>
              </div>
            </div>

            <div className="border-t border-ink-foreground/10 pt-4">
              <dt className="text-xs font-bold uppercase tracking-wider text-leaf">Horário</dt>
              <dd className="tabular-nums mt-1.5 text-sm text-ink-foreground/90">
                Segunda a sexta, das 08h às 19h
              </dd>
            </div>

            <div className="border-t border-ink-foreground/10 pt-4">
              <dt className="text-xs font-bold uppercase tracking-wider text-tangerine">
                Instagram
              </dt>
              <dd className="mt-1.5">
                <a
                  href={INSTA_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-ink-foreground/90 transition-colors hover:text-ink-foreground hover:underline"
                >
                  <Instagram className="h-4 w-4 text-tangerine" aria-hidden="true" />
                  <span>{INSTA_HANDLE}</span>
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border/80 bg-background pb-8 pt-10 text-center">
      <div className="mx-auto max-w-6xl px-5">
        <img
          src={logoFull}
          alt="Catavento Espaço Terapêutico — O movimento que desenvolve"
          className="mx-auto h-32 w-auto"
          loading="lazy"
        />
        <p className="mt-4 text-sm text-muted-foreground">
          © {new Date().getFullYear()} Catavento Espaço Terapêutico · Gravataí, RS
        </p>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      href={WHATS_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar pelo WhatsApp"
      className="tactile-btn fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full border border-ink/10 bg-accent text-accent-foreground shadow-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9 0-1.4.7-2 1-2.3.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.6-.1 1.2Z" />
      </svg>
    </a>
  );
}
