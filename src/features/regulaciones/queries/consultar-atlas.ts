import "server-only";
import { cache } from "react";
import {
  obtenerFichaPublica,
  listarPerfilesPublicos,
} from "../repositories/atlas-publico";
import { explorarAtlas } from "../services/explorar-atlas";
import type { FiltrosRegulacion } from "../types";

export async function consultarAtlas(filtros: FiltrosRegulacion) {
  return explorarAtlas(await listarPerfilesPublicos(), filtros);
}

export const consultarFichaPublica = cache(obtenerFichaPublica);
