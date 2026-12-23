import { ArrowUpRight, Compass } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ejesEstrategicos } from "../nosotros-data";

export const EjesAccionSection = () => {
  return (
    <section id="ejes-estrategicos" className="relative space-y-12">
      <div className="mx-auto max-w-2xl space-y-4 text-center">
        <Badge variant="outline" className="text-primary">
          <Compass className="size-3.5" />
          Marco Estatutario de Acción
        </Badge>
        <h2 className="text-3xl font-headline font-black tracking-[-0.03em] text-on-background md:text-4xl lg:text-5xl">
          Nuestros 6 Ejes de Acción
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {ejesEstrategicos.map((eje) => {
          const Icon = eje.icon;
          const esActivo = eje.estado === "activo";

          const CardContent = (
            <div className="relative z-10 flex h-full flex-col">
              <div className="mb-5 flex items-start justify-between gap-4">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[1.1rem_1.1rem_0.4rem_1.1rem] border shadow-[var(--ui-inset-shadow)] transition-colors duration-300 ${
                    esActivo
                      ? "border-primary/25 bg-primary/10 text-primary group-hover:border-primary group-hover:bg-primary group-hover:text-on-primary"
                      : "border-ui-card-edge bg-ui-field text-on-surface-variant"
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={esActivo ? "default" : "secondary"}>
                    {esActivo ? "Operativo" : "Implementando"}
                  </Badge>
                  {eje.ruta && (
                    <span
                      aria-hidden="true"
                      className="grid size-8 place-items-center rounded-full border border-ui-card-edge bg-ui-field text-on-surface-variant transition-[transform,color,background-color,border-color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-primary group-hover:bg-primary group-hover:text-on-primary motion-reduce:transition-none"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-headline text-xl font-black leading-tight tracking-[-0.02em] text-on-background transition-colors group-hover:text-primary">
                  {eje.nombre}
                </h3>
                <p className="font-label text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-primary">
                  {eje.subtitulo}
                </p>
                <p className="pt-1 text-sm font-body leading-relaxed text-on-surface-variant">
                  {eje.descripcion}
                </p>
              </div>
            </div>
          );

          const overlay = (
            <span
              aria-hidden="true"
              className="ommatidia-field pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]"
            />
          );

          if (eje.ruta) {
            return (
              <Link
                key={eje.id}
                href={eje.ruta}
                className="group relative isolate flex flex-col justify-between overflow-hidden rounded-[1.65rem_1.65rem_0.75rem_1.65rem] border border-ui-card-edge bg-ui-card p-6 shadow-[var(--ui-inset-shadow)] transition-[border-color,background-color,box-shadow] duration-300 hover:border-ui-card-edge-hover hover:bg-ui-card-hover hover:shadow-[var(--ui-card-shadow)] focus-ring md:p-7"
              >
                {overlay}
                {CardContent}
              </Link>
            );
          }

          return (
            <div
              key={eje.id}
              className="relative isolate flex flex-col justify-between overflow-hidden rounded-[1.65rem_1.65rem_0.75rem_1.65rem] border border-ui-card-edge bg-ui-card p-6 shadow-[var(--ui-inset-shadow)] md:p-7"
            >
              {CardContent}
            </div>
          );
        })}
      </div>
    </section>
  );
};
