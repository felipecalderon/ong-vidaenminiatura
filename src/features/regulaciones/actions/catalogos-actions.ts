"use server";

import { revalidatePath } from "next/cache";
import { obtenerUsuarioAutenticado } from "@/features/usuarios/queries/obtener-usuario-autenticado";
import type { TipoCatalogoRegulacion } from "../repositories/catalogos-repository";
import {
  actualizarItemCatalogoService,
  crearItemCatalogoService,
  eliminarItemCatalogoService,
} from "../services/catalogos-service";
import { revalidarAtlasPublico } from "./revalidar-atlas-publico";

export async function crearItemCatalogoAction(
  tipo: TipoCatalogoRegulacion,
  datos: { nombre: string; slug?: string; descripcion?: string | null },
): Promise<{ success: boolean; error?: string }> {
  const usuario = await obtenerUsuarioAutenticado();

  if (!usuario || !usuario.acceso.esAdministrador) {
    return { success: false, error: "No autorizado." };
  }

  try {
    await crearItemCatalogoService(tipo, datos, usuario.id);
    revalidatePath("/administracion/regulaciones/catalogos");
    revalidatePath("/administracion/regulaciones");
    return { success: true };
  } catch (error) {
    const errorMsg =
      error instanceof Error
        ? error.message
        : "Error al crear elemento de catálogo.";
    return { success: false, error: errorMsg };
  }
}

export async function actualizarItemCatalogoAction(
  tipo: TipoCatalogoRegulacion,
  id: string,
  datos: { nombre?: string; descripcion?: string | null; activo?: boolean },
): Promise<{ success: boolean; error?: string }> {
  const usuario = await obtenerUsuarioAutenticado();

  if (!usuario || !usuario.acceso.esAdministrador) {
    return { success: false, error: "No autorizado." };
  }

  try {
    await actualizarItemCatalogoService(tipo, id, datos, usuario.id);
    revalidatePath("/administracion/regulaciones/catalogos");
    revalidatePath("/administracion/regulaciones");
    revalidarAtlasPublico();
    return { success: true };
  } catch (error) {
    const errorMsg =
      error instanceof Error ? error.message : "Error al actualizar elemento.";
    return { success: false, error: errorMsg };
  }
}

export async function eliminarItemCatalogoAction(
  tipo: TipoCatalogoRegulacion,
  id: string,
): Promise<{ success: boolean; error?: string }> {
  const usuario = await obtenerUsuarioAutenticado();

  if (!usuario || !usuario.acceso.esAdministrador) {
    return { success: false, error: "No autorizado." };
  }

  try {
    await eliminarItemCatalogoService(tipo, id, usuario.id);
    revalidatePath("/administracion/regulaciones/catalogos");
    revalidatePath("/administracion/regulaciones");
    revalidarAtlasPublico();
    return { success: true };
  } catch (error) {
    const errorMsg =
      error instanceof Error
        ? error.message
        : "Error al eliminar elemento de catálogo.";
    return { success: false, error: errorMsg };
  }
}
