import { ExploradorAtlas } from "@/features/regulaciones/components/explorador-atlas";
import {
  leerFiltrosAtlas,
  type ParametrosAtlas,
} from "@/features/regulaciones/lib/filtros-atlas";
import { consultarAtlas } from "@/features/regulaciones/queries/consultar-atlas";

export const metadata = {
  title: "Atlas de regulaciones de la mosca soldado negra | Más Insectos",
  description:
    "Explora el marco regulatorio de la mosca soldado negra por país, material de alimentación, producto y especie de destino.",
};

export default async function RegulacionesPage({
  searchParams,
}: {
  searchParams: Promise<ParametrosAtlas>;
}) {
  const filtros = leerFiltrosAtlas(await searchParams);
  const datos = await consultarAtlas(filtros);
  return <ExploradorAtlas filtros={filtros} datos={datos} />;
}
