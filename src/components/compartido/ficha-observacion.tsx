import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FichaObservacionProps {
  href: string;
  children: ReactNode;
  className?: string;
}

/**
 * Ficha de observación: la superficie compartida por las tarjetas de contenido.
 * La forma y los radios anidados son la firma; la luz aparece solo al interactuar.
 */
export function FichaObservacion({
  href,
  children,
  className,
}: FichaObservacionProps) {
  return (
    <Link
      href={href}
      className="group block h-full rounded-[1.65rem_1.65rem_0.75rem_1.65rem] focus-ring"
    >
      <article
        className={cn(
          "relative isolate flex h-full flex-col overflow-hidden rounded-[inherit] border border-ui-card-edge bg-ui-card shadow-[var(--ui-inset-shadow)] transition-[border-color,background-color,box-shadow] duration-300 ease-out group-hover:border-ui-card-edge-hover group-hover:bg-ui-card-hover group-hover:shadow-[var(--ui-card-shadow)] motion-reduce:transition-none",
          className,
        )}
      >
        <span
          aria-hidden="true"
          className="ommatidia-field pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none"
          style={{
            WebkitMaskImage:
              "radial-gradient(ellipse at top right, black, transparent 62%)",
            maskImage:
              "radial-gradient(ellipse at top right, black, transparent 62%)",
          }}
        />
        {children}
      </article>
    </Link>
  );
}

/** Marco de placa para la imagen: repite el gesto del ojo de abeja del hero. */
export function FichaMedia({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative m-2.5 mb-0 aspect-video overflow-hidden rounded-[1.05rem_1.05rem_0.3rem_1.05rem] border border-ui-card-edge bg-surface-container",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Pie de ficha: la acción vive dentro del anillo de enfoque. */
export function FichaAccion({ children }: { children: ReactNode }) {
  return (
    <span className="flex items-center justify-between gap-5 border-t border-ui-card-edge/80 pt-4 font-label text-[0.68rem] font-bold uppercase tracking-[0.18em] text-foreground transition-colors duration-300 group-hover:text-primary">
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="grid size-8 shrink-0 place-items-center rounded-full border border-ui-card-edge bg-ui-field text-primary transition-[background-color,color,transform] duration-300 group-hover:translate-x-0.5 group-hover:border-primary group-hover:bg-primary group-hover:text-on-primary motion-reduce:transition-none"
      >
        <ArrowRight className="size-3.5" />
      </span>
    </span>
  );
}

/** Metadatos de registro, sin íconos repetidos en cada dato. */
export function FichaMeta({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-x-2.5 gap-y-1 font-label text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-on-surface-variant",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Punto de tinta que separa metadatos sin convertir cada dato en una píldora. */
export function FichaMetaDot() {
  return (
    <span
      aria-hidden="true"
      className="size-1 rounded-full bg-tertiary-ink/70"
    />
  );
}
