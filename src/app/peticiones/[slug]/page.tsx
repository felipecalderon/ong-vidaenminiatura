import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { cache } from "react";
import { BotonCompartirFacebook } from "@/components/compartido/boton-compartir-facebook";
import { MedidorFirmas } from "@/components/compartido/medidor-firmas";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SignPetitionForm } from "@/features/firmas/components/sign-petition-form";
import { correoYaFirmoPeticion } from "@/features/firmas/repositories/usuario-ya-firmo-peticion";
import { BotonEnviarRevisionPeticion } from "@/features/peticiones/components/boton-enviar-revision-peticion";
import { BotonPublicarPeticion } from "@/features/peticiones/components/boton-publicar-peticion";
import { obtenerPeticionDetallePorSlug } from "@/features/peticiones/queries/obtener-peticion-detalle-por-slug";
import { obtenerUsuarioAutenticado } from "@/features/usuarios/queries/obtener-usuario-autenticado";
import { EstadoPeticion, Rol } from "@/generated/prisma/enums";

interface PeticionDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

const obtenerPeticionVisiblePorSlug = cache(async (slug: string) => {
  const peticion = await obtenerPeticionDetallePorSlug(slug);

  if (!peticion) {
    return null;
  }

  if (peticion.estado === EstadoPeticion.PUBLICADA) {
    return peticion;
  }

  const usuario = await obtenerUsuarioAutenticado();

  if (!usuario) {
    return null;
  }

  const esPropia = usuario.id === peticion.usuario.id;
  const esAdmin = usuario.rol === Rol.ADMINISTRADOR;

  // Una petición sin publicar solo es visible para su creador o un administrador
  if (!esPropia && !esAdmin) {
    return null;
  }

  return peticion;
});

export async function generateMetadata({
  params,
}: PeticionDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const peticion = await obtenerPeticionVisiblePorSlug(slug);

  if (!peticion) {
    return {
      title: "Petición no encontrada",
    };
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "https://masinsectos.org";

  return {
    title: peticion.titulo,
    description: peticion.resumen,
    openGraph: {
      title: peticion.titulo,
      description: peticion.resumen ?? undefined,
      url: `${appUrl}/peticiones/${slug}`,
      type: "website",
      ...(peticion.imagen && {
        images: [
          {
            url: peticion.imagen,
            alt: peticion.titulo,
          },
        ],
      }),
    },
  };
}

export default async function PeticionDetailPage({
  params,
}: PeticionDetailPageProps) {
  const { slug } = await params;
  const peticion = await obtenerPeticionVisiblePorSlug(slug);

  if (!peticion) {
    notFound();
  }

  const usuario = await obtenerUsuarioAutenticado();
  let yaFirmo = false;

  if (usuario && peticion.estado === EstadoPeticion.PUBLICADA) {
    yaFirmo = await correoYaFirmoPeticion(usuario.correo, peticion.id);
  }

  const esPropia = usuario?.id === peticion.usuario.id;
  const esAdmin = usuario?.rol === Rol.ADMINISTRADOR;

  // Publicar una petición es una acción exclusiva del administrador
  const puedePublicar =
    esAdmin &&
    usuario?.acceso.puedeAcceder === true &&
    (peticion.estado === EstadoPeticion.BORRADOR ||
      peticion.estado === EstadoPeticion.REVISION);

  // El creador solo puede enviar su propio borrador a moderación
  const puedeEnviarARevision =
    !esAdmin &&
    esPropia &&
    peticion.estado === EstadoPeticion.BORRADOR &&
    usuario?.acceso.puedeGestionarContenidoPropio === true;

  const metaFirmas = peticion.meta_firmas ?? 1000;

  return (
    <div className="container mx-auto max-w-6xl px-4 py-12">
      <div className="grid lg:grid-cols-3 gap-12 items-start">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <Badge
                className="bg-background/85 text-primary"
                style={{
                  borderColor: peticion.categoria.color ?? undefined,
                }}
              >
                {peticion.categoria.nombre}
              </Badge>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              {peticion.titulo}
            </h1>
            <p className="text-lg font-semibold text-muted-foreground text-pretty leading-relaxed">
              {peticion.resumen}
            </p>
          </div>

          {(puedePublicar || puedeEnviarARevision) && (
            <div className="flex flex-col gap-3 border border-amber-300 bg-amber-50 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-amber-900 dark:bg-amber-950/30">
              <p className="text-sm font-semibold text-amber-900 dark:text-amber-200">
                {peticion.estado === EstadoPeticion.BORRADOR
                  ? "Esta petición está en borrador y todavía no es visible para el público."
                  : "Esta petición está en revisión y todavía no es visible para el público."}
              </p>
              {puedePublicar ? (
                <BotonPublicarPeticion peticionId={peticion.id} />
              ) : (
                <BotonEnviarRevisionPeticion peticionId={peticion.id} />
              )}
            </div>
          )}

          {peticion.imagen && (
            <div className="relative aspect-video overflow-hidden rounded-[1.65rem_1.65rem_0.75rem_1.65rem] border border-ui-card-edge bg-ui-card p-2 shadow-[var(--ui-inset-shadow)]">
              <div className="relative h-full w-full overflow-hidden rounded-[1.15rem_1.15rem_0.45rem_1.15rem]">
                <Image
                  src={peticion.imagen}
                  alt={peticion.titulo}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                  className="ultraviolet-image object-cover"
                  priority
                />
              </div>
            </div>
          )}
          <BotonCompartirFacebook slug={slug} tipo="peticion" asChild>
            <Button className="w-full font-bold py-3 border border-outline-variant disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer bg-sky-800 hover:bg-sky-950">
              Compartir en Facebook <ArrowRight />
            </Button>
          </BotonCompartirFacebook>

          <article className="prose dark:prose-invert max-w-none text-balance border-t border-outline-variant pt-8 whitespace-pre-line">
            {peticion.contenido}
          </article>
        </div>

        {/* Sidebar Info & Signature Form */}
        <div className="space-y-6 lg:sticky lg:top-24">
          <div className="relative isolate overflow-hidden rounded-[1.65rem_1.65rem_0.75rem_1.65rem] border border-ui-card-edge bg-ui-card p-6 shadow-[var(--ui-inset-shadow)]">
            <span
              aria-hidden="true"
              className="ommatidia-field pointer-events-none absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_62%)]"
            />
            <h2 className="mb-5 font-headline text-2xl font-black tracking-[-0.03em]">
              Estado de firmas
            </h2>
            <MedidorFirmas
              cantidad={peticion.cantidad_firmas}
              meta={metaFirmas}
              mostrarFaltan
            />
          </div>

          {peticion.estado === EstadoPeticion.PUBLICADA && (
            <SignPetitionForm
              peticionId={peticion.id}
              yaFirmoOriginal={yaFirmo}
              usuarioSesion={
                usuario
                  ? {
                      nombre: usuario.nombre,
                      correo: usuario.correo,
                    }
                  : null
              }
            />
          )}
        </div>
      </div>
    </div>
  );
}
