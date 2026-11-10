import "server-only";
import { prisma } from "@/lib/prisma";

export async function obtenerPerfilParaEdicion(slug: string) {
  return prisma.perfilPais.findUnique({
    where: { slug },
    include: {
      autoridades: {
        orderBy: { orden: "asc" },
      },
      pasos_cumplimiento: {
        orderBy: { orden: "asc" },
      },
      empresas_referencia: {
        orderBy: { nombre: "asc" },
      },
      recursos: {
        orderBy: { fecha_creacion: "asc" },
      },
      regulaciones_sustratos: {
        include: {
          categorias_sustrato: {
            include: {
              tipo_sustrato: true,
            },
          },
        },
        orderBy: { descripcion_original: "asc" },
      },
      regulaciones_productos: {
        include: {
          tipo_producto: true,
          especies_destino: {
            include: {
              especie_destino: true,
            },
          },
        },
        orderBy: { tipo_producto: { nombre: "asc" } },
      },
      paises_relacionados: {
        include: {
          pais_destino: {
            select: {
              id: true,
              slug: true,
              nombre: true,
              bandera: true,
              region: true,
              estado: true,
            },
          },
        },
      },
    },
  });
}
