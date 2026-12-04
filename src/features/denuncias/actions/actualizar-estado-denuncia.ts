"use server";

import { revalidatePath } from "next/cache";
import { obtenerUsuarioAutenticado } from "@/features/usuarios/queries/obtener-usuario-autenticado";
import type { EstadoDenuncia } from "@/generated/prisma/enums";
import { actualizarEstadoDenunciaService } from "../services/actualizar-estado-denuncia.service";

export async function actualizarEstadoDenunciaAction(
  denunciaId: string,
  nuevoEstado: EstadoDenuncia,
) {
  const operador = await obtenerUsuarioAutenticado();
  if (!operador || !operador.acceso.esAdministrador) {
    throw new Error("No tienes permisos para gestionar denuncias.");
  }

  const resultado = await actualizarEstadoDenunciaService(
    denunciaId,
    nuevoEstado,
  );

  revalidatePath("/administracion/denuncias");
  revalidatePath("/administracion");

  return resultado;
}
