"use client";

import { useCallback, useState, useTransition } from "react";
import { toast } from "sonner";
import {
  FORMATOS_IMAGEN_PERMITIDOS,
  formatearPeso,
  prepararImagenParaSubir,
} from "@/lib/preparar-imagen";
import { crearDenunciaAction } from "../actions/crear-denuncia";
import { generarFirmaEvidenciaAction } from "../actions/generar-firma-evidencia";
import {
  FORMATOS_DOCUMENTO_PERMITIDOS,
  FORMATOS_VIDEO_PERMITIDOS,
  MAX_EVIDENCIAS_ARCHIVOS,
  MAX_RELATO_CARACTERES,
  TAMANO_MAXIMO_DOCUMENTO_BYTES,
  TAMANO_MAXIMO_VIDEO_BYTES,
} from "../constants/denuncias.constants";
import { crearDenunciaSchema } from "../schemas/crear-denuncia.schema";
import type {
  EvidenciaDenunciaPayload,
  EvidenciaItemUI,
  MotivoDenunciaValue,
  TipoEvidenciaDenunciaValue,
  TipoInvertebradoValue,
  TipoUbicacionDenunciaValue,
  UrgenciaDenunciaValue,
} from "../types";

export interface DenunciaFormState {
  tipos_invertebrado: TipoInvertebradoValue[];
  motivos: MotivoDenunciaValue[];
  urgencia: UrgenciaDenunciaValue | "";
  tipo_ubicacion: TipoUbicacionDenunciaValue | "";
  ubicacion_detalle: string;
  fecha_hecho: string;
  fecha_desconocida_o_continua: boolean;
  relato: string;
  es_anonima: boolean;
  denunciante_nombre: string;
  denunciante_correo: string;
  denunciante_telefono: string;
}

const INITIAL_STATE: DenunciaFormState = {
  tipos_invertebrado: [],
  motivos: [],
  urgencia: "",
  tipo_ubicacion: "",
  ubicacion_detalle: "",
  fecha_hecho: "",
  fecha_desconocida_o_continua: false,
  relato: "",
  es_anonima: false,
  denunciante_nombre: "",
  denunciante_correo: "",
  denunciante_telefono: "",
};

function clasificarArchivo(file: File): {
  valido: boolean;
  tipo?: TipoEvidenciaDenunciaValue;
  resourceType?: "image" | "video" | "raw";
  error?: string;
} {
  if (
    FORMATOS_IMAGEN_PERMITIDOS.includes(
      file.type as (typeof FORMATOS_IMAGEN_PERMITIDOS)[number],
    )
  ) {
    return { valido: true, tipo: "IMAGEN", resourceType: "image" };
  }

  if (
    FORMATOS_VIDEO_PERMITIDOS.includes(
      file.type as (typeof FORMATOS_VIDEO_PERMITIDOS)[number],
    )
  ) {
    if (file.size > TAMANO_MAXIMO_VIDEO_BYTES) {
      return {
        valido: false,
        error: `"${file.name}" supera el límite de ${formatearPeso(TAMANO_MAXIMO_VIDEO_BYTES)} para videos.`,
      };
    }
    return { valido: true, tipo: "VIDEO", resourceType: "video" };
  }

  if (
    FORMATOS_DOCUMENTO_PERMITIDOS.includes(
      file.type as (typeof FORMATOS_DOCUMENTO_PERMITIDOS)[number],
    )
  ) {
    if (file.size > TAMANO_MAXIMO_DOCUMENTO_BYTES) {
      return {
        valido: false,
        error: `"${file.name}" supera el límite de ${formatearPeso(TAMANO_MAXIMO_DOCUMENTO_BYTES)} para documentos.`,
      };
    }
    return { valido: true, tipo: "DOCUMENTO", resourceType: "raw" };
  }

  return {
    valido: false,
    error: `"${file.name}" tiene un formato no compatible. Usa imágenes, videos (MP4/WEBM/MOV) o documentos (PDF/DOCX/TXT).`,
  };
}

