"use server";

import {
  type CrearDenunciaInput,
  crearDenunciaSchema,
} from "../schemas/crear-denuncia.schema";
import { crearDenunciaService } from "../services/crear-denuncia.service";
import type { CrearDenunciaResponse } from "../types";

export async function crearDenunciaAction(
  data: CrearDenunciaInput,
): Promise<CrearDenunciaResponse> {
  const validacion = crearDenunciaSchema.safeParse(data);
  if (!validacion.success) {
    const errorMsg =
      validacion.error.issues[0]?.message ||
      "Revisa los campos obligatorios antes de enviar tu denuncia.";
    return {
      success: false,
      error: errorMsg,
    };
  }

  try {
    const resultado = await crearDenunciaService(validacion.data);
    return {
      success: true,
      codigoSeguimiento: resultado.codigoSeguimiento,
    };
  } catch (error) {
    const errorMsg =
      error instanceof Error
        ? error.message
        : "Ocurrió un problema al registrar la denuncia. Intenta nuevamente.";
    return {
      success: false,
      error: errorMsg,
    };
  }
}
