import "server-only";
import { asegurarEsAdministradorActivo } from "@/lib/asegurar-es-administrador-activo";
import { slugify } from "@/lib/slugify";
import {
  actualizarItemCatalogo,
  crearItemCatalogo,
  eliminarItemCatalogo,
  type TipoCatalogoRegulacion,
} from "../repositories/catalogos-repository";

export async function crearItemCatalogoService(
  tipo: TipoCatalogoRegulacion,
  datos: { nombre: string; slug?: string; descripcion?: string | null },
  operadorId: string,
) {
  await asegurarEsAdministradorActivo(operadorId);

  const slugFinal = datos.slug ? slugify(datos.slug) : slugify(datos.nombre);
  if (!slugFinal) {
    throw new Error("El nombre o slug es inválido.");
  }

  return crearItemCatalogo(tipo, {
    nombre: datos.nombre.trim(),
    slug: slugFinal,
    descripcion: datos.descripcion?.trim() || null,
  });
}

export async function actualizarItemCatalogoService(
  tipo: TipoCatalogoRegulacion,
  id: string,
  datos: { nombre?: string; descripcion?: string | null; activo?: boolean },
  operadorId: string,
) {
  await asegurarEsAdministradorActivo(operadorId);

  return actualizarItemCatalogo(tipo, id, {
    nombre: datos.nombre?.trim(),
    descripcion:
      datos.descripcion !== undefined
        ? datos.descripcion?.trim() || null
        : undefined,
    activo: datos.activo,
  });
}

export async function eliminarItemCatalogoService(
  tipo: TipoCatalogoRegulacion,
  id: string,
  operadorId: string,
) {
  await asegurarEsAdministradorActivo(operadorId);
  return eliminarItemCatalogo(tipo, id);
}