function subirDirectoACloudinary(
  file: File,
  firma: {
    signature: string;
    timestamp: number;
    apiKey: string;
    cloudName: string;
    folder: string;
    resourceType: "image" | "video" | "raw";
    eager?: string;
  },
  onProgress: (porcentaje: number) => void,
): Promise<{
  secure_url: string;
  public_id: string;
  format?: string;
  bytes?: number;
}> {
  return new Promise((resolve, reject) => {
    const endpoint = `https://api.cloudinary.com/v1_1/${firma.cloudName}/${firma.resourceType}/upload`;
    const formData = new FormData();
    formData.append("file", file);
    formData.append("api_key", firma.apiKey);
    formData.append("timestamp", String(firma.timestamp));
    formData.append("signature", firma.signature);
    formData.append("folder", firma.folder);
    if (firma.eager) {
      formData.append("eager", firma.eager);
      formData.append("eager_async", "true");
    }

    const xhr = new XMLHttpRequest();
    xhr.open("POST", endpoint);

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        const pct = Math.min(
          99,
          Math.round((event.loaded / event.total) * 100),
        );
        onProgress(pct);
      }
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const parsed = JSON.parse(xhr.responseText);
          onProgress(100);
          resolve(parsed);
        } catch {
          reject(new Error("Respuesta inválida del servidor de archivos."));
        }
      } else {
        reject(new Error("No se pudo subir el archivo a la nube."));
      }
    };

    xhr.onerror = () => {
      reject(new Error("Error de conexión al subir la evidencia."));
    };

    xhr.send(formData);
  });
}

