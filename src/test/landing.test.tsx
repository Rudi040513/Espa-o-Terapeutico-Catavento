import { fireEvent, render, screen } from "@testing-library/react";
import { MotionConfig } from "motion/react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { FaqSection } from "@/components/landing/FaqSection";
import { Header } from "@/components/landing/Header";
import { PlansSection } from "@/components/landing/PlansSection";
import { ServicesSection } from "@/components/landing/ServicesSection";

beforeAll(() => {
  if (!window.matchMedia) {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });
  }

  if (!window.IntersectionObserver) {
    window.IntersectionObserver = class IntersectionObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return [];
      }
      root = null;
      rootMargin = "";
      thresholds = [];
    };
  }
});

describe("Landing interactive sections", () => {
  it("switches active specialty tab and panel details", () => {
    render(
      <MotionConfig reducedMotion="always">
        <ServicesSection />
      </MotionConfig>,
    );

    const musicTab = screen.getByRole("tab", { name: /Musicoterapia/i });
    expect(musicTab).toHaveAttribute("aria-selected", "false");

    fireEvent.click(musicTab);

    expect(musicTab).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByText(/A música como ferramenta de comunicação, regulação emocional/i),
    ).toBeInTheDocument();
  });

  it("toggles FAQ accordion items smoothly with aria-expanded", () => {
    render(
      <MotionConfig reducedMotion="always">
        <FaqSection />
      </MotionConfig>,
    );

    const firstQuestion = screen.getByRole("button", {
      name: /Vocês atendem crianças com TEA\?/i,
    });
    const secondQuestion = screen.getByRole("button", {
      name: /Quais planos de saúde são aceitos\?/i,
    });

    expect(firstQuestion).toHaveAttribute("aria-expanded", "true");
    expect(secondQuestion).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(secondQuestion);

    expect(firstQuestion).toHaveAttribute("aria-expanded", "false");
    expect(secondQuestion).toHaveAttribute("aria-expanded", "true");
  });

  it("toggles mobile header navigation", () => {
    render(
      <MotionConfig reducedMotion="always">
        <Header />
      </MotionConfig>,
    );

    const menuButton = screen.getByRole("button", { name: /Abrir menu/i });
    expect(menuButton).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(menuButton);
    expect(screen.getByRole("button", { name: /Fechar menu/i })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  });

  it("renders all five health plan logos and private care card", () => {
    render(
      <MotionConfig reducedMotion="always">
        <PlansSection />
      </MotionConfig>,
    );

    for (const planName of ["Onmed", "Danamed", "Verte Saúde", "GKN Saúde", "Amil"]) {
      expect(screen.getByAltText(planName)).toBeInTheDocument();
    }
    expect(screen.getByText(/Atendimento Particular/i)).toBeInTheDocument();
  });
});
