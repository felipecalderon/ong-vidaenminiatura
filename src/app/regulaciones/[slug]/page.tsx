import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FichaAtlas } from "@/features/regulaciones/components/ficha-atlas";
import {
  leerFiltrosAtlas,
  type ParametrosAtlas,
} from "@/features/regulaciones/lib/filtros-atlas";
import { consultarFichaPublica } from "@/features/regulaciones/queries/consultar-atlas";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<ParametrosAtlas>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const ficha = await consultarFichaPublica(slug);
  if (!ficha) return { title: "Ficha no disponible | Más Insectos" };
  return {
    title: ficha.meta_titulo.trim() || `Regulaciones BSF en ${ficha.nombre}`,
    description: ficha.meta_descripcion,
  };
}

export default async function FichaRegulacionesPage({
  params,
  searchParams,
}: Props) {
  const [{ slug }, { volver }] = await Promise.all([params, searchParams]);
  const ficha = await consultarFichaPublica(slug);
  if (!ficha) notFound();

  const parametrosVuelta =
    typeof volver === "string"
      ? Object.fromEntries(new URLSearchParams(volver.slice(0, 16_384)))
      : {};
  return (
    <FichaAtlas
      ficha={ficha}
      filtrosVuelta={leerFiltrosAtlas(parametrosVuelta)}
    />
  );
}
