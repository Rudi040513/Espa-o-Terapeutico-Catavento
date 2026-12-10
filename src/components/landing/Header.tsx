import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import logoMark from "@/assets/catavento-logo-mark.png";
import { NAV_LINKS, WHATS_URL } from "@/data/clinic";
import { EASE_OUT_EXPO, SPRING_SNAPPY } from "./motionTokens";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  return (
    <header className="relative z-40 border-b border-border bg-background">
      <div className="bg-rainbow h-1.5 w-full" />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <a
          href="#"
          className="flex min-w-0 items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <img src={logoMark} alt="Catavento" className="h-14 w-auto shrink-0" />
          <span className="leading-tight">
            <span className="block font-display text-xl font-bold tracking-tight text-foreground">
              Catavento
            </span>
            <span className="block text-xs font-medium text-muted-foreground">
              Espaço Terapêutico
            </span>
          </span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-1 rounded-full border border-border/70 bg-card/70 p-1 shadow-[0_1px_2px_color-mix(in_oklab,var(--ink)_4%,transparent)] md:flex"
          onMouseLeave={() => setHoveredHref(null)}
        >
          {NAV_LINKS.map((item) => {
            const isHovered = hoveredHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHoveredHref(item.href)}
                onFocus={() => setHoveredHref(item.href)}
                className="relative rounded-full px-4 py-1.5 text-sm font-semibold text-foreground/85 transition-colors duration-150 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
              >
                {isHovered && (
                  <motion.span
                    layoutId="header-nav-pill"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-full bg-surface-warm"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <a
            href={WHATS_URL}
            target="_blank"
            rel="noreferrer"
            className="tactile-btn group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-ink-foreground shadow-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <span>Agendar avaliação</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <button
          type="button"
          className="tactile-btn inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground md:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Menu mobile"
            initial={{ opacity: 0, y: -6, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.985 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            className="origin-top border-t border-border/80 bg-background/95 px-5 pb-5 pt-3 backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-base font-semibold text-foreground/90 transition-colors active:bg-surface-warm"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={WHATS_URL}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileOpen(false)}
                className="tactile-btn mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-ink-foreground"
              >
                <span>Agendar avaliação</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
