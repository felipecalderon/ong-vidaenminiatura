import { cn } from "@/lib/utils";

interface MedidorFirmasProps {
  cantidad: number;
  meta: number;
  etiqueta?: string;
  mostrarFaltan?: boolean;
  className?: string;
}

/**
 * Regla de campo para firmas: cifra protagonista, meta escrita y marcas
 * cada 25%. El número y el porcentaje son la información; la barra es su medida.
 */
export function MedidorFirmas({
  cantidad,
  meta,
  etiqueta = "Apoyos",
  mostrarFaltan = false,
  className,
}: MedidorFirmasProps) {
  const metaSegura = Math.max(meta, 1);
  const progreso = Math.min(Math.max((cantidad / metaSegura) * 100, 0), 100);
  const faltan = Math.max(meta - cantidad, 0);

  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex items-end justify-between gap-4">
        <div>
          <span className="block font-label text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-on-surface-variant">
            {etiqueta}
          </span>
          <span className="font-headline text-3xl font-black leading-none tabular-nums tracking-[-0.04em]">
            {cantidad.toLocaleString("es-CL")}
          </span>
        </div>
        <span className="pb-0.5 text-right font-label text-[0.62rem] uppercase tracking-[0.14em] text-on-surface-variant">
          Meta {meta.toLocaleString("es-CL")}
        </span>
      </div>

      <div
        role="progressbar"
        aria-label="Progreso de firmas"
        aria-valuemin={0}
        aria-valuemax={metaSegura}
        aria-valuenow={Math.min(cantidad, metaSegura)}
        aria-valuetext={`${cantidad.toLocaleString("es-CL")} de ${meta.toLocaleString("es-CL")} firmas`}
        className="relative h-2.5 w-full overflow-hidden rounded-full border border-ui-card-edge bg-surface-container-lowest"
      >
        <div
          className="relative h-full rounded-full bg-tertiary transition-[width] duration-1000 ease-out motion-reduce:transition-none"
          style={{ width: `${progreso}%` }}
        />
        {["25%", "50%", "75%"].map((posicion) => (
          <span
            key={posicion}
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-px bg-ui-card-edge/70"
            style={{ left: posicion }}
          />
        ))}
      </div>

      <div className="flex items-center justify-between gap-4 font-label text-[0.68rem] font-bold uppercase tracking-[0.16em]">
        <span className="text-tertiary-ink">
          {Math.round(progreso)}% completado
        </span>
        {mostrarFaltan && (
          <span className="text-on-surface-variant">
            {faltan > 0
              ? `Faltan ${faltan.toLocaleString("es-CL")} firmas`
              : "Meta alcanzada"}
          </span>
        )}
      </div>
    </div>
  );
}
