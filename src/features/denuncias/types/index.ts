export type TipoInvertebradoValue =
  | "POLINIZADORES"
  | "ARACNIDOS"
  | "INSECTOS_TERRESTRES"
  | "INVERTEBRADOS_ACUATICOS_MARINOS"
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
