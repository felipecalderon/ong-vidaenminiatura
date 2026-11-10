import "server-only";
import { prisma } from "@/lib/prisma";
import type { PermisoSustrato } from "../types";

export async function actualizarRegulacionSustrato(
  id: string,
  permiso: PermisoSustrato,
  notas?: string | null,
) {
  return prisma.regulacionSustratoPais.update({
    where: { id },
    data: {
      permiso,
      notas,
    },
  });
}
