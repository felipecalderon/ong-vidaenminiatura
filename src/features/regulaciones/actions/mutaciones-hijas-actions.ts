"use server";

import { revalidatePath } from "next/cache";
import { obtenerUsuarioAutenticado } from "@/features/usuarios/queries/obtener-usuario-autenticado";
import {
  actualizarEstadoProducto,
  actualizarPermisoSustrato,
  agregarAutoridad,
  agregarEmpresaReferente,
  agregarPasoCumplimiento,
  eliminarAutoridad,
  eliminarEmpresaReferente,
  eliminarPasoCumplimiento,
} from "../repositories/mutaciones-hijas-repository";
import type { EstadoAprobacionProducto, PermisoSustrato } from "../types";
import { revalidarAtlasPublico } from "./revalidar-atlas-publico";

export async function actualizarPermisoSustratoAction(
  id: string,
  slugPais: string,
  permiso: PermisoSustrato,
  notas?: string | null,
): Promise<{ success: boolean; error?: string }> {
  const usuario = await obtenerUsuarioAutenticado();
  if (!usuario || !usuario.acceso.esAdministrador) {
    return { success: false, error: "No autorizado." };
  }

  try {
    await actualizarPermisoSustrato(id, permiso, notas);
    revalidatePath(`/administracion/regulaciones/${slugPais}`);
    revalidarAtlasPublico();
    return { success: true };
  } catch (error) {
    const errorMsg =
      error instanceof Error ? error.message : "Error al actualizar sustrato.";
    return { success: false, error: errorMsg };
  }
}

export async function actualizarEstadoProductoAction(
  id: string,
  slugPais: string,
  estado: EstadoAprobacionProducto,
  notas?: string | null,
): Promise<{ success: boolean; error?: string }> {
  const usuario = await obtenerUsuarioAutenticado();
  if (!usuario || !usuario.acceso.esAdministrador) {
    return { success: false, error: "No autorizado." };
  }

  try {
    await actualizarEstadoProducto(id, estado, notas);
    revalidatePath(`/administracion/regulaciones/${slugPais}`);
    revalidarAtlasPublico();
    return { success: true };
  } catch (error) {
    const errorMsg =
      error instanceof Error ? error.message : "Error al actualizar producto.";
    return { success: false, error: errorMsg };
  }
}

export async function agregarAutoridadAction(
  perfilPaisId: string,
  slugPais: string,
  datos: { nombre: string; rol: string; url?: string | null; orden?: number },
): Promise<{ success: boolean; error?: string }> {
  const usuario = await obtenerUsuarioAutenticado();
  if (!usuario || !usuario.acceso.esAdministrador) {
    return { success: false, error: "No autorizado." };
  }

  try {
    await agregarAutoridad(perfilPaisId, datos);
    revalidatePath(`/administracion/regulaciones/${slugPais}`);
    revalidarAtlasPublico();
    return { success: true };
  } catch (error) {
    const errorMsg =
      error instanceof Error ? error.message : "Error al agregar autoridad.";
    return { success: false, error: errorMsg };
  }
}

export async function eliminarAutoridadAction(
  id: string,
  slugPais: string,
): Promise<{ success: boolean; error?: string }> {
  const usuario = await obtenerUsuarioAutenticado();
  if (!usuario || !usuario.acceso.esAdministrador) {
    return { success: false, error: "No autorizado." };
  }

  try {
    await eliminarAutoridad(id);
    revalidatePath(`/administracion/regulaciones/${slugPais}`);
    revalidarAtlasPublico();
    return { success: true };
  } catch (error) {
    const errorMsg =
      error instanceof Error ? error.message : "Error al eliminar autoridad.";
    return { success: false, error: errorMsg };
  }
}

export async function agregarPasoCumplimientoAction(
  perfilPaisId: string,
  slugPais: string,
  datos: { orden: number; paso: string; detalle: string },
): Promise<{ success: boolean; error?: string }> {
  const usuario = await obtenerUsuarioAutenticado();
  if (!usuario || !usuario.acceso.esAdministrador) {
    return { success: false, error: "No autorizado." };
  }

  try {
    await agregarPasoCumplimiento(perfilPaisId, datos);
    revalidatePath(`/administracion/regulaciones/${slugPais}`);
    return { success: true };
  } catch (error) {
    const errorMsg =
      error instanceof Error
        ? error.message
        : "Error al agregar paso de cumplimiento.";
    return { success: false, error: errorMsg };
  }
}

export async function eliminarPasoCumplimientoAction(
  id: string,
  slugPais: string,
): Promise<{ success: boolean; error?: string }> {
  const usuario = await obtenerUsuarioAutenticado();
  if (!usuario || !usuario.acceso.esAdministrador) {
    return { success: false, error: "No autorizado." };
  }

  try {
    await eliminarPasoCumplimiento(id);
    revalidatePath(`/administracion/regulaciones/${slugPais}`);
    return { success: true };
  } catch (error) {
    const errorMsg =
      error instanceof Error ? error.message : "Error al eliminar paso.";
    return { success: false, error: errorMsg };
  }
}

export async function agregarEmpresaReferenteAction(
  perfilPaisId: string,
  slugPais: string,
  datos: {
    nombre: string;
    ubicacion: string;
    modelo: string;
    url?: string | null;
  },
): Promise<{ success: boolean; error?: string }> {
  const usuario = await obtenerUsuarioAutenticado();
  if (!usuario || !usuario.acceso.esAdministrador) {
    return { success: false, error: "No autorizado." };
  }

  try {
    await agregarEmpresaReferente(perfilPaisId, datos);
    revalidatePath(`/administracion/regulaciones/${slugPais}`);
    return { success: true };
  } catch (error) {
    const errorMsg =
      error instanceof Error ? error.message : "Error al agregar empresa.";
    return { success: false, error: errorMsg };
  }
}

export async function eliminarEmpresaReferenteAction(
  id: string,
  slugPais: string,
): Promise<{ success: boolean; error?: string }> {
  const usuario = await obtenerUsuarioAutenticado();
  if (!usuario || !usuario.acceso.esAdministrador) {
    return { success: false, error: "No autorizado." };
  }

  try {
    await eliminarEmpresaReferente(id);
    revalidatePath(`/administracion/regulaciones/${slugPais}`);
    return { success: true };
  } catch (error) {
    const errorMsg =
      error instanceof Error ? error.message : "Error al eliminar empresa.";
    return { success: false, error: errorMsg };
  }
}
