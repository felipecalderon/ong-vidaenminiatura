import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { enlaceFichaAtlas, estadosTerritoriales } from "../lib/filtros-atlas";
import type { consultarAtlas } from "../queries/consultar-atlas";
import type { FiltrosRegulacion } from "../types";
import { FiltrosAtlas } from "./filtros-atlas";
import { Bandera } from "@/components/compartido/bandera";

const recorrido = [
  ["Cada País", "Su propio marco regulatorio"],
  ["Material", "Con qué se alimentan las larvas"],
  ["Producto y especie", "Qué se obtiene con qué fines"],
];

export function ExploradorAtlas({
  filtros,
  datos,
}: {
  filtros: FiltrosRegulacion;
  datos: Awaited<ReturnType<typeof consultarAtlas>>;
}) {
  const { resultados, filtrosDisponibles, totalPerfiles } = datos;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
      <header className="rounded-2xl border border-outline-variant bg-surface px-5 py-7 sm:px-9 sm:py-10">
        <p className="text-xs font-bold uppercase tracking-widest text-primary">
          Atlas regulatorio de Más Insectos
        </p>
        <h1 className="mt-3 max-w-4xl text-balance text-4xl font-black leading-none tracking-tight sm:text-6xl">
          ¿Cómo se regula la producción de proteína de insecto a nivel mundial?
        </h1>
        <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
          Explora cómo distintos países regulan la producción proteica con
          larvas de mosca (mosca soldado negro - BSF), desde su alimentación
          hasta el uso de los productos obtenidos.
        </p>
        <p className="text-primary max-w-2xl italic mt-4">
          Importante: Esta guía es únicamente un punto de partida. Nada en esta
          página constituye asesoramiento legal. Consulte siempre a
          especialistas.
        </p>
        <ol
          aria-label="Claves para leer el atlas"
          className="mt-6 grid gap-3 border-t border-outline-variant pt-4 sm:grid-cols-3"
        >
          {recorrido.map(([titulo, detalle], indice) => (
            <li
              key={titulo}
              className="flex gap-3 sm:border-l sm:border-outline-variant sm:pl-3"
            >
              <span
                aria-hidden="true"
                className="shrink-0 font-bold text-primary"
              >
                {indice + 1}.
              </span>
              <span className="text-sm leading-snug text-muted-foreground">
                <strong className="block text-foreground">{titulo}</strong>
                {detalle}
              </span>
            </li>
          ))}
        </ol>
      </header>

      {totalPerfiles > 0 && (
        <div className="mt-6 rounded-xl border border-outline-variant bg-surface p-4 sm:p-6">
          <FiltrosAtlas filtros={filtros} disponibles={filtrosDisponibles} />
        </div>
      )}

      <section
        id="resultados"
        aria-labelledby="titulo-resultados"
        className="mt-10 scroll-mt-28"
      >
        <h2
          id="titulo-resultados"
          className="text-2xl font-black tracking-tight sm:text-3xl"
        >
          Explora por país
        </h2>
        {resultados.length > 0 ? (
          <>
            <p className="mt-1 text-sm text-muted-foreground">
              {resultados.length === 1
                ? "1 país encontrado"
                : `${resultados.length} países encontrados`}
            </p>
            <ul className="mt-5 grid gap-3 md:grid-cols-2">
              {resultados.map((perfil) => (
                <li
                  key={perfil.slug}
                  className="min-w-0 rounded-xl border border-outline-variant bg-surface p-5"
                >
                  <p className="text-sm font-semibold text-muted-foreground">
                    {perfil.region || "Región no registrada"}
                  </p>
                  <h3 className="mt-1 text-xl font-bold">
                    <Link
                      href={enlaceFichaAtlas(perfil.slug, filtros)}
                      className="inline-flex min-h-11 items-center gap-2 wrap-break-word text-primary underline-offset-4 hover:underline"
                    >
                      <Bandera bandera={perfil.bandera} /> {perfil.nombre}
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 shrink-0"
                      />
                    </Link>
                  </h3>
                  <p className="text-sm font-semibold">
                    {estadosTerritoriales[perfil.estado]}
                  </p>
                  {perfil.resumen.trim() && (
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {perfil.resumen}
                    </p>
                  )}
                  {perfil.motivos.length > 0 && (
                    <ul
                      aria-label="Coincidencias temáticas"
                      className="mt-4 space-y-1 border-t border-outline-variant pt-3 text-sm leading-relaxed"
                    >
                      {perfil.motivos.slice(0, 3).map((motivo) => (
                        <li key={motivo}>{motivo}</li>
                      ))}
                      {perfil.motivos.length > 3 && (
                        <li className="text-muted-foreground">
                          Más coincidencias en la ficha
                        </li>
                      )}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <div className="mt-4 rounded-xl border border-outline-variant bg-surface p-5">
            {totalPerfiles ? (
              <>
                <p className="font-bold">
                  No hay fichas que coincidan con estos filtros.
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Prueba con menos filtros. Que no haya resultados no significa
                  que un uso esté prohibido.
                </p>
                <Link
                  href="/regulaciones#resultados"
                  className="mt-3 inline-flex min-h-11 items-center font-semibold text-primary underline"
                >
                  Ver todas las fichas
                </Link>
              </>
            ) : (
              <p className="text-muted-foreground">
                Todavía no hay fichas de países en el atlas.
              </p>
            )}
          </div>
        )}
      </section>
      <section className="mt-10">
        <p className="text-right text-primary underline italic">
          <Link href="https://flybox.bio/" target="_blank">
            Fuente: Flybox
          </Link>
        </p>
      </section>
    </div>
  );
}
