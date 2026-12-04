import "server-only";
import { randomBytes } from "node:crypto";
import { after } from "next/server";
import { cloudinary_cloud_name } from "@/lib/envs";
import { registrarDenuncia } from "../repositories/crear-denuncia.repository";
import {
  type CrearDenunciaInput,
  crearDenunciaSchema,
} from "../schemas/crear-denuncia.schema";
import { enviarEmailsDenunciaService } from "./enviar-emails-denuncia.service";

function generarCodigoSeguimiento(): string {
  const year = new Date().getFullYear();
  const suffix = randomBytes(3).toString("hex").toUpperCase();
  return `DEN-${year}-${suffix}`;
}

export async function crearDenunciaService(input: CrearDenunciaInput) {
  const validacion = crearDenunciaSchema.safeParse(input);
  if (!validacion.success) {
    const errorMsg =
      validacion.error.issues[0]?.message ||
      "Los datos de la denuncia no son válidos.";
    throw new Error(errorMsg);
  }

  const data = validacion.data;

  // Verificar que todas las evidencias provengan de nuestro Cloudinary
  const prefijoPermitido = `https://res.cloudinary.com/${cloudinary_cloud_name}/`;
  for (const evidencia of data.evidencias) {
    if (!evidencia.url.startsWith(prefijoPermitido)) {
      throw new Error(
        "Una de las evidencias adjuntas no corresponde a un archivo válido.",
      );
    }
  }

  const codigoSeguimiento = generarCodigoSeguimiento();
  const denunciaCreada = await registrarDenuncia(codigoSeguimiento, data);

  after(async () => {
    try {
      await enviarEmailsDenunciaService({
        codigoSeguimiento: denunciaCreada.codigo_seguimiento,
        fechaCreacion: denunciaCreada.fecha_creacion,
        datos: data,
      });
    } catch (emailError) {
      console.error(
        "[Denuncias Service] Error no fatal despachando correos en segundo plano:",
        emailError,
      );
    }
  });

  return {
    id: denunciaCreada.id,
    codigoSeguimiento: denunciaCreada.codigo_seguimiento,
  };
}
