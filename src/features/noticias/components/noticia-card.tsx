import Image from "next/image";
import {
  FichaAccion,
  FichaMedia,
  FichaMeta,
  FichaMetaDot,
  FichaObservacion,
} from "@/components/compartido/ficha-observacion";
import { Badge } from "@/components/ui/badge";

interface NoticiaCardNoticia {
  id: string;
  slug: string;
  titulo: string;
  resumen: string;
  imagen: string | null;
  fecha_publicacion: Date | null;
  categoria: { nombre: string; color: string | null } | null;
  autor: { nombre: string } | null;
}

interface NoticiaCardProps {
  noticia: NoticiaCardNoticia;
}

export function NoticiaCard({ noticia }: NoticiaCardProps) {
  const formattedDate = noticia.fecha_publicacion
    ? new Date(noticia.fecha_publicacion).toLocaleDateString("es-ES", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "";

  return (
    <FichaObservacion href={`/noticias/${noticia.slug}`}>
      <FichaMedia>
        <Image
          src={
            noticia.imagen ??
            "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=800&h=400&fit=crop"
          }
          alt={noticia.titulo}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="ultraviolet-image object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] motion-reduce:transform-none"
        />
        {noticia.categoria && (
          <Badge
            className="absolute left-3 top-3 bg-background/85 font-label text-on-surface backdrop-blur-md"
            style={{
              borderColor: noticia.categoria.color ?? undefined,
              borderWidth: "1.5px",
              borderStyle: "solid",
            }}
          >
            {noticia.categoria.nombre}
          </Badge>
        )}
      </FichaMedia>

      <div className="flex flex-1 flex-col p-5 pt-4 sm:p-6 sm:pt-5">
        {(formattedDate || noticia.autor) && (
          <FichaMeta className="mb-4">
            {formattedDate && <span>{formattedDate}</span>}
            {formattedDate && noticia.autor && <FichaMetaDot />}
            {noticia.autor && (
              <span className="line-clamp-1">Por {noticia.autor.nombre}</span>
            )}
          </FichaMeta>
        )}

        <h3 className="mb-3 line-clamp-2 font-headline text-xl font-black leading-tight tracking-[-0.03em] text-on-background transition-colors group-hover:text-primary lg:text-2xl">
          {noticia.titulo}
        </h3>

        <p className="mb-6 line-clamp-3 text-sm leading-relaxed text-on-surface-variant">
          {noticia.resumen}
        </p>

        <div className="mt-auto">
          <FichaAccion>Leer más</FichaAccion>
        </div>
      </div>
    </FichaObservacion>
  );
}
