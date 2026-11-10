import "server-only";
import { prisma } from "@/lib/prisma";

export async function listarPerfilesParaGestion() {
  return prisma.perfilPais.findMany({
    select: {
      id: true,
      slug: true,
      nombre: true,
      bandera: true,
      region: true,
      estado: true,
      fecha_actualizacion_fuente: true,
      fecha_actualizacion: true,
      _count: {
        select: {
          regulaciones_sustratos: true,
          regulaciones_productos: true,
          autoridades: true,
          pasos_cumplimiento: true,
          empresas_referencia: true,
        },
      },
    },
    orderBy: {
      nombre: "asc",
    },
  });
}
