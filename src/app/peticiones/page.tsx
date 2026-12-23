import type { Metadata } from "next";
import { BarraFiltros } from "@/components/compartido/barra-filtros";
import { Paginacion } from "@/components/compartido/paginacion";
import { Botones } from "@/components/compartido/seccion-botones";
import { Badge } from "@/components/ui/badge";
import { obtenerCategoriasActivas } from "@/features/categorias/queries/obtener-categorias-activas";
import { PeticionCard } from "@/features/peticiones/components/peticion-card";
import { obtenerListaPeticionesActivas } from "@/features/peticiones/queries/obtener-lista-peticiones-activas";
import type { QueryParams } from "@/types/paginacion";

export const metadata: Metadata = {
  title: "Peticiones",
  description:
    "Todas las peticiones activas de la Fundación Más Insectos. Firma y marca la diferencia.",
};

interface PageProps {
  searchParams: Promise<QueryParams>;
}

export default async function PeticionesPage({ searchParams }: PageProps) {
  const resolvedParams = await searchParams;
  const [paginatedResult, categorias] = await Promise.all([
    obtenerListaPeticionesActivas(resolvedParams),
    obtenerCategoriasActivas(),
  ]);

  const { data: peticiones, meta } = paginatedResult;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="space-y-4 mb-12">
        <Badge variant="outline" className="text-primary">
          Peticiones activas
        </Badge>
        <h1 className="text-balance font-headline text-4xl font-black tracking-[-0.03em] md:text-5xl">
          Causas que necesitan tu apoyo
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Explora las peticiones creadas por la comunidad y firma para ayudarnos
          a impulsar cambios reales
        </p>
      </div>

      <BarraFiltros
        categorias={categorias}
        placeholder="Buscar peticiones..."
      />

      {peticiones.length === 0 ? (
        <div className="rounded-[1.65rem_1.65rem_0.75rem_1.65rem] border border-ui-card-edge bg-ui-card p-12 text-center">
          <p className="text-xl font-semibold">
            No se encontraron peticiones con los filtros aplicados.
          </p>
          <p className="text-muted-foreground mt-2">
            Intenta cambiar los términos de búsqueda o selecciona otra
            categoría.
          </p>
        </div>
      ) : (
        <>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {peticiones.map((peticion) => (
              <PeticionCard
                key={peticion.id}
                peticion={{
                  ...peticion,
                  imagen: peticion.imagen ?? "",
                  meta_firmas: peticion.meta_firmas ?? 1000,
                  categoria: peticion.categoria
                    ? {
                        nombre: peticion.categoria.nombre,
                        color: peticion.categoria.color ?? null,
                      }
                    : undefined,
                }}
              />
            ))}
          </div>

          <Paginacion
            currentPage={meta.currentPage}
            totalPages={meta.totalPages}
          />
        </>
      )}
      {/* Cómo puedes actuar */}
      <Botones />
    </div>
  );
}
