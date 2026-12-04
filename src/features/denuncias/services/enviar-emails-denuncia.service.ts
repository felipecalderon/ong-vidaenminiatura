import "server-only";
import { DenunciaConfirmacionEmail } from "@/emails/denuncia-confirmacion";
import { DenunciaNotificacionAdminEmail } from "@/emails/denuncia-notificacion-admin";
import { EMAIL_FROM, EMAIL_OFICIAL_ONG, resend } from "@/lib/resend";
import {
  MOTIVOS_DENUNCIA,
  NIVELES_URGENCIA,
  TIPOS_INVERTEBRADO,
  TIPOS_UBICACION,
} from "../constants/denuncias.constants";
import type { CrearDenunciaInput } from "../schemas/crear-denuncia.schema";

export interface DenunciaEmailData {
  codigoSeguimiento: string;
  fechaCreacion: Date;
  datos: CrearDenunciaInput;
}

function obtenerEtiqueta<T extends readonly { value: string; label: string }[]>(
  catalogo: T,
  valor: string,
): string {
  return catalogo.find((item) => item.value === valor)?.label ?? valor;
}

function formatearFechaHecho(
  fechaHecho: string | null | undefined,
  fechaDesconocidaOContinua: boolean,
): string {
  if (fechaDesconocidaOContinua || !fechaHecho) {
    return "Fecha desconocida o situación continua";
  }

  const parsed = new Date(fechaHecho);
  if (Number.isNaN(parsed.getTime())) {
    return fechaHecho;
  }

  return parsed.toLocaleDateString("es-CL", {
    timeZone: "America/Santiago",
    dateStyle: "long",
  });
}

export async function enviarEmailsDenunciaService({
  codigoSeguimiento,
  fechaCreacion,
  datos,
}: DenunciaEmailData) {
  if (!resend) {
    console.warn(
      "[Emails Denuncias] RESEND_API_KEY no está configurada. Se omite el envío real para:",
      codigoSeguimiento,
    );
    return;
  }

  const urgenciaLabel = obtenerEtiqueta(NIVELES_URGENCIA, datos.urgencia);
  const tiposInvertebradoLabels = datos.tipos_invertebrado.map((tipo) =>
    obtenerEtiqueta(TIPOS_INVERTEBRADO, tipo),
  );
  const motivosLabels = datos.motivos.map((motivo) =>
    obtenerEtiqueta(MOTIVOS_DENUNCIA, motivo),
  );
  const tipoUbicacionLabel = obtenerEtiqueta(
    TIPOS_UBICACION,
    datos.tipo_ubicacion,
  );
  const fechaHechoTexto = formatearFechaHecho(
    datos.fecha_hecho,
    datos.fecha_desconocida_o_continua,
  );
  const fechaCreacionTexto = fechaCreacion.toLocaleString("es-CL", {
    timeZone: "America/Santiago",
    dateStyle: "medium",
    timeStyle: "short",
  });

  const correoDenunciante =
    datos.denunciante_correo?.trim().toLowerCase() || null;

  const envios: {
    destino: string;
    promesa: ReturnType<typeof resend.emails.send>;
  }[] = [
    {
      destino: `ONG (${EMAIL_OFICIAL_ONG})`,
      promesa: resend.emails.send({
        from: EMAIL_FROM,
        to: [EMAIL_OFICIAL_ONG],
        subject: `[Denuncia ${urgenciaLabel}] ${codigoSeguimiento} — ${tipoUbicacionLabel}`,
        react: DenunciaNotificacionAdminEmail({
          codigoSeguimiento,
          urgenciaLabel,
          tiposInvertebradoLabels,
          motivosLabels,
          tipoUbicacionLabel,
          ubicacionDetalle: datos.ubicacion_detalle.trim(),
          fechaHechoTexto,
          relato: datos.relato.trim(),
          esAnonima: datos.es_anonima,
          denuncianteNombre: datos.es_anonima
            ? null
            : datos.denunciante_nombre?.trim() || null,
          denuncianteCorreo: correoDenunciante,
          denuncianteTelefono: datos.es_anonima
            ? null
            : datos.denunciante_telefono?.trim() || null,
          evidencias: datos.evidencias.map((ev) => ({
            nombreOriginal: ev.nombre_original,
            tipo: ev.tipo,
            url: ev.url,
          })),
          fechaCreacion: fechaCreacionTexto,
        }),
      }),
    },
  ];

  if (correoDenunciante) {
    envios.push({
      destino: `denunciante (${correoDenunciante})`,
      promesa: resend.emails.send({
        from: EMAIL_FROM,
        to: [correoDenunciante],
        subject: `Resumen de tu denuncia (${codigoSeguimiento}) — Fundación Más Insectos`,
        react: DenunciaConfirmacionEmail({
          codigoSeguimiento,
          nombre: datos.es_anonima
            ? null
            : datos.denunciante_nombre?.trim() || null,
          esAnonima: datos.es_anonima,
          urgenciaLabel,
          tiposInvertebradoLabels,
          motivosLabels,
          tipoUbicacionLabel,
          ubicacionDetalle: datos.ubicacion_detalle.trim(),
          fechaHechoTexto,
          relato: datos.relato.trim(),
          cantidadEvidencias: datos.evidencias.length,
        }),
      }),
    });
  }

  const resultados = await Promise.allSettled(envios.map((e) => e.promesa));

  resultados.forEach((res, idx) => {
    const destino = envios[idx]?.destino ?? "desconocido";
    if (res.status === "fulfilled") {
      if (res.value.error) {
        console.error(
          `[Emails Denuncias] Error de Resend enviando a ${destino}:`,
          res.value.error,
        );
      } else {
        console.log(
          `[Emails Denuncias] Correo enviado exitosamente a ${destino}. ID:`,
          res.value.data?.id,
        );
      }
    } else {
      console.error(
        `[Emails Denuncias] Error crítico al intentar enviar a ${destino}:`,
        res.reason,
      );
    }
  });
}
