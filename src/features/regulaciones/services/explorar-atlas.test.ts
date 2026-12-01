import assert from "node:assert/strict";
import { test } from "node:test";
import {
  enlaceAtlas,
  enlaceFichaAtlas,
  leerFiltrosAtlas,
} from "../lib/filtros-atlas";
import type { PerfilExplorador } from "../repositories/atlas-publico";
import { explorarAtlas } from "./explorar-atlas";

const perfil: PerfilExplorador = {
  slug: "perfil-de-prueba",
  nombre: "País de prueba",
  bandera: "",
  region: "Región de prueba",
  estado: "ESTABLECIDO",
  meta_descripcion: "Ejemplo sintético",
  regulaciones_sustratos: [
    {
      permiso: "NO",
      categorias_sustrato: [
        { tipo_sustrato: { slug: "material-a", nombre: "Material A" } },
      ],
    },
    {
      permiso: "SI",
      categorias_sustrato: [
        { tipo_sustrato: { slug: "material-b", nombre: "Material B" } },
      ],
    },
  ],
  regulaciones_productos: [
    {
      estado: "PENDIENTE",
      tipo_producto: { slug: "producto-a", nombre: "Producto A" },
      especies_destino: [{ especie_destino: { slug: "aves", nombre: "Aves" } }],
    },
    {
      estado: "APROBADO",
      tipo_producto: { slug: "producto-b", nombre: "Producto B" },
      especies_destino: [
        { especie_destino: { slug: "peces", nombre: "Peces" } },
      ],
    },
  ],
};

test("material y permiso deben coincidir en la misma regla", () => {
  const consulta = { sustratoSlug: "material-a" };
  assert.equal(
    explorarAtlas([perfil], { ...consulta, permisoSustrato: "SI" }).resultados
      .length,
    0,
  );
  const { resultados } = explorarAtlas([perfil], {
    ...consulta,
    permisoSustrato: "NO",
  });
  assert.deepEqual(
    resultados.map((item) => item.motivos),
    [["Material A: No permitido"]],
  );
});

test("producto, especie y aprobación deben coincidir en la misma regla", () => {
  const consulta = { productoSlug: "producto-a", especieSlug: "aves" };
  assert.equal(
    explorarAtlas([perfil], { ...consulta, estadoProducto: "APROBADO" })
      .resultados.length,
    0,
  );
  assert.equal(
    explorarAtlas([perfil], { ...consulta, especieSlug: "peces" }).resultados
      .length,
    0,
  );
  assert.equal(
    explorarAtlas([perfil], { ...consulta, estadoProducto: "PENDIENTE" })
      .resultados.length,
    1,
  );
});

test("la búsqueda acepta tildes omitidas y muestra la evidencia temática", () => {
  const { resultados } = explorarAtlas([perfil], { busqueda: "pais aves" });
  assert.deepEqual(
    resultados.map((item) => item.motivos),
    [["Producto A · Aves: Pendiente"]],
  );
});

test("la URL conserva los filtros válidos y descarta parámetros ambiguos", () => {
  const filtros = leerFiltrosAtlas({
    q: "  país  ",
    material: "material-a",
    permiso: "NO",
    estado: ["PARCIAL", "ESTABLECIDO"],
    aprobacion: "valor-inválido",
  });
  const url = new URL(enlaceAtlas(filtros), "https://example.org");
  assert.deepEqual(
    leerFiltrosAtlas(Object.fromEntries(url.searchParams)),
    filtros,
  );
  assert.equal(url.searchParams.has("estado"), false);
  assert.equal(url.searchParams.has("aprobacion"), false);

  const ficha = new URL(
    enlaceFichaAtlas(perfil.slug, filtros),
    "https://example.org",
  );
  const vuelta = new URLSearchParams(ficha.searchParams.get("volver") ?? "");
  assert.deepEqual(leerFiltrosAtlas(Object.fromEntries(vuelta)), filtros);
});
