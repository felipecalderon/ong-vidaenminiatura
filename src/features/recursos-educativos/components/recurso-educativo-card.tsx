import { Play } from "lucide-react";
import Image from "next/image";
import {
  FichaAccion,
  FichaMedia,
  FichaMeta,
  FichaMetaDot,
  FichaObservacion,
} from "@/components/compartido/ficha-observacion";
import { Badge } from "@/components/ui/badge";
import type { TipoRecursoEducativo } from "@/generated/prisma/enums";
import { formatearFecha, formatearTipo } from "../lib/formateadores";

const tipoColors: Record<TipoRecursoEducativo, string> = {
  CONCEPTO: "#7c3aed",
  GUIA: "#0ea5e9",
  PREGUNTA: "#eab308",
  ACCION: "#16a34a",
};

interface RecursoEducativoCardData {
  id: string;
  slug: string;
  titulo: string;
  resumen: string;
  imagen: string | null;
  video_youtube: string | null;
  tipo: TipoRecursoEducativo;
  fecha_publicacion: Date | null;
  categoria: {
    nombre: string;
    color: string | null;
  } | null;
}

interface RecursoEducativoCardProps {
  recurso: RecursoEducativoCardData;
}

export function RecursoEducativoCard({ recurso }: RecursoEducativoCardProps) {
  const fecha = formatearFecha(recurso.fecha_publicacion);

  return (
    <FichaObservacion href={`/aprende/${recurso.slug}`}>
      <FichaMedia>
        <Image
          src={
            recurso.imagen ??
            "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=800&h=400&fit=crop"
          }
          alt={recurso.titulo}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="ultraviolet-image object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] motion-reduce:transform-none"
        />
        <Badge
          className="absolute left-3 top-3 bg-background/85 font-label text-on-surface backdrop-blur-md"
          style={{
            borderColor: tipoColors[recurso.tipo],
            borderWidth: "1.5px",
            borderStyle: "solid",
          }}
        >
          {formatearTipo(recurso.tipo)}
        </Badge>

        {recurso.video_youtube && (
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="grid size-14 place-items-center rounded-full border border-white/60 bg-background/30 backdrop-blur-sm transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none">
              <span className="grid size-10 place-items-center rounded-full bg-primary text-on-primary shadow-[0_8px_20px_-10px_var(--primary)]">
                <Play className="size-4 translate-x-0.5 fill-current" />
              </span>
            </span>
          </span>
        )}
      </FichaMedia>

      <div className="flex flex-1 flex-col p-5 pt-4 sm:p-6 sm:pt-5">
        {(recurso.categoria || fecha) && (
          <FichaMeta className="mb-4">
            {recurso.categoria && <span>{recurso.categoria.nombre}</span>}
            {recurso.categoria && fecha && <FichaMetaDot />}
            {fecha && <span>{fecha}</span>}
          </FichaMeta>
        )}

        <h3 className="mb-3 line-clamp-2 font-headline text-xl font-black leading-tight tracking-[-0.03em] text-on-background transition-colors group-hover:text-primary lg:text-2xl">
          {recurso.titulo}
        </h3>

        <p className="mb-6 line-clamp-3 text-sm leading-relaxed text-on-surface-variant">
          {recurso.resumen}
        </p>

        <div className="mt-auto">
          <FichaAccion>Leer recurso</FichaAccion>
        </div>
      </div>
    </FichaObservacion>
  );
}
