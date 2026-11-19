"use server";

import { revalidatePath } from "next/cache";
import { obtenerUsuarioAutenticado } from "@/features/usuarios/queries/obtener-usuario-autenticado";
import { cambiarEstadoPerfilService } from "../services/cambiar-estado-perfil-service";
import type { EstadoRegulatorio } from "../types";
import { revalidarAtlasPublico } from "./revalidar-atlas-publico";

export async function actualizarEstadoPerfilAction(
  id: string,
  estado: EstadoRegulatorio,
): Promise<{ success: boolean; error?: string }> {
  const usuario = await obtenerUsuarioAutenticado();

  if (!usuario || !usuario.acceso.esAdministrador) {
    return { success: false, error: "No autorizado." };
  }

  try {
    await cambiarEstadoPerfilService(id, estado, usuario.id);
    revalidatePath("/administracion/regulaciones");
    revalidarAtlasPublico();
    return { success: true };
  } catch (error) {
    const errorMsg =
      error instanceof Error ? error.message : "Error al actualizar estado.";
    return { success: false, error: errorMsg };
  }
}
