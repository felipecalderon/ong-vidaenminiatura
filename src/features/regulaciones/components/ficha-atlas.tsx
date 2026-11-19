import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  enlaceAtlas,
  enlaceFichaAtlas,
  estadosProducto,
  estadosTerritoriales,
  permisosMaterial,
} from "../lib/filtros-atlas";
import type { FichaPublica } from "../repositories/atlas-publico";
import type { FiltrosRegulacion } from "../types";
import { toCountryCode } from "@/lib/utils";
import { Bandera } from "@/components/compartido/bandera";

const secciones = [
  ["resumen", "Lo esencial"],
  ["materiales", "Alimentación de las larvas"],
  ["productos", "Productos y usos"],
  ["fuentes", "Autoridades y fuentes"],
  ["relacionados", "Otros países"],
] as const;

const enlace =
  "font-semibold text-primary underline underline-offset-4 hover:no-underline";

function Seccion({
  posicion,
  children,
}: {
  posicion: 0 | 1 | 2 | 3 | 4;
  children: ReactNode;
}) {
  const [id, titulo] = secciones[posicion];
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="scroll-mt-28 border-t border-outline-variant pt-6"
    >
      <h2 id={`${id}-titulo`} className="text-2xl font-black tracking-tight">
        {titulo}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function Texto({ children }: { children: string }) {
  return (
    <p className="whitespace-pre-line wrap-break-word leading-relaxed text-muted-foreground">
      {children}
    </p>
  );
}

function urlFuente(url: string | null) {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    return ["https:", "http:"].includes(parsed.protocol) ? parsed.href : null;
  } catch {
    return null;
  }
}

function Fuente({ titulo, url }: { titulo: string; url: string | null }) {
  const href = urlFuente(url);
  return href ? (
    <a href={href} className={enlace}>
      {titulo} <ArrowUpRight aria-hidden="true" className="inline size-4" />
    </a>
  ) : (
    <span className="font-semibold">{titulo}</span>
  );
}

function Tema({
  filtros,
  children,
}: {
  filtros: FiltrosRegulacion;
  children: string;
}) {
  return (
    <Link
      href={`${enlaceAtlas(filtros)}#resultados`}
      className="inline-flex min-h-11 max-w-full items-center gap-1.5 rounded-lg border border-outline-variant px-3 py-1.5 text-sm font-semibold text-primary hover:bg-surface-container"
    >
      <span className="min-w-0 wrap-break-word">{children}</span>
      <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />
    </Link>
  );
}

