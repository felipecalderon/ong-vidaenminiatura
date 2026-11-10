import "server-only";
import { prisma } from "@/lib/prisma";
import type { EstadoRegulatorio } from "../types";

export async function cambiarEstadoRegulatorio(
  id: string,
  nuevoEstado: EstadoRegulatorio,
) {
  return prisma.perfilPais.update({
    where: { id },
    data: {
      estado: nuevoEstado,
    },
    select: {
      id: true,
      slug: true,
      estado: true,
    },
  });
}
