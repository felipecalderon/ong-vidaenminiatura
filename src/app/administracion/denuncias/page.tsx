import { redirect } from "next/navigation";
import { GestionDenuncias } from "@/features/denuncias/components/gestion-denuncias";
import { obtenerDenunciasParaGestion } from "@/features/denuncias/queries/obtener-denuncias-para-gestion";
import { obtenerUsuarioAutenticado } from "@/features/usuarios/queries/obtener-usuario-autenticado";

export default async function AdministracionDenunciasPage() {
  const usuarioAutenticado = await obtenerUsuarioAutenticado();

  if (!usuarioAutenticado || !usuarioAutenticado.acceso.esAdministrador) {
    redirect("/");
  }

  const denuncias = await obtenerDenunciasParaGestion();

  return <GestionDenuncias initialDenuncias={denuncias} />;
}
