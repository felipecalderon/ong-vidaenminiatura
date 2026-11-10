import "server-only";
import { cache } from "react";
import { listarCatalogosCompletos } from "../repositories/catalogos-repository";

export const obtenerCatalogosParaGestion = cache(async () => {
  return listarCatalogosCompletos();
});
