import "server-only";
import { obtenerDenunciasRepository } from "../repositories/obtener-denuncias.repository";
import type { DenunciaAdmin } from "../types";

export async function obtenerDenunciasParaGestion(): Promise<DenunciaAdmin[]> {
  return obtenerDenunciasRepository();
}
