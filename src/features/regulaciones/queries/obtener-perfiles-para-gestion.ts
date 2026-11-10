import "server-only";
import { cache } from "react";
import { listarPerfilesParaGestion } from "../repositories/listar-perfiles-para-gestion";

export const obtenerPerfilesParaGestion = cache(async () => {
  return listarPerfilesParaGestion();
});
