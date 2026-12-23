import { cambiarTema } from "@/actions/theme";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  currentTheme: Theme;
  /** En la cabecera la etiqueta aparece desde lg; en el menú móvil, siempre. */
  showLabel?: "responsive" | "always";
}

/** Ojo humano frente a ojo compuesto: el selector de visión es la marca. */
function VisionGlyph({ theme }: { theme: Theme }) {
  if (theme === "light") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="size-4.5"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M2.75 12c2.55-3.55 5.65-5.3 9.25-5.3s6.7 1.75 9.25 5.3c-2.55 3.55-5.65 5.3-9.25 5.3S5.3 15.55 2.75 12Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="12" r="2.7" fill="currentColor" />
        <circle cx="12.9" cy="11.1" r="0.7" fill="var(--background)" />
      </svg>
    );
  }

  const ommatidia = [
    [12, 12],
    [12, 5.2],
    [17.9, 8.6],
    [17.9, 15.4],
    [12, 18.8],
    [6.1, 15.4],
    [6.1, 8.6],
  ];

  return (
    <svg
      viewBox="0 0 24 24"
      className="size-5"
      fill="currentColor"
      aria-hidden="true"
    >
      {ommatidia.map(([cx, cy], index) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r={index === 0 ? 2.8 : 2.15}
          opacity={index === 0 ? 1 : 0.82}
        />
      ))}
      <circle cx="12" cy="12" r="1.25" fill="var(--background)" opacity="0.7" />
    </svg>
  );
}

export function ThemeToggle({
  currentTheme,
  showLabel = "responsive",
}: ThemeToggleProps) {
  const nextTheme: Theme = currentTheme === "dark" ? "light" : "dark";
  const visionActual = currentTheme === "dark" ? "De abeja" : "Humana";
  const visionDestino =
    nextTheme === "dark" ? "vista de abeja" : "vista humana";
  const tooltipText =
    currentTheme === "light"
      ? "Cambiar a visión ultravioleta de abeja"
      : "Cambiar a visión humana común";
  const labelVisibility = showLabel === "always" ? "flex" : "hidden lg:flex";

  return (
    <form action={cambiarTema}>
      <input type="hidden" name="theme" value={nextTheme} />
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            type="submit"
            variant="outline"
            size="icon"
            aria-label={`Cambiar a ${visionDestino}`}
            className={cn(
              "group/vision h-11 gap-2 rounded-full p-1.5 text-base shadow-none",
              showLabel === "always" ? "w-auto pr-4" : "lg:w-auto lg:pr-4",
            )}
          >
            <span
              className={cn(
                "grid size-8 shrink-0 place-items-center rounded-full border transition-[transform,background-color,border-color,color] duration-300 group-hover/vision:scale-105 motion-reduce:transition-none",
                currentTheme === "dark"
                  ? "border-tertiary/40 bg-tertiary/10 text-tertiary-ink"
                  : "border-primary/25 bg-primary/15 text-primary",
              )}
            >
              <VisionGlyph theme={currentTheme} />
            </span>
            <span
              className={cn(
                labelVisibility,
                "flex-col items-start pr-1 text-left leading-none",
              )}
            >
              <span className="font-label text-[0.56rem] font-bold uppercase tracking-[0.18em] text-on-surface-variant">
                Vista
              </span>
              <span className="mt-1 font-label text-[0.68rem] font-bold uppercase tracking-[0.14em] text-foreground">
                {visionActual}
              </span>
            </span>
          </Button>
        </TooltipTrigger>
        <TooltipContent side="bottom">{tooltipText}</TooltipContent>
      </Tooltip>
    </form>
  );
}
