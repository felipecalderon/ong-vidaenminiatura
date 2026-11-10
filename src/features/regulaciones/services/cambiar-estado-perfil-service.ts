import "server-only";
import { asegurarEsAdministradorActivo } from "@/lib/asegurar-es-administrador-activo";
import { cambiarEstadoRegulatorio } from "../repositories/cambiar-estado-regulatorio";
import type { EstadoRegulatorio } from "../types";

export async function cambiarEstadoPerfilService(
  id: string,
  nuevoEstado: EstadoRegulatorio,
  operadorId: string,
) {
  await asegurarEsAdministradorActivo(operadorId);
  return cambiarEstadoRegulatorio(id, nuevoEstado);
}
