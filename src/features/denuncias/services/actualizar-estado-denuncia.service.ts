import "server-only";
import { z } from "zod";
import { EstadoDenuncia } from "@/generated/prisma/enums";
import { actualizarEstadoDenunciaRepository } from "../repositories/actualizar-estado-denuncia.repository";

const actualizarEstadoSchema = z.object({
  denunciaId: z.string().uuid("Identificador de denuncia no válido."),
  nuevoEstado: z.nativeEnum(EstadoDenuncia),
});

export async function actualizarEstadoDenunciaService(
  denunciaId: string,
  nuevoEstado: EstadoDenuncia,
) {
  const validacion = actualizarEstadoSchema.safeParse({
    denunciaId,
    nuevoEstado,
  });

  if (!validacion.success) {
    throw new Error(
      validacion.error.issues[0]?.message ||
        "No se pudo validar el cambio de estado.",
    );
  }

  return actualizarEstadoDenunciaRepository(
    validacion.data.denunciaId,
    validacion.data.nuevoEstado,
  );
}
