import "server-only";
import { prisma } from "@/lib/prisma";
import type { CrearDenunciaInput } from "../schemas/crear-denuncia.schema";

export async function registrarDenuncia(
  codigoSeguimiento: string,
  data: CrearDenunciaInput,
) {
  const fechaHecho =
    !data.fecha_desconocida_o_continua && data.fecha_hecho
      ? new Date(data.fecha_hecho)
      : null;

  return prisma.denuncia.create({
    data: {
      codigo_seguimiento: codigoSeguimiento,
      tipos_invertebrado: data.tipos_invertebrado,
      motivos: data.motivos,
      urgencia: data.urgencia,
      tipo_ubicacion: data.tipo_ubicacion,
      ubicacion_detalle: data.ubicacion_detalle.trim(),
      fecha_hecho: fechaHecho,
      fecha_desconocida_o_continua: data.fecha_desconocida_o_continua,
      relato: data.relato.trim(),
      es_anonima: data.es_anonima,
      denunciante_nombre: data.es_anonima
        ? null
        : data.denunciante_nombre?.trim() || null,
      denunciante_correo: data.denunciante_correo?.trim()
        ? data.denunciante_correo.trim().toLowerCase()
        : null,
      denunciante_telefono: data.es_anonima
        ? null
        : data.denunciante_telefono?.trim() || null,
      evidencias:
        data.evidencias.length > 0
          ? {
              create: data.evidencias.map((ev) => ({
                url: ev.url,
                public_id: ev.public_id ?? null,
                tipo: ev.tipo,
                nombre_original: ev.nombre_original,
                formato: ev.formato ?? null,
                bytes: ev.bytes ?? null,
              })),
            }
          : undefined,
    },
    select: {
      id: true,
      codigo_seguimiento: true,
      fecha_creacion: true,
    },
  });
}
