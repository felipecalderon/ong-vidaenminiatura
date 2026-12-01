import {
  estadosProducto,
  permisosMaterial,
  type OpcionAtlas,
  type OpcionesAtlas,
} from "../lib/filtros-atlas";
import type { PerfilExplorador } from "../repositories/atlas-publico";
import type { FiltrosRegulacion } from "../types";

const ordenar = new Intl.Collator("es", { sensitivity: "base" });

function normalizar(valor: string) {
  return valor.toLocaleLowerCase("es").normalize("NFD").replace(/\p{M}/gu, "");
}

function opciones(terminos: Iterable<OpcionAtlas>) {
  return [
    ...new Map(
      Array.from(terminos, (opcion) => [opcion.valor, opcion]),
    ).values(),
  ].sort((a, b) => ordenar.compare(a.etiqueta, b.etiqueta));
}

export function explorarAtlas(
  perfiles: PerfilExplorador[],
  filtros: FiltrosRegulacion,
) {
  const regiones: OpcionAtlas[] = [];
  const materiales: OpcionAtlas[] = [];
  const productos: OpcionAtlas[] = [];
  const especies: OpcionAtlas[] = [];
  const palabras = filtros.busqueda
    ? normalizar(filtros.busqueda).split(/\s+/)
    : [];
  const filtrarMaterial = Boolean(
    filtros.sustratoSlug || filtros.permisoSustrato,
  );
  const filtrarProducto = Boolean(
    filtros.productoSlug || filtros.especieSlug || filtros.estadoProducto,
  );

  const resultados = perfiles
    .flatMap((perfil) => {
      const region = perfil.region.trim();
      if (region) regiones.push({ valor: region, etiqueta: region });
      for (const regla of perfil.regulaciones_sustratos) {
        for (const { tipo_sustrato: tipo } of regla.categorias_sustrato) {
          materiales.push({ valor: tipo.slug, etiqueta: tipo.nombre });
        }
      }
      for (const regla of perfil.regulaciones_productos) {
        productos.push({
          valor: regla.tipo_producto.slug,
          etiqueta: regla.tipo_producto.nombre,
        });
        for (const { especie_destino: especie } of regla.especies_destino) {
          especies.push({ valor: especie.slug, etiqueta: especie.nombre });
        }
      }

      if (filtros.region && filtros.region !== region) return [];
      if (filtros.estado && filtros.estado !== perfil.estado) return [];

      const razonesMaterial = perfil.regulaciones_sustratos.flatMap((regla) => {
        if (
          filtros.permisoSustrato &&
          filtros.permisoSustrato !== regla.permiso
        )
          return [];
        const tipos = regla.categorias_sustrato
          .map(({ tipo_sustrato }) => tipo_sustrato)
          .filter(
            (tipo) =>
              !filtros.sustratoSlug || tipo.slug === filtros.sustratoSlug,
          );
        const estado = permisosMaterial[regla.permiso];
        if (!tipos.length) {
          return filtros.sustratoSlug
            ? []
            : [{ nombre: "Material sin categoría", estado }];
        }
        return tipos.map(({ nombre }) => ({ nombre, estado }));
      });

      const razonesProducto = perfil.regulaciones_productos.flatMap((regla) => {
        if (
          filtros.productoSlug &&
          filtros.productoSlug !== regla.tipo_producto.slug
        )
          return [];
        if (filtros.estadoProducto && filtros.estadoProducto !== regla.estado)
          return [];
        const destinos = regla.especies_destino
          .map(({ especie_destino }) => especie_destino)
          .filter(
            (especie) =>
              !filtros.especieSlug || especie.slug === filtros.especieSlug,
          );
        if (filtros.especieSlug && !destinos.length) return [];
        return [
          {
            nombre: regla.tipo_producto.nombre,
            destinos: destinos.map(({ nombre }) => nombre),
            estado: estadosProducto[regla.estado],
          },
        ];
      });

      if (filtrarMaterial && !razonesMaterial.length) return [];
      if (filtrarProducto && !razonesProducto.length) return [];

      const coincide = (texto: string) =>
        palabras.some((palabra) => normalizar(texto).includes(palabra));
      const coincidenciasMaterial = razonesMaterial.filter((regla) =>
        coincide(regla.nombre),
      );
      const coincidenciasProducto = razonesProducto.filter((regla) =>
        coincide([regla.nombre, ...regla.destinos].join(" ")),
      );
      const texto = normalizar(
        [
          perfil.nombre,
          region,
          ...razonesMaterial.map(({ nombre }) => nombre),
          ...razonesProducto.flatMap(({ nombre, destinos }) => [
            nombre,
            ...destinos,
          ]),
        ].join(" "),
      );
      if (!palabras.every((palabra) => texto.includes(palabra))) return [];

      const motivos = [
        ...(filtrarMaterial ? razonesMaterial : coincidenciasMaterial).map(
          ({ nombre, estado }) => `${nombre}: ${estado}`,
        ),
        ...(filtrarProducto ? razonesProducto : coincidenciasProducto).map(
          ({ nombre, destinos, estado }) =>
            `${nombre}${destinos.length ? ` · ${destinos.join(", ")}` : ""}: ${estado}`,
        ),
      ];
      return [
        {
          slug: perfil.slug,
          nombre: perfil.nombre,
          bandera: perfil.bandera,
          region,
          estado: perfil.estado,
          resumen: perfil.meta_descripcion,
          motivos: [...new Set(motivos)].sort(ordenar.compare),
        },
      ];
    })
    .sort(
      (a, b) =>
        ordenar.compare(a.nombre, b.nombre) || ordenar.compare(a.slug, b.slug),
    );

  const filtrosDisponibles: OpcionesAtlas = {
    regiones: opciones(regiones),
    materiales: opciones(materiales),
    productos: opciones(productos),
    especies: opciones(especies),
  };

  return { resultados, filtrosDisponibles, totalPerfiles: perfiles.length };
}

export type ResultadoAtlas = ReturnType<
  typeof explorarAtlas
>["resultados"][number];