export function useDenunciaForm() {
  const [paso, setPaso] = useState<1 | 2 | 3>(1);
  const [form, setForm] = useState<DenunciaFormState>(INITIAL_STATE);
  const [evidencias, setEvidencias] = useState<EvidenciaItemUI[]>([]);
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [errorGeneral, setErrorGeneral] = useState<string | null>(null);
  const [codigoSeguimiento, setCodigoSeguimiento] = useState<string | null>(
    null,
  );
  const [isPending, startTransition] = useTransition();

  const subiendoEvidencias = evidencias.some(
    (item) => item.estado === "optimizando" || item.estado === "subiendo",
  );

  const toggleTipoInvertebrado = useCallback((valor: TipoInvertebradoValue) => {
    setForm((prev) => {
      const existe = prev.tipos_invertebrado.includes(valor);
      return {
        ...prev,
        tipos_invertebrado: existe
          ? prev.tipos_invertebrado.filter((v) => v !== valor)
          : [...prev.tipos_invertebrado, valor],
      };
    });
    setErrores((prev) => ({ ...prev, tipos_invertebrado: "" }));
  }, []);

  const toggleMotivo = useCallback((valor: MotivoDenunciaValue) => {
    setForm((prev) => {
      const existe = prev.motivos.includes(valor);
      return {
        ...prev,
        motivos: existe
          ? prev.motivos.filter((v) => v !== valor)
          : [...prev.motivos, valor],
      };
    });
    setErrores((prev) => ({ ...prev, motivos: "" }));
  }, []);

  const setCampo = useCallback(
    <K extends keyof DenunciaFormState>(
      campo: K,
      valor: DenunciaFormState[K],
    ) => {
      setForm((prev) => ({ ...prev, [campo]: valor }));
      setErrores((prev) => ({ ...prev, [campo]: "" }));
    },
    [],
  );

  const agregarEvidencias = useCallback(
    async (files: File[]) => {
      const disponibles = MAX_EVIDENCIAS_ARCHIVOS - evidencias.length;
      if (disponibles <= 0) {
        toast.error(
          `Puedes adjuntar un máximo de ${MAX_EVIDENCIAS_ARCHIVOS} archivos.`,
        );
        return;
      }

      const lote = files.slice(0, disponibles);
      if (files.length > disponibles) {
        toast.warning(
          `Solo se agregaron ${disponibles} archivo(s) para respetar el máximo de ${MAX_EVIDENCIAS_ARCHIVOS}.`,
        );
      }

      for (const file of lote) {
        const clasificacion = clasificarArchivo(file);
        if (
          !clasificacion.valido ||
          !clasificacion.tipo ||
          !clasificacion.resourceType
        ) {
          toast.error(clasificacion.error ?? "Archivo no permitido.");
          continue;
        }

        const itemId = crypto.randomUUID();
        const previewUrl =
          clasificacion.tipo === "IMAGEN"
            ? URL.createObjectURL(file)
            : undefined;

        setEvidencias((prev) => [
          ...prev,
          {
            id: itemId,
            nombre: file.name,
            tipo: clasificacion.tipo!,
            bytes: file.size,
            estado:
              clasificacion.tipo === "IMAGEN" ? "optimizando" : "subiendo",
            progreso: 0,
            previewUrl,
          },
        ]);

        try {
          let archivoFinal = file;

          if (clasificacion.tipo === "IMAGEN") {
            const resultadoImg = await prepararImagenParaSubir(file);
            if (!resultadoImg.ok) {
              setEvidencias((prev) =>
                prev.map((ev) =>
                  ev.id === itemId
                    ? { ...ev, estado: "error", error: resultadoImg.mensaje }
                    : ev,
                ),
              );
              continue;
            }
            archivoFinal = resultadoImg.file;
          }

          setEvidencias((prev) =>
            prev.map((ev) =>
              ev.id === itemId
                ? {
                    ...ev,
                    bytes: archivoFinal.size,
                    estado: "subiendo",
                    progreso: 5,
                  }
                : ev,
            ),
          );

          const firmaRes = await generarFirmaEvidenciaAction(
            clasificacion.resourceType,
          );
          if (!firmaRes.success) {
            throw new Error(firmaRes.error);
          }

          const respuestaCloud = await subirDirectoACloudinary(
            archivoFinal,
            firmaRes.data,
            (progreso) => {
              setEvidencias((prev) =>
                prev.map((ev) => (ev.id === itemId ? { ...ev, progreso } : ev)),
              );
            },
          );

          const uploaded: EvidenciaDenunciaPayload = {
            url: respuestaCloud.secure_url,
            public_id: respuestaCloud.public_id,
            tipo: clasificacion.tipo,
            nombre_original: file.name,
            formato: respuestaCloud.format,
            bytes: respuestaCloud.bytes ?? archivoFinal.size,
          };

          setEvidencias((prev) =>
            prev.map((ev) =>
              ev.id === itemId
                ? {
                    ...ev,
                    estado: "listo",
                    progreso: 100,
                    uploaded,
                  }
                : ev,
            ),
          );
        } catch (err) {
          const msg =
            err instanceof Error
              ? err.message
              : "No se pudo procesar este archivo.";
          setEvidencias((prev) =>
            prev.map((ev) =>
              ev.id === itemId ? { ...ev, estado: "error", error: msg } : ev,
            ),
          );
        }
      }
    },
    [evidencias.length],
  );

  const eliminarEvidencia = useCallback((id: string) => {
    setEvidencias((prev) => {
      const target = prev.find((ev) => ev.id === id);
      if (target?.previewUrl) {
        URL.revokeObjectURL(target.previewUrl);
      }
      return prev.filter((ev) => ev.id !== id);
    });
  }, []);

  const validarPaso = useCallback(
    (numeroPaso: 1 | 2 | 3): boolean => {
      const nuevosErrores: Record<string, string> = {};

      if (numeroPaso === 1) {
        if (form.tipos_invertebrado.length === 0) {
          nuevosErrores.tipos_invertebrado =
            "Selecciona al menos un grupo de invertebrados afectado.";
        }
        if (form.motivos.length === 0) {
          nuevosErrores.motivos =
            "Marca al menos una situación o motivo de denuncia.";
        }
        if (!form.urgencia) {
          nuevosErrores.urgencia = "Indica el estado de urgencia del caso.";
        }
      }

      if (numeroPaso === 2) {
        if (!form.tipo_ubicacion) {
          nuevosErrores.tipo_ubicacion =
            "Selecciona si ocurrió en un espacio físico o entorno digital.";
        } else if (form.ubicacion_detalle.trim().length < 3) {
          nuevosErrores.ubicacion_detalle =
            form.tipo_ubicacion === "ESPACIO_FISICO"
              ? "Ingresa una dirección, comuna/ciudad o coordenadas."
              : "Ingresa el enlace (URL) o nombre de usuario/perfil.";
        }

        if (!form.fecha_desconocida_o_continua && !form.fecha_hecho) {
          nuevosErrores.fecha_hecho =
            "Selecciona una fecha aproximada o marca la casilla de fecha desconocida / continua.";
        }

        const relatoLimpio = form.relato.trim();
        if (relatoLimpio.length < 15) {
          nuevosErrores.relato =
            "Describe brevemente lo sucedido (mínimo 15 caracteres).";
        } else if (relatoLimpio.length > MAX_RELATO_CARACTERES) {
          nuevosErrores.relato = `El relato no puede superar los ${MAX_RELATO_CARACTERES} caracteres.`;
        }
      }

      if (numeroPaso === 3) {
        const correo = form.denunciante_correo.trim();
        if (!form.es_anonima) {
          if (form.denunciante_nombre.trim().length < 2) {
            nuevosErrores.denunciante_nombre =
              "Ingresa tu nombre para poder identificarte.";
          }
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
            nuevosErrores.denunciante_correo =
              "Ingresa un correo electrónico válido.";
          }
          if (form.denunciante_telefono.trim().length < 6) {
            nuevosErrores.denunciante_telefono =
              "Ingresa un teléfono o WhatsApp de contacto.";
          }
        } else if (correo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
          nuevosErrores.denunciante_correo =
            "El correo opcional no tiene un formato válido.";
        }
      }

      setErrores(nuevosErrores);
      return Object.keys(nuevosErrores).length === 0;
    },
    [form],
  );

  const avanzarPaso = useCallback(() => {
    if (paso === 2 && subiendoEvidencias) {
      toast.info("Espera a que terminen de subirse tus archivos de prueba.");
      return;
    }
    if (validarPaso(paso)) {
      setPaso((prev) => (prev < 3 ? ((prev + 1) as 1 | 2 | 3) : prev));
      setErrorGeneral(null);
    }
  }, [paso, subiendoEvidencias, validarPaso]);

  const retrocederPaso = useCallback(() => {
    setErrorGeneral(null);
    setPaso((prev) => (prev > 1 ? ((prev - 1) as 1 | 2 | 3) : prev));
  }, []);

  const enviarDenuncia = useCallback(() => {
    if (!validarPaso(3)) return;

    if (subiendoEvidencias) {
      toast.info("Aún hay archivos subiéndose. Espera un momento.");
      return;
    }

    const evidenciasListas = evidencias
      .filter((ev) => ev.estado === "listo" && ev.uploaded)
      .map((ev) => ev.uploaded!);

    const payload = {
      tipos_invertebrado: form.tipos_invertebrado,
      motivos: form.motivos,
      urgencia: form.urgencia as NonNullable<DenunciaFormState["urgencia"]>,
      tipo_ubicacion: form.tipo_ubicacion as NonNullable<
        DenunciaFormState["tipo_ubicacion"]
      >,
      ubicacion_detalle: form.ubicacion_detalle.trim(),
      fecha_hecho: form.fecha_desconocida_o_continua
        ? null
        : form.fecha_hecho || null,
      fecha_desconocida_o_continua: form.fecha_desconocida_o_continua,
      relato: form.relato.trim(),
      evidencias: evidenciasListas,
      es_anonima: form.es_anonima,
      denunciante_nombre: form.es_anonima
        ? null
        : form.denunciante_nombre.trim(),
      denunciante_correo: form.denunciante_correo.trim() || null,
      denunciante_telefono: form.es_anonima
        ? null
        : form.denunciante_telefono.trim(),
    };

    const parsed = crearDenunciaSchema.safeParse(payload);
    if (!parsed.success) {
      setErrorGeneral(
        parsed.error.issues[0]?.message ??
          "Revisa los datos ingresados antes de enviar.",
      );
      return;
    }

    setErrorGeneral(null);

    startTransition(async () => {
      const res = await crearDenunciaAction(parsed.data);
      if (res.success && res.codigoSeguimiento) {
        setCodigoSeguimiento(res.codigoSeguimiento);
        toast.success("Denuncia registrada correctamente.");
      } else {
        const msg =
          res.error ?? "No se pudo registrar la denuncia. Intenta nuevamente.";
        setErrorGeneral(msg);
        toast.error(msg);
      }
    });
  }, [evidencias, form, subiendoEvidencias, validarPaso]);

  const reiniciarFormulario = useCallback(() => {
    for (const ev of evidencias) {
      if (ev.previewUrl) URL.revokeObjectURL(ev.previewUrl);
    }
    setForm(INITIAL_STATE);
    setEvidencias([]);
    setErrores({});
    setErrorGeneral(null);
    setCodigoSeguimiento(null);
    setPaso(1);
  }, [evidencias]);

  return {
    paso,
    form,
    evidencias,
    errores,
    errorGeneral,
    codigoSeguimiento,
    isPending,
    subiendoEvidencias,
    toggleTipoInvertebrado,
    toggleMotivo,
    setCampo,
    agregarEvidencias,
    eliminarEvidencia,
    avanzarPaso,
    retrocederPaso,
    enviarDenuncia,
    reiniciarFormulario,
  };
}
