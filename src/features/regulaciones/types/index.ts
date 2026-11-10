import {
  EstadoAprobacionProducto,
  EstadoRegulatorio,
  PermisoSustrato,
} from "@/generated/prisma/enums";
import type { perfilPaisModel } from "@/generated/prisma/models/perfilPais";
import type { obtenerPerfilParaEdicion } from "../repositories/obtener-perfil-para-edicion";

export { EstadoAprobacionProducto, EstadoRegulatorio, PermisoSustrato };
export type PerfilPais = perfilPaisModel;

export type PerfilPaisEdicion = NonNullable<
  Awaited<ReturnType<typeof obtenerPerfilParaEdicion>>
>;

export interface TipoProductoBsfItem {
  id: string;
  slug: string;
  nombre: string;
  descripcion: string | null;
}

export interface EspecieDestinoItem {
  id: string;
  slug: string;
  nombre: string;
  descripcion: string | null;
}

export interface TipoSustratoItem {
  id: string;
  slug: string;
  nombre: string;
  descripcion: string | null;
}

export interface AutoridadItem {
  id: string;
  nombre: string;
  rol: string;
  url: string | null;
  orden: number;
}

export interface PasoCumplimientoItem {
  id: string;
  orden: number;
  paso: string;
  detalle: string;
}

export interface EmpresaReferenteItem {
  id: string;
  nombre: string;
  ubicacion: string;
  modelo: string;
  url: string | null;
}

export interface RecursoNormativoItem {
  id: string;
  titulo: string;
  url: string;
}

export interface RegulacionSustratoItem {
  id: string;
  permiso: PermisoSustrato;
  descripcion_original: string | null;
  notas: string | null;
  categorias_sustrato: {
    tipo_sustrato: TipoSustratoItem;
  }[];
}

export interface RegulacionProductoItem {
  id: string;
  estado: EstadoAprobacionProducto;
  notas: string | null;
  tipo_producto: TipoProductoBsfItem;
  especies_destino: {
    especie_destino: EspecieDestinoItem;
  }[];
}

export interface PaisRelacionadoItem {
  id: string;
  pais_destino: {
    slug: string;
    nombre: string;
    bandera: string;
    region: string;
    estado: EstadoRegulatorio;
  };
}

export interface PerfilPaisResumen {
  id: string;
  slug: string;
  nombre: string;
  bandera: string;
  region: string;
  estado: EstadoRegulatorio;
  meta_descripcion: string;
  fecha_actualizacion_fuente: string | null;
}

export interface FiltrosRegulacion {
  region?: string;
  estado?: EstadoRegulatorio;
  sustratoSlug?: string;
  permisoSustrato?: PermisoSustrato;
  productoSlug?: string;
  especieSlug?: string;
  estadoProducto?: EstadoAprobacionProducto;
  busqueda?: string;
}
