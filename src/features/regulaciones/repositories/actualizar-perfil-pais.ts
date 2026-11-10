import "server-only";
import { prisma } from "@/lib/prisma";
import type { EstadoRegulatorio } from "../types";

export interface DatosActualizarPerfilPais {
  nombre: string;
  bandera: string;
  region: string;
  estado: EstadoRegulatorio;
  meta_titulo: string;
  meta_descripcion: string;
  h1: string;
  intro: string;
  resumen_regulatorio: string;
  realidad_industrial: string;
  fecha_actualizacion_fuente?: string | null;
}

export async function actualizarPerfilPais(
  id: string,
  datos: DatosActualizarPerfilPais,
) {
  return prisma.perfilPais.update({
    where: { id },
    data: {
      nombre: datos.nombre,
      bandera: datos.bandera,
      region: datos.region,
      estado: datos.estado,
      meta_titulo: datos.meta_titulo,
      meta_descripcion: datos.meta_descripcion,
      h1: datos.h1,
      intro: datos.intro,
      resumen_regulatorio: datos.resumen_regulatorio,
      realidad_industrial: datos.realidad_industrial,
      fecha_actualizacion_fuente: datos.fecha_actualizacion_fuente,
    },
  });
}
