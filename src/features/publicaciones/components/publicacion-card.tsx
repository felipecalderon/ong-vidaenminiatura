import Image from "next/image";
import {
  FichaAccion,
  FichaMedia,
  FichaMeta,
  FichaMetaDot,
  FichaObservacion,
} from "@/components/compartido/ficha-observacion";
import { Badge } from "@/components/ui/badge";
import type { TipoPublicacion } from "@/generated/prisma/enums";
import {
  formatearAutores,
  formatearFecha,
  formatearTipo,
} from "../lib/formateadores";

const tipoColors: Record<TipoPublicacion, string> = {
  ESTUDIO: "#7c3aed",
  PUBLICACION: "#0ea5e9",
  EVENTO: "#eab308",
};

interface PublicacionCardData {
  id: string;
  slug: string;
  titulo: string;
  resumen: string;
  imagen: string | null;
  tipo: TipoPublicacion;
  autores: string[];
  anio: number | null;
  lugar: string | null;
  fecha_evento: Date | null;
  fecha_publicacion: Date | null;
}

interface PublicacionCardProps {
  publicacion: PublicacionCardData;
}

export function PublicacionCard({ publicacion }: PublicacionCardProps) {
  const autoresTexto = formatearAutores(publicacion.autores);
  const fechaReferencia =
    publicacion.tipo === "EVENTO"
      ? (publicacion.fecha_evento ?? publicacion.fecha_publicacion)
      : publicacion.fecha_publicacion;
  const esEvento = publicacion.tipo === "EVENTO";
  const lugarVisible = esEvento && publicacion.lugar;
  const soloFecha = !publicacion.anio && !autoresTexto;

  return (
    <FichaObservacion href={`/investigacion/${publicacion.slug}`}>
      <FichaMedia>
        <Image
          src={
            publicacion.imagen ??
            "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=800&h=400&fit=crop"
          }
          alt={publicacion.titulo}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="ultraviolet-image object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] motion-reduce:transform-none"
        />
        <Badge
          className="absolute left-3 top-3 bg-background/85 font-label text-on-surface backdrop-blur-md"
          style={{
            borderColor: tipoColors[publicacion.tipo],
            borderWidth: "1.5px",
            borderStyle: "solid",
          }}
        >
          {formatearTipo(publicacion.tipo)}
        </Badge>
      </FichaMedia>

      <div className="flex flex-1 flex-col p-5 pt-4 sm:p-6 sm:pt-5">
        <FichaMeta className="mb-4">
          {publicacion.anio && <span>{publicacion.anio}</span>}
          {publicacion.anio && (autoresTexto || lugarVisible) && (
            <FichaMetaDot />
          )}
          {autoresTexto && <span className="line-clamp-1">{autoresTexto}</span>}
          {autoresTexto && lugarVisible && <FichaMetaDot />}
          {lugarVisible && <span>{publicacion.lugar}</span>}
          {soloFecha && <span>{formatearFecha(fechaReferencia)}</span>}
        </FichaMeta>

        <h3 className="mb-3 line-clamp-2 font-headline text-xl font-black leading-tight tracking-[-0.03em] text-on-background transition-colors group-hover:text-primary lg:text-2xl">
          {publicacion.titulo}
        </h3>

        <p className="mb-6 line-clamp-3 text-sm leading-relaxed text-on-surface-variant">
          {publicacion.resumen}
        </p>

        <div className="mt-auto">
          <FichaAccion>
            {esEvento ? "Ver actividad" : "Leer publicación"}
          </FichaAccion>
        </div>
      </div>
    </FichaObservacion>
  );
}
