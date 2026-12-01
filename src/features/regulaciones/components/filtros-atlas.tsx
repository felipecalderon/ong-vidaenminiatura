import Link from "next/link";
import {
  estadosProducto,
  estadosTerritoriales,
  permisosMaterial,
  type OpcionAtlas,
  type OpcionesAtlas,
} from "../lib/filtros-atlas";
import type { FiltrosRegulacion } from "../types";

const control =
  "min-h-11 w-full rounded-lg border border-outline-variant bg-background px-3 py-2 text-base text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-sm";

function Selector({
  nombre,
  etiqueta,
  opciones,
  valor,
}: {
  nombre: string;
  etiqueta: string;
  opciones: OpcionAtlas[];
  valor?: string;
}) {
  return (
    <label className="grid min-w-0 content-start gap-1.5 text-sm font-semibold">
      {etiqueta}
      <select name={nombre} className={control} defaultValue={valor ?? ""}>
        <option value="">Cualquiera</option>
        {valor && !opciones.some((opcion) => opcion.valor === valor) && (
          <option value={valor}>Valor no disponible</option>
        )}
        {opciones.map((opcion) => (
          <option key={opcion.valor} value={opcion.valor}>
            {opcion.etiqueta}
          </option>
        ))}
      </select>
    </label>
  );
}

function opcionesEstado(estados: Record<string, string>) {
  return Object.entries(estados).map(([valor, etiqueta]) => ({
    valor,
    etiqueta,
  }));
}

export function FiltrosAtlas({
  filtros,
  disponibles,
}: {
  filtros: FiltrosRegulacion;
  disponibles: OpcionesAtlas;
}) {
  const avanzado = Boolean(
    filtros.estado ||
      filtros.sustratoSlug ||
      filtros.permisoSustrato ||
      filtros.productoSlug ||
      filtros.especieSlug ||
      filtros.estadoProducto,
  );
  const hayFiltros = avanzado || Boolean(filtros.busqueda || filtros.region);

  return (
    <form
      action="/regulaciones#resultados"
      method="get"
      role="search"
      aria-label="Buscar en el atlas"
      className="space-y-4"
    >
      <div className="grid gap-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <label className="grid gap-1.5 text-sm font-semibold">
          Buscar en el atlas
          <input
            name="q"
            type="search"
            className={control}
            maxLength={120}
            placeholder="País, material, producto o especie"
            defaultValue={filtros.busqueda ?? ""}
          />
        </label>
        <Selector
          nombre="region"
          etiqueta="Región"
          opciones={disponibles.regiones}
          valor={filtros.region}
        />
      </div>
      <details
        id="filtros-tematicos"
        open={avanzado || undefined}
        className="scroll-mt-28 rounded-lg border border-outline-variant"
      >
        <summary className="min-h-11 cursor-pointer px-3 py-3 text-sm font-bold text-primary">
          Filtrar por material, producto, especie o estado
        </summary>
        <div className="grid gap-5 border-t border-outline-variant p-3 sm:grid-cols-2">
          <fieldset className="grid min-w-0 content-start gap-3">
            <legend className="mb-2 text-sm font-bold">
              País y alimentación de las larvas
            </legend>
            <Selector
              nombre="estado"
              etiqueta="Marco regulatorio"
              opciones={opcionesEstado(estadosTerritoriales)}
              valor={filtros.estado}
            />
            <Selector
              nombre="material"
              etiqueta="Material de alimentación"
              opciones={disponibles.materiales}
              valor={filtros.sustratoSlug}
            />
            <Selector
              nombre="permiso"
              etiqueta="Permiso del material"
              opciones={opcionesEstado(permisosMaterial)}
              valor={filtros.permisoSustrato}
            />
          </fieldset>
          <fieldset className="grid min-w-0 content-start gap-3">
            <legend className="mb-2 text-sm font-bold">
              Productos y sus usos
            </legend>
            <Selector
              nombre="producto"
              etiqueta="Tipo de producto"
              opciones={disponibles.productos}
              valor={filtros.productoSlug}
            />
            <Selector
              nombre="especie"
              etiqueta="Especie de destino"
              opciones={disponibles.especies}
              valor={filtros.especieSlug}
            />
            <Selector
              nombre="aprobacion"
              etiqueta="Estado del producto"
              opciones={opcionesEstado(estadosProducto)}
              valor={filtros.estadoProducto}
            />
          </fieldset>
        </div>
      </details>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <button
          type="submit"
          className="min-h-11 rounded-lg bg-primary px-5 py-2 text-sm font-bold text-on-primary hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Ver países
        </button>
        {hayFiltros && (
          <Link
            href="/regulaciones#resultados"
            className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4"
          >
            Limpiar filtros
          </Link>
        )}
      </div>
    </form>
  );
}
