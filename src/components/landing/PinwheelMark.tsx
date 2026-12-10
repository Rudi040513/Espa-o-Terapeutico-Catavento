import { cn } from "@/lib/utils";

interface PinwheelMarkProps {
  className?: string;
}

/**
 * Six-blade geometric pinwheel matching the original Catavento brand mark.
 */
export function PinwheelMark({ className }: PinwheelMarkProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn("select-none", className)} aria-hidden="true">
      <path d="M50 50 L50 5 A45 45 0 0 1 88.97 27.5 Z" className="fill-primary" />
      <path d="M50 50 L88.97 27.5 A45 45 0 0 1 88.97 72.5 Z" className="fill-accent" />
      <path d="M50 50 L88.97 72.5 A45 45 0 0 1 50 95 Z" className="fill-leaf" />
      <path d="M50 50 L50 95 A45 45 0 0 1 11.03 72.5 Z" className="fill-sun" />
      <path d="M50 50 L11.03 72.5 A45 45 0 0 1 11.03 27.5 Z" className="fill-tangerine" />
      <path d="M50 50 L11.03 27.5 A45 45 0 0 1 50 5 Z" className="fill-coral" />
      <circle cx="50" cy="50" r="6" className="fill-ink" />
    </svg>
  );
}
