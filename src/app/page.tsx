import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { MedidorFirmas } from "@/components/compartido/medidor-firmas";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { obtenerListaPeticionesActivas } from "@/features/peticiones/queries/obtener-lista-peticiones-activas";
import { EjesAccionSection } from "./nosotros/components/ejes-accion";
import { HeroSection } from "./nosotros/components/hero";
import { VoluntariadoSection } from "./nosotros/components/voluntariado-section";

export default async function HomePage() {
  const { data: peticionesDestacadas } = await obtenerListaPeticionesActivas({
    limit: "1",
    destacado: true,
  });

  let featuredPeticion = peticionesDestacadas[0];
  if (!featuredPeticion) {
    const { data: peticionesRecientes } = await obtenerListaPeticionesActivas({
      limit: "1",
    });
    featuredPeticion = peticionesRecientes[0];
  }

  return (
    <main className="min-h-screen text-on-background">
      {/* Hero Section */}
      <HeroSection />

      {/* Ejes de acción */}
      <section className="mx-auto max-w-5xl px-6 pb-20 space-y-24 md:space-y-36">
        <EjesAccionSection />
      </section>

      {featuredPeticion && (
        <section className="group relative overflow-hidden border-y border-ui-card-edge/70 bg-surface-container-low">
          <div className="absolute inset-0 z-0 opacity-70">
            <Image
              src={featuredPeticion.imagen || "none.jpg"}
              alt={featuredPeticion.titulo}
              fill
              sizes="100vw"
              className="object-cover ultraviolet-image"
              priority
            />
            <div className="absolute inset-0 bg-linear-to-r from-background via-background/70 to-transparent" />
            <div className="absolute inset-0 bg-linear-to-t from-background/90 via-transparent to-background/20" />
          </div>
          <div className="relative z-10 mx-auto flex min-h-136 max-w-7xl flex-col items-start justify-end gap-10 px-4 py-12 sm:px-6 md:flex-row md:items-end md:justify-between md:py-16 lg:min-h-156">
            <div className="max-w-3xl">
              <Badge
                className="mb-6 bg-background/85 text-primary backdrop-blur-md"
                style={{
                  borderColor: featuredPeticion.categoria.color ?? undefined,
                }}
              >
                {featuredPeticion.categoria.nombre}
              </Badge>
              <h2 className="mb-5 text-4xl font-black leading-[0.95] tracking-[-0.045em] text-on-background md:text-6xl lg:text-7xl">
                {featuredPeticion.titulo}
              </h2>
              <p className="mb-8 max-w-2xl text-base leading-relaxed text-on-surface-variant md:text-lg text-balance">
                {featuredPeticion.resumen}
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="font-label text-xs uppercase tracking-[0.18em]"
                >
                  <Link href={`/peticiones/${featuredPeticion.slug}`}>
                    Ver petición
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="font-label text-xs uppercase tracking-[0.18em]"
                >
                  <Link href="/peticiones">Todas las peticiones</Link>
                </Button>
              </div>
            </div>

            <div className="relative w-full overflow-hidden rounded-[1.65rem_1.65rem_0.75rem_1.65rem] border border-ui-card-edge bg-background/85 p-5 shadow-[var(--ui-card-shadow)] backdrop-blur-md md:w-84">
              <span
                aria-hidden="true"
                className="ommatidia-field pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_65%)]"
              />
              <div className="relative">
                <span className="mb-4 block font-label text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-on-surface-variant">
                  Petición destacada
                </span>
                <p className="mb-5 line-clamp-2 font-headline text-lg font-black leading-tight tracking-[-0.02em] text-on-background">
                  {featuredPeticion.titulo}
                </p>
                <MedidorFirmas
                  cantidad={featuredPeticion.cantidad_firmas}
                  meta={featuredPeticion.meta_firmas}
                />
                <Button
                  asChild
                  className="mt-5 w-full font-label text-xs uppercase tracking-[0.18em]"
                >
                  <Link href={`/peticiones/${featuredPeticion.slug}`}>
                    Firmar petición
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Formulario de voluntariado */}
      <section className="mx-auto max-w-5xl px-6 py-16 md:py-24 space-y-24 md:space-y-36">
        <VoluntariadoSection />
      </section>
    </main>
  );
}
