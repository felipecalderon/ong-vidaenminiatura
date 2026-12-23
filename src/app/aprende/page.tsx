import { ArrowRight, BookOpen } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Paginacion } from "@/components/compartido/paginacion";
import { Botones } from "@/components/compartido/seccion-botones";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { obtenerCategoriasActivas } from "@/features/categorias/queries/obtener-categorias-activas";
import { NoticiaCard } from "@/features/noticias/components/noticia-card";
import { obtenerListaNoticiasPublicadas } from "@/features/noticias/queries/obtener-lista-noticias-publicadas";
import { RecursoEducativoCard } from "@/features/recursos-educativos/components/recurso-educativo-card";
import { obtenerRecursosEducativosPublicados } from "@/features/recursos-educativos/queries/obtener-recursos-educativos-publicados";
import { cn } from "@/lib/utils";
import type { QueryParams } from "@/types/paginacion";

export const metadata: Metadata = {
  title: "Aprende",
  description:
    "Conceptos clave, guías de identificación, mitos y preguntas frecuentes, y cómo actuar para proteger a los insectos, arácnidos y otros invertebrados.",
};

interface AprendePageProps {
  searchParams: Promise<QueryParams>;
}

const filtros = [
  { href: "/aprende", label: "Todos", tipo: undefined },
  {
    href: "/aprende?tipo=CONCEPTO",
    label: "Conceptos clave",
    tipo: "CONCEPTO",
  },
  {
    href: "/aprende?tipo=GUIA",
    label: "Guías de identificación",
    tipo: "GUIA",
  },
  {
    href: "/aprende?tipo=PREGUNTA",
    label: "Mitos y preguntas",
    tipo: "PREGUNTA",
  },
  {
    href: "/aprende?tipo=ACCION",
    label: "Cómo actuar",
    tipo: "ACCION",
  },
] as const;

export default async function AprendePage({ searchParams }: AprendePageProps) {
  const resolvedParams = await searchParams;
  const categorias = await obtenerCategoriasActivas();
  const categoriaEducacion = categorias.find(
    (categoria) => categoria.slug === "educacion-divulgacion",
  );

  const [recursosResult, noticiasResult] = await Promise.all([
    obtenerRecursosEducativosPublicados(resolvedParams),
    categoriaEducacion
      ? obtenerListaNoticiasPublicadas({
          categoriaId: categoriaEducacion.id,
          limit: "6",
        })
      : Promise.resolve({ data: [] as never[] }),
  ]);

  const { data: recursos, meta } = recursosResult;
  const noticias = noticiasResult.data;
  const tipoActivo = resolvedParams.tipo;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="space-y-4 mb-12">
        <Badge variant="outline" className="text-primary">
          <BookOpen className="h-4 w-4" />
          Educación y Concientización
        </Badge>
        <h1 className="text-balance font-headline text-4xl font-black tracking-[-0.03em] md:text-5xl">
          Aprende para entender y proteger lo pequeño
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Ejecutamos intervenciones informativas, firmamos convenios con
          instituciones educativas y desarrollamos estrategias comunicacionales
          y de voluntariado para proteger a los insectos, arácnidos y otros
          invertebrados.
        </p>
      </div>

      {/* Filtro por tipo */}
      <div className="flex flex-wrap gap-2 mb-10">
        {filtros.map((filtro) => (
          <Link
            key={filtro.label}
            href={filtro.href}
            className={cn(
              "inline-flex min-h-11 items-center rounded-full border px-4 py-2 font-label text-[0.68rem] font-bold uppercase tracking-[0.14em] transition-colors",
              tipoActivo === filtro.tipo
                ? "border-primary bg-primary text-on-primary"
                : "border-ui-field-edge bg-ui-field text-on-surface-variant hover:border-ui-field-edge-hover hover:bg-ui-field-hover hover:text-foreground",
            )}
          >
            {filtro.label}
          </Link>
        ))}
      </div>

      {recursos.length === 0 ? (
        <div className="mb-16 rounded-[1.65rem_1.65rem_0.75rem_1.65rem] border border-ui-card-edge bg-ui-card p-12 text-center">
          <BookOpen className="mx-auto h-10 w-10 text-primary mb-4" />
          <p className="text-xl font-semibold">
            Aún no hay recursos educativos con los filtros aplicados.
          </p>
          <p className="text-muted-foreground mt-2">
            Pronto compartiremos conceptos, guías, mitos y formas de actuar para
            sumarte a la conservación de los invertebrados.
          </p>
          <Button asChild variant="outline" className="mt-6">
            <Link href="/noticias">
              Ver artículos en Noticias
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      ) : (
        <>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {recursos.map((recurso) => (
              <RecursoEducativoCard key={recurso.id} recurso={recurso} />
            ))}
          </div>
          <Paginacion
            currentPage={meta.currentPage}
            totalPages={meta.totalPages}
          />
        </>
      )}

      {/* Contenido derivado de Noticias */}
      {noticias.length > 0 && (
        <section className="mt-20">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-headline font-black tracking-[-0.04em] text-on-background md:text-4xl">
                Artículos de Educación y Divulgación
              </h2>
              <p className="text-on-surface-variant font-body mt-2">
                Contenido pedagógico, mitos y guías publicados en la categoría
                Educación y Divulgación.
              </p>
            </div>
            {categoriaEducacion && (
              <Button asChild variant="outline" size="sm">
                <Link href={`/noticias?categoriaId=${categoriaEducacion.id}`}>
                  Ver todo
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            )}
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {noticias.map((noticia) => (
              <NoticiaCard key={noticia.id} noticia={noticia} />
            ))}
          </div>
        </section>
      )}

      {/* Cómo puedes actuar */}
      <Botones />
    </div>
  );
}
