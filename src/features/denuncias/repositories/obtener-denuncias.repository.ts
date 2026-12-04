import "server-only";
import { prisma } from "@/lib/prisma";
import type { DenunciaAdmin } from "../types";

export async function obtenerDenunciasRepository(): Promise<DenunciaAdmin[]> {
  return prisma.denuncia.findMany({
    orderBy: [{ fecha_creacion: "desc" }],
    select: {
      id: true,
      codigo_seguimiento: true,
      tipos_invertebrado: true,
      motivos: true,
      urgencia: true,
      tipo_ubicacion: true,
      ubicacion_detalle: true,
      fecha_hecho: true,
      fecha_desconocida_o_continua: true,
      relato: true,
      es_anonima: true,
      denunciante_nombre: true,
      denunciante_correo: true,
      denunciante_telefono: true,
      estado: true,
      fecha_creacion: true,
      fecha_actualizacion: true,
      evidencias: {
        orderBy: { fecha_creacion: "asc" },
        select: {
          id: true,
          url: true,
          tipo: true,
          nombre_original: true,
          formato: true,
          bytes: true,
          fecha_creacion: true,
        },
      },
    },
  });
}
