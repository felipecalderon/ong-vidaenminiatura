import { z } from "zod";
import {
  MAX_EVIDENCIAS_ARCHIVOS,
  MAX_RELATO_CARACTERES,
} from "../constants/denuncias.constants";

export const tipoInvertebradoSchema = z.enum([
  "POLINIZADORES",
  "ARACNIDOS",
  "INSECTOS_TERRESTRES",
  "INVERTEBRADOS_ACUATICOS_MARINOS",
  "MOLUSCOS_ANELIDOS",
  "OTRO_NO_SEGURO",
]);

export const motivoDenunciaSchema = z.enum([
  "VENTA_TRAFICO_ILEGAL",
  "MALTRATO_CRUELDAD",
  "DESTRUCCION_HABITAT_NIDOS",
  "USO_INDEBIDO_PESTICIDAS",
  "EXHIBICION_EXPLOTACION_COMERCIAL",
  "OTRO",
]);

export const urgenciaDenunciaSchema = z.enum([
  "URGENTE_EN_CURSO",
  "PREVENTIVO_CONTINUO",
  "HECHO_PASADO",
]);

export const tipoUbicacionDenunciaSchema = z.enum([
  "ESPACIO_FISICO",
  "ENTORNO_DIGITAL",
]);

export const evidenciaDenunciaSchema = z.object({
  url: z.string().url("La URL de la evidencia no es válida"),
  public_id: z.string().max(255).optional(),
  tipo: z.enum(["IMAGEN", "VIDEO", "DOCUMENTO"]),
  nombre_original: z.string().trim().min(1).max(255),
  formato: z.string().max(30).optional(),
  bytes: z.number().int().nonnegative().optional(),
});

export const crearDenunciaSchema = z
  .object({
    tipos_invertebrado: z
      .array(tipoInvertebradoSchema)
      .min(1, "Selecciona al menos un tipo de invertebrado afectado"),
    motivos: z
      .array(motivoDenunciaSchema)
      .min(1, "Selecciona al menos un motivo de denuncia"),
    urgencia: urgenciaDenunciaSchema,
    tipo_ubicacion: tipoUbicacionDenunciaSchema,
    ubicacion_detalle: z
      .string()
      .trim()
      .min(3, "Indica la ubicación o enlace donde ocurrió el hecho")
      .max(300, "La ubicación no puede exceder los 300 caracteres"),
    fecha_hecho: z.string().optional().nullable(),
    fecha_desconocida_o_continua: z.boolean().default(false),
    relato: z
      .string()
      .trim()
      .min(15, "Cuéntanos brevemente lo ocurrido (mínimo 15 caracteres)")
      .max(
        MAX_RELATO_CARACTERES,
        `El relato no puede exceder los ${MAX_RELATO_CARACTERES} caracteres`,
      ),
    evidencias: z
      .array(evidenciaDenunciaSchema)
      .max(
        MAX_EVIDENCIAS_ARCHIVOS,
        `Puedes adjuntar hasta ${MAX_EVIDENCIAS_ARCHIVOS} archivos de prueba`,
      )
      .default([]),
    es_anonima: z.boolean().default(false),
    denunciante_nombre: z.string().trim().max(120).optional().nullable(),
    denunciante_correo: z.string().trim().max(160).optional().nullable(),
    denunciante_telefono: z.string().trim().max(40).optional().nullable(),
  })
  .superRefine((data, ctx) => {
    if (!data.fecha_desconocida_o_continua && !data.fecha_hecho) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["fecha_hecho"],
        message:
          "Selecciona una fecha aproximada o marca que no la conoces / es continuo",
      });
    }

    if (data.fecha_hecho && !data.fecha_desconocida_o_continua) {
      const parsed = new Date(data.fecha_hecho);
      if (Number.isNaN(parsed.getTime())) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["fecha_hecho"],
          message: "La fecha ingresada no es válida",
        });
      }
    }

    const correo = data.denunciante_correo?.trim() ?? "";

    if (!data.es_anonima) {
      if (
        !data.denunciante_nombre ||
        data.denunciante_nombre.trim().length < 2
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["denunciante_nombre"],
          message: "Ingresa tu nombre para poder identificarte",
        });
      }
      if (!correo || !z.string().email().safeParse(correo).success) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["denunciante_correo"],
          message: "Ingresa un correo electrónico válido",
        });
      }
      if (
        !data.denunciante_telefono ||
        data.denunciante_telefono.trim().length < 6
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["denunciante_telefono"],
          message: "Ingresa un teléfono o WhatsApp de contacto",
        });
      }
    } else if (correo && !z.string().email().safeParse(correo).success) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["denunciante_correo"],
        message: "Si ingresas un correo opcional, debe tener un formato válido",
      });
    }
  });

export type CrearDenunciaInput = z.infer<typeof crearDenunciaSchema>;
