import { GestionCatalogos } from "@/features/regulaciones/components/gestion-catalogos";
import { obtenerCatalogosParaGestion } from "@/features/regulaciones/queries/obtener-catalogos-para-gestion";

export const metadata = {
  title: "Catálogos Maestros de Regulación | Panel de Administración",
  description:
    "Administración de catálogos de sustratos, productos y especies destino para BSF.",
};

export default async function AdministracionCatalogosRegulacionPage() {
  const catalogos = await obtenerCatalogosParaGestion();

  return <GestionCatalogos initialCatalogos={catalogos} />;
}
