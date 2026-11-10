import { notFound } from "next/navigation";
import { EditarPerfilTabs } from "@/features/regulaciones/components/editar-perfil-tabs";
import { obtenerPerfilParaEdicion } from "@/features/regulaciones/queries/obtener-perfil-para-edicion";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const perfil = await obtenerPerfilParaEdicion(slug);

  if (!perfil) {
    return {
      title: "Perfil no encontrado",
    };
  }

  return {
    title: `Editar ${perfil.nombre} | Administración de Regulaciones`,
    description: `Gestión y edición del perfil regulatorio de ${perfil.nombre}.`,
  };
}

export default async function EditarRegulacionPage({ params }: Props) {
  const { slug } = await params;
  const perfil = await obtenerPerfilParaEdicion(slug);

  if (!perfil) {
    notFound();
  }

  return <EditarPerfilTabs perfil={perfil} />;
}
