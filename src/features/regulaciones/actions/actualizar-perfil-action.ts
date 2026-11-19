"use server";

import { revalidatePath } from "next/cache";
import { obtenerUsuarioAutenticado } from "@/features/usuarios/queries/obtener-usuario-autenticado";
import type { DatosActualizarPerfilPais } from "../repositories/actualizar-perfil-pais";
import { editarPerfilPaisService } from "../services/editar-perfil-pais-service";
import { revalidarAtlasPublico } from "./revalidar-atlas-publico";

export async function actualizarPerfilAction(
  id: string,
  slug: string,
  datos: DatosActualizarPerfilPais,
): Promise<{ success: boolean; error?: string }> {
  const usuario = await obtenerUsuarioAutenticado();

  if (!usuario || !usuario.acceso.esAdministrador) {
    return { success: false, error: "No autorizado." };
  }

  try {
    await editarPerfilPaisService(id, datos, usuario.id);
    revalidatePath("/administracion/regulaciones");
    revalidatePath(`/administracion/regulaciones/${slug}`);
    revalidarAtlasPublico();
    return { success: true };
  } catch (error) {
    const errorMsg =
      error instanceof Error ? error.message : "Error al actualizar perfil.";
    return { success: false, error: errorMsg };
  }
}
