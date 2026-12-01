import {
  EstadoAprobacionProducto,
  EstadoRegulatorio,
  PermisoSustrato,
} from "@/generated/prisma/enums";
import type { FiltrosRegulacion } from "../types";

export const estadosTerritoriales = {
  ESTABLECIDO: "Marco establecido",
  PARCIAL: "Marco parcial",
  EN_DESARROLLO: "En desarrollo",
  INDEFINIDO: "Marco no definido",
} satisfies Record<EstadoRegulatorio, string>;

export const permisosMaterial = {
  SI: "Permitido",
  CONDICIONAL: "Permitido con condiciones",
  NO: "No permitido",
  EN_REVISION: "En revisión",
} satisfies Record<PermisoSustrato, string>;

export const estadosProducto = {
  APROBADO: "Aprobado",
  PENDIENTE: "Pendiente",
  CONDICIONAL: "Aprobación condicionada",
} satisfies Record<EstadoAprobacionProducto, string>;

export type ParametrosAtlas = Record<string, string | string[] | undefined>;

export type OpcionAtlas = { valor: string; etiqueta: string };
export type OpcionesAtlas = {
  regiones: OpcionAtlas[];
  materiales: OpcionAtlas[];
  productos: OpcionAtlas[];
  especies: OpcionAtlas[];
};

function leerValor(param: ParametrosAtlas[string], limite = 120) {
  return typeof param === "string"
    ? param.trim().slice(0, limite) || undefined
    : undefined;
}

function leerEnum<T extends string>(
  param: ParametrosAtlas[string],
  opciones: Record<string, T>,
) {
  const valor = leerValor(param);
  return Object.values(opciones).find((opcion) => opcion === valor);
}

export function leerFiltrosAtlas(params: ParametrosAtlas): FiltrosRegulacion {
  return {
    busqueda: leerValor(params.q),
    region: leerValor(params.region),
    estado: leerEnum(params.estado, EstadoRegulatorio),
    sustratoSlug: leerValor(params.material),
    permisoSustrato: leerEnum(params.permiso, PermisoSustrato),
    productoSlug: leerValor(params.producto),
    especieSlug: leerValor(params.especie),
    estadoProducto: leerEnum(params.aprobacion, EstadoAprobacionProducto),
  };
}

export function serializarFiltrosAtlas(filtros: FiltrosRegulacion) {
  const params = new URLSearchParams();
  const entradas = {
    q: filtros.busqueda,
    region: filtros.region,
    estado: filtros.estado,
    material: filtros.sustratoSlug,
    permiso: filtros.permisoSustrato,
    producto: filtros.productoSlug,
    especie: filtros.especieSlug,
    aprobacion: filtros.estadoProducto,
  };
  for (const [nombre, valor] of Object.entries(entradas)) {
    if (valor) params.set(nombre, valor);
  }
  return params.toString();
}

export function enlaceAtlas(filtros: FiltrosRegulacion = {}) {
  const query = serializarFiltrosAtlas(filtros);
  return query ? `/regulaciones?${query}` : "/regulaciones";
}

export function enlaceFichaAtlas(
  slug: string,
  filtros: FiltrosRegulacion = {},
) {
  const pathname = `/regulaciones/${encodeURIComponent(slug)}`;
  const volver = serializarFiltrosAtlas(filtros);
  return volver ? `${pathname}?${new URLSearchParams({ volver })}` : pathname;
}
