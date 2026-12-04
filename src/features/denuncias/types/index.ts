export type TipoInvertebradoValue =
  | "POLINIZADORES"
  | "ARACNIDOS"
  | "INSECTOS"
  | "INVERTEBRADOS_ACUATICOS"
  | "MOLUSCOS_ANELIDOS"
  | "OTRO_NO_SEGURO";

export type MotivoDenunciaValue =
  | "VENTA_TRAFICO_ILEGAL"
  | "MALTRATO_CRUELDAD"
  | "DESTRUCCION_HABITAT_NIDOS"
  | "USO_INDEBIDO_PESTICIDAS"
  | "EXHIBICION_EXPLOTACION_COMERCIAL"
  | "OTRO";

export type UrgenciaDenunciaValue =
  | "URGENTE_EN_CURSO"
  | "PREVENTIVO_CONTINUO"
  | "HECHO_PASADO";

export type TipoUbicacionDenunciaValue = "ESPACIO_FISICO" | "ENTORNO_DIGITAL";

export type TipoEvidenciaDenunciaValue = "IMAGEN" | "VIDEO" | "DOCUMENTO";

export type EstadoDenunciaValue =
  | "RECIBIDA"
  | "EN_REVISION"
  | "EN_INVESTIGACION"
  | "RESUELTA"
  | "ARCHIVADA";

export interface EvidenciaDenunciaAdmin {
  id: string;
  url: string;
  tipo: TipoEvidenciaDenunciaValue;
  nombre_original: string;
  formato: string | null;
  bytes: number | null;
  fecha_creacion: Date;
}

export interface DenunciaAdmin {
  id: string;
  codigo_seguimiento: string;
  tipos_invertebrado: TipoInvertebradoValue[];
  motivos: MotivoDenunciaValue[];
  urgencia: UrgenciaDenunciaValue;
  tipo_ubicacion: TipoUbicacionDenunciaValue;
  ubicacion_detalle: string;
  fecha_hecho: Date | null;
  fecha_desconocida_o_continua: boolean;
  relato: string;
  es_anonima: boolean;
  denunciante_nombre: string | null;
  denunciante_correo: string | null;
  denunciante_telefono: string | null;
  estado: EstadoDenunciaValue;
  fecha_creacion: Date;
  fecha_actualizacion: Date;
  evidencias: EvidenciaDenunciaAdmin[];
}

export interface EvidenciaDenunciaPayload {
  url: string;
  public_id?: string;
  tipo: TipoEvidenciaDenunciaValue;
  nombre_original: string;
  formato?: string;
  bytes?: number;
}

export interface EvidenciaItemUI {
  id: string;
  nombre: string;
  tipo: TipoEvidenciaDenunciaValue;
  bytes: number;
  estado: "optimizando" | "subiendo" | "listo" | "error";
  progreso: number;
  previewUrl?: string;
  error?: string;
  uploaded?: EvidenciaDenunciaPayload;
}

export interface CrearDenunciaResponse {
  success: boolean;
  codigoSeguimiento?: string;
  error?: string;
}

export interface FirmaSubidaCloudinary {
  signature: string;
  timestamp: number;
  apiKey: string;
  cloudName: string;
  folder: string;
  resourceType: "image" | "video" | "raw";
  eager?: string;
}
