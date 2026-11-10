import "server-only";
import { prisma } from "@/lib/prisma";
import type { EstadoAprobacionProducto, PermisoSustrato } from "../types";

export async function actualizarPermisoSustrato(
  id: string,
  permiso: PermisoSustrato,
  notas?: string | null,
) {
  return prisma.regulacionSustratoPais.update({
    where: { id },
    data: {
      permiso,
      notas: notas !== undefined ? notas : undefined,
    },
  });
}

export async function actualizarEstadoProducto(
  id: string,
  estado: EstadoAprobacionProducto,
  notas?: string | null,
) {
  return prisma.regulacionProductoPais.update({
    where: { id },
    data: {
      estado,
      notas: notas !== undefined ? notas : undefined,
    },
  });
}

export async function agregarAutoridad(
  perfilPaisId: string,
  datos: { nombre: string; rol: string; url?: string | null; orden?: number },
) {
  return prisma.autoridadRegulatoria.create({
    data: {
      perfil_pais_id: perfilPaisId,
      nombre: datos.nombre,
      rol: datos.rol,
      url: datos.url || null,
      orden: datos.orden || 0,
    },
  });
}

export async function eliminarAutoridad(id: string) {
  return prisma.autoridadRegulatoria.delete({
    where: { id },
  });
}

export async function agregarPasoCumplimiento(
  perfilPaisId: string,
  datos: { orden: number; paso: string; detalle: string },
) {
  return prisma.pasoCumplimiento.create({
    data: {
      perfil_pais_id: perfilPaisId,
      orden: datos.orden,
      paso: datos.paso,
      detalle: datos.detalle,
    },
  });
}

export async function eliminarPasoCumplimiento(id: string) {
  return prisma.pasoCumplimiento.delete({
    where: { id },
  });
}

export async function agregarEmpresaReferente(
  perfilPaisId: string,
  datos: {
    nombre: string;
    ubicacion: string;
    modelo: string;
    url?: string | null;
  },
) {
  return prisma.empresaReferente.create({
    data: {
      perfil_pais_id: perfilPaisId,
      nombre: datos.nombre,
      ubicacion: datos.ubicacion,
      modelo: datos.modelo,
      url: datos.url || null,
    },
  });
}

export async function eliminarEmpresaReferente(id: string) {
  return prisma.empresaReferente.delete({
    where: { id },
  });
}
