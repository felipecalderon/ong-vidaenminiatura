"use server";

import { revalidatePath } from "next/cache";
import { obtenerUsuarioAutenticado } from "@/features/usuarios/queries/obtener-usuario-autenticado";
import { crearPerfilPaisService } from "../services/crear-perfil-pais-service";
import type { EstadoRegulatorio } from "../types";
import { revalidarAtlasPublico } from "./revalidar-atlas-publico";

export interface InputCrearPerfil {
  nombre: string;
  slug?: string;
  bandera: string;
  region: string;
  estado?: EstadoRegulatorio;
  intro?: string;
}

export async function crearPerfilAction(
  input: InputCrearPerfil,
): Promise<{ success: boolean; slug?: string; error?: string }> {
  const usuario = await obtenerUsuarioAutenticado();

  if (!usuario || !usuario.acceso.esAdministrador) {
    return { success: false, error: "No autorizado." };
  }

  try {
    const perfil = await crearPerfilPaisService(input, usuario.id);
    revalidatePath("/administracion/regulaciones");
    revalidarAtlasPublico();
    return { success: true, slug: perfil.slug };
  } catch (error) {
    const errorMsg =
      error instanceof Error
        ? error.message
        : "Error al crear la jurisdicción.";
    return { success: false, error: errorMsg };
  }
}
