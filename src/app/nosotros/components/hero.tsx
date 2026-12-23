import { MapPin } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";

export const HeroSection = () => {
  return (
    <section className="relative overflow-hidden">
      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 md:pb-28 md:pt-24">
        {/* Eyebrow */}
        <Badge
          variant="outline"
          className="mb-8 animate-[fadeIn_0.6s_ease-out] bg-background/70 text-primary backdrop-blur-sm"
        >
          <MapPin className="h-3 w-3" />
          Temuco, Chile · Fundada en septiembre, 2026
        </Badge>

        <div className="grid items-end gap-12 md:grid-cols-[1.3fr_0.7fr] md:gap-20">
          <div className="animate-[fadeIn_0.8s_ease-out]">
            <h1 className="mb-7 text-[clamp(3rem,8vw,6.5rem)] font-black leading-[0.8] tracking-tight text-on-background">
              Cada insecto <span className="text-primary">importa.</span>
              <br />
              <span className="mt-5 block max-w-md text-[0.27em] font-semibold leading-[1.2] tracking-[-0.02em] text-on-surface-variant">
                Esos pequeños seres te necesitan
              </span>
            </h1>

            <p className="max-w-2xl leading-relaxed text-on-surface-variant md:text-lg text-balance">
              Somos una organización de derecho animal nacida en el corazón de
              La Araucanía. Bajo la firme convicción de que los insectos,
              arácnidos y todos los animales no humanos son seres sintientes,
              trabajamos para garantizar su protección.
            </p>
          </div>

          {/* Stats as floating badges */}
          <div className="relative animate-[fadeIn_ease-out] md:justify-self-end">
            <Image
              width={500}
              height={600}
              loading="eager"
              alt="Vista ultravioleta del ojo de una abeja"
              src={"/assets/bee-eye.jpg"}
              className="relative aspect-square w-full max-w-md rounded-4xl border border-primary/30 object-cover p-2 ultraviolet-image shadow-[0_30px_90px_-30px_var(--primary)] md:rounded-[2.5rem]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
