import { GestionRegulaciones } from "@/features/regulaciones/components/gestion-regulaciones";
import { obtenerPerfilesParaGestion } from "@/features/regulaciones/queries/obtener-perfiles-para-gestion";

export const metadata = {
  title: "Gestión de Regulaciones BSF | Panel de Administración",
  description: "Administración de perfiles territoriales y normativas de BSF.",
};

export default async function AdministracionRegulacionesPage() {
  const perfiles = await obtenerPerfilesParaGestion();

  return <GestionRegulaciones initialPerfiles={perfiles} />;
}
