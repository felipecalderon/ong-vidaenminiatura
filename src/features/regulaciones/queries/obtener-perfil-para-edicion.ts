import "server-only";
import { cache } from "react";
import { obtenerPerfilParaEdicion as obtenerPerfilRepo } from "../repositories/obtener-perfil-para-edicion";

export const obtenerPerfilParaEdicion = cache(async (slug: string) => {
  return obtenerPerfilRepo(slug);
});
