import "server-only";
import { prisma } from "@/lib/prisma";
import type { EstadoRegulatorio } from "../types";

export interface DatosCrearPerfilPais {
  slug: string;
  nombre: string;
  bandera: string;
  region: string;
  estado?: EstadoRegulatorio;
  meta_titulo?: string;
  meta_descripcion?: string;
  h1?: string;
  intro?: string;
  resumen_regulatorio?: string;
  realidad_industrial?: string;
}

export async function crearPerfilPais(datos: DatosCrearPerfilPais) {
  return prisma.perfilPais.create({
    data: {
      slug: datos.slug,
      nombre: datos.nombre,
      bandera: datos.bandera || "🏳️",
      region: datos.region,
      estado: datos.estado || "INDEFINIDO",
      meta_titulo: datos.meta_titulo || `Normativa BSF en ${datos.nombre}`,
      meta_descripcion:
        datos.meta_descripcion ||
        `Perfil regulatorio de la mosca soldado negra en ${datos.nombre}.`,
      h1:
        datos.h1 ||
        `Normativa sobre cría de mosca soldado negra en ${datos.nombre}`,
      intro: datos.intro || "",
      resumen_regulatorio: datos.resumen_regulatorio || "",
      realidad_industrial: datos.realidad_industrial || "",
    },
  });
}