export function FichaAtlas({
  ficha,
  filtrosVuelta,
}: {
  ficha: FichaPublica;
  filtrosVuelta: FiltrosRegulacion;
}) {
  const materiales = ficha.regulaciones_sustratos;
  const productos = ficha.regulaciones_productos;
  const intro = ficha.intro.trim();
  const resumen = ficha.resumen_regulatorio.trim();
  const fecha = ficha.fecha_actualizacion_fuente?.trim();
  const relacionados = ficha.paises_relacionados.filter(
    ({ pais_destino }) => pais_destino.slug !== ficha.slug,
  );

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
      <header className="rounded-2xl border border-outline-variant bg-surface px-5 py-7 sm:px-9 sm:py-10">
        <nav aria-label="Volver al explorador">
          <Link
            href={`${enlaceAtlas(filtrosVuelta)}#resultados`}
            className={`inline-flex min-h-11 items-center gap-2 ${enlace}`}
          >
            <ArrowLeft aria-hidden="true" className="size-4" /> Volver a
            explorar países
          </Link>
        </nav>
        <p className="mt-4 text-xs font-bold uppercase tracking-widest text-primary">
          Ficha del atlas · Mosca soldado negra
        </p>
        <h1 className="mt-2 wrap-break-word text-4xl font-black tracking-tight sm:text-6xl">
          <Bandera bandera={ficha.bandera} /> {ficha.nombre}
        </h1>
        <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3 border-t border-outline-variant pt-4 text-sm">
          <div>
            <dt className="text-muted-foreground">Región</dt>
            <dd className="font-semibold">
              {ficha.region.trim() || "No registrada"}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Marco regulatorio</dt>
            <dd className="font-semibold">
              {estadosTerritoriales[ficha.estado]}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Fecha de la información</dt>
            <dd className="font-semibold">{fecha || "No registrada"}</dd>
          </div>
        </dl>
      </header>

      <div className="mt-8 grid items-start gap-7 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-10">
        <nav
          aria-label="En esta ficha"
          className="rounded-xl border border-outline-variant bg-surface p-4 lg:sticky lg:top-28"
        >
          <p className="font-bold">En esta ficha</p>
          <ul className="mt-2 flex flex-wrap gap-x-4 lg:block">
            {secciones.map(([id, titulo]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`inline-flex min-h-11 items-center text-sm ${enlace}`}
                >
                  {titulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <article
          aria-label={`Regulaciones de ${ficha.nombre}`}
          className="min-w-0 space-y-9 rounded-xl bg-surface px-4 py-5 sm:px-7 sm:py-7"
        >
          <Seccion posicion={0}>
            <div className="max-w-[70ch] space-y-3">
              <Texto>
                {intro ||
                  resumen ||
                  "No hay un resumen registrado para este país."}
              </Texto>
              {intro && resumen && intro !== resumen && (
                <Texto>{resumen}</Texto>
              )}
              <p className="text-sm text-muted-foreground">
                Esta ficha resume la información disponible. Consulta las
                fuentes y autoridades para confirmar su vigencia y alcance.
              </p>
            </div>
          </Seccion>

          <Seccion posicion={1}>
            <p className="max-w-[70ch] text-muted-foreground">
              Los sustratos son los materiales con los que se alimentan las
              larvas. Selecciona una categoría para ver qué países tienen
              registros sobre ella.
            </p>
            {materiales.length === 0 ? (
              <p className="mt-4 font-semibold">
                No hay información registrada sobre materiales.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-outline-variant">
                {materiales.map((regla) => (
                  <li key={regla.id} className="space-y-2 py-4 first:pt-0">
                    <h3 className="wrap-break-word text-lg font-bold">
                      {regla.descripcion_original?.trim() ||
                        regla.categorias_sustrato
                          .map(({ tipo_sustrato }) => tipo_sustrato.nombre)
                          .join(", ") ||
                        "Material sin categoría"}
                    </h3>
                    <p className="text-sm font-semibold">
                      {permisosMaterial[regla.permiso]}
                    </p>
                    {regla.notas?.trim() && <Texto>{regla.notas}</Texto>}
                    <div className="flex flex-wrap gap-2">
                      {regla.categorias_sustrato.map(({ tipo_sustrato }) => (
                        <Tema
                          key={tipo_sustrato.slug}
                          filtros={{ sustratoSlug: tipo_sustrato.slug }}
                        >
                          {tipo_sustrato.nombre}
                        </Tema>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Seccion>

          <Seccion posicion={2}>
            <p className="max-w-[70ch] text-muted-foreground">
              Revisa cada producto por separado: su estado puede depender de las
              condiciones y de las especies de destino registradas.
            </p>
            {productos.length === 0 ? (
              <p className="mt-4 font-semibold">
                No hay información registrada sobre productos.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-outline-variant">
                {productos.map((regla) => (
                  <li key={regla.id} className="space-y-2 py-4 first:pt-0">
                    <h3 className="wrap-break-word text-lg font-bold">
                      {regla.tipo_producto.nombre}
                    </h3>
                    <p className="text-sm font-semibold">
                      {estadosProducto[regla.estado]}
                    </p>
                    {regla.notas?.trim() && <Texto>{regla.notas}</Texto>}
                    <p className="text-sm text-muted-foreground">
                      {regla.especies_destino.length
                        ? "Especies de destino registradas:"
                        : "No se registran especies de destino; esto no implica autorización general."}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {regla.especies_destino.map(({ especie_destino }) => (
                        <Tema
                          key={especie_destino.slug}
                          filtros={{ especieSlug: especie_destino.slug }}
                        >
                          {especie_destino.nombre}
                        </Tema>
                      ))}
                    </div>
                    <Link
                      href={`${enlaceAtlas({ productoSlug: regla.tipo_producto.slug })}#resultados`}
                      className={`inline-flex min-h-11 items-center text-sm ${enlace}`}
                    >
                      Explorar este producto en otros países
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Seccion>

          <Seccion posicion={3}>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="min-w-0 wrap-break-word">
                <h3 className="font-bold">Autoridades</h3>
                {ficha.autoridades.length ? (
                  <ul className="mt-2 space-y-3">
                    {ficha.autoridades.map((autoridad) => (
                      <li key={autoridad.id}>
                        <Fuente titulo={autoridad.nombre} url={autoridad.url} />
                        <p className="text-sm text-muted-foreground">
                          {autoridad.rol}
                        </p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm text-muted-foreground">
                    No hay autoridades registradas.
                  </p>
                )}
              </div>
              <div className="min-w-0 wrap-break-word">
                <h3 className="font-bold">Fuentes de la ficha</h3>
                {ficha.recursos.length ? (
                  <ul className="mt-2 space-y-3">
                    {ficha.recursos.map((fuente) => (
                      <li key={fuente.id}>
                        <Fuente titulo={fuente.titulo} url={fuente.url} />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm text-muted-foreground">
                    No hay fuentes enlazadas para esta ficha.
                  </p>
                )}
              </div>
            </div>
          </Seccion>

          <Seccion posicion={4}>
            {relacionados.length ? (
              <>
                <p className="text-muted-foreground">
                  Estas fichas están enlazadas en el atlas. El enlace no implica
                  que sus normas sean equivalentes.
                </p>
                <ul className="mt-2 flex flex-wrap gap-x-5">
                  {relacionados.map(({ pais_destino }) => (
                    <li key={pais_destino.slug}>
                      <Link
                        href={enlaceFichaAtlas(
                          pais_destino.slug,
                          filtrosVuelta,
                        )}
                        className={`inline-flex min-h-11 items-center gap-2 ${enlace}`}
                      >
                        <Bandera bandera={pais_destino.bandera} />{" "}
                        {pais_destino.nombre}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="text-muted-foreground">
                No hay fichas relacionadas. Explora por material, producto o
                especie para encontrar otros países con registros sobre el mismo
                tema.
              </p>
            )}
          </Seccion>
        </article>
      </div>
    </div>
  );
}
