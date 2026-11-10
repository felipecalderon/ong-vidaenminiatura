import "server-only";
import { asegurarEsAdministradorActivo } from "@/lib/asegurar-es-administrador-activo";
import {
  actualizarPerfilPais,
  type DatosActualizarPerfilPais,
} from "../repositories/actualizar-perfil-pais";

export async function editarPerfilPaisService(
  id: string,
  datos: DatosActualizarPerfilPais,
  operadorId: string,
) {
  await asegurarEsAdministradorActivo(operadorId);
  return actualizarPerfilPais(id, datos);
}
