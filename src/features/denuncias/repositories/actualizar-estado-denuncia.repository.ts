import "server-only";
import type { EstadoDenuncia } from "@/generated/prisma/enums";
import { prisma } from "@/lib/prisma";

export async function actualizarEstadoDenunciaRepository(
  denunciaId: string,
  nuevoEstado: EstadoDenuncia,
) {
  return prisma.denuncia.update({
    where: { id: denunciaId },
    data: { estado: nuevoEstado },
    select: {
      id: true,
      codigo_seguimiento: true,
      estado: true,
      fecha_actualizacion: true,
    },
  });
}
