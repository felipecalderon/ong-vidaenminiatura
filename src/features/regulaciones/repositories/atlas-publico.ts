import "server-only";
import { prisma } from "@/lib/prisma";

const termino = { slug: true, nombre: true } as const;

const territorio = {
  slug: true,
  nombre: true,
  bandera: true,
  region: true,
  estado: true,
} as const;

const materiales = {
  permiso: true,
  categorias_sustrato: { select: { tipo_sustrato: { select: termino } } },
} as const;

const productos = {
  estado: true,
  tipo_producto: { select: termino },
  especies_destino: { select: { especie_destino: { select: termino } } },
} as const;

export function listarPerfilesPublicos() {
  return prisma.perfilPais.findMany({
    select: {
      ...territorio,
      meta_descripcion: true,
      regulaciones_sustratos: { select: materiales },
      regulaciones_productos: { select: productos },
    },
  });
}

export function obtenerFichaPublica(slug: string) {
  return prisma.perfilPais.findUnique({
    where: { slug },
    select: {
      ...territorio,
      meta_titulo: true,
      meta_descripcion: true,
      intro: true,
      resumen_regulatorio: true,
      fecha_actualizacion_fuente: true,
      regulaciones_sustratos: {
        orderBy: [{ descripcion_original: "asc" }, { id: "asc" }],
        select: {
          ...materiales,
          id: true,
          descripcion_original: true,
          notas: true,
        },
      },
      regulaciones_productos: {
        orderBy: [{ tipo_producto: { nombre: "asc" } }, { id: "asc" }],
        select: { ...productos, id: true, notas: true },
      },
      autoridades: {
        orderBy: [{ orden: "asc" }, { nombre: "asc" }],
        select: { id: true, nombre: true, rol: true, url: true },
      },
      recursos: {
        orderBy: { titulo: "asc" },
        select: { id: true, titulo: true, url: true },
      },
      paises_relacionados: {
        orderBy: { pais_destino: { nombre: "asc" } },
        select: { pais_destino: { select: territorio } },
      },
    },
  });
}

export type PerfilExplorador = Awaited<
  ReturnType<typeof listarPerfilesPublicos>
>[number];
export type FichaPublica = NonNullable<
  Awaited<ReturnType<typeof obtenerFichaPublica>>
>;
