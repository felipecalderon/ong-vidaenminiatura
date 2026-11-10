import "server-only";
import { prisma } from "@/lib/prisma";
import type { EstadoAprobacionProducto } from "../types";

export async function actualizarRegulacionProducto(
  id: string,
  estado: EstadoAprobacionProducto,
  notas?: string | null,
) {
  return prisma.regulacionProductoPais.update({
    where: { id },
    data: {
      estado,
      notas,
    },
  });
}
