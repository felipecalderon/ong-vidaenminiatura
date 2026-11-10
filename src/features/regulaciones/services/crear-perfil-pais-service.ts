import "server-only";
import { asegurarEsAdministradorActivo } from "@/lib/asegurar-es-administrador-activo";
import { slugify } from "@/lib/slugify";
import {
  crearPerfilPais,
  type DatosCrearPerfilPais,
} from "../repositories/crear-perfil-pais";

export async function crearPerfilPaisService(
  datos: Omit<DatosCrearPerfilPais, "slug"> & { slug?: string },
  operadorId: string,
) {
  await asegurarEsAdministradorActivo(operadorId);

  const slugFinal = datos.slug ? slugify(datos.slug) : slugify(datos.nombre);
  if (!slugFinal) {
    throw new Error("El slug o nombre del país no es válido.");
  }

  return crearPerfilPais({
    ...datos,
    slug: slugFinal,
  });
}
