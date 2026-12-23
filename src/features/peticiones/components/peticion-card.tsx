import Image from "next/image";
import {
  FichaAccion,
  FichaMedia,
  FichaObservacion,
} from "@/components/compartido/ficha-observacion";
import { MedidorFirmas } from "@/components/compartido/medidor-firmas";
import { Badge } from "@/components/ui/badge";

interface PeticionCardPeticion {
  id: string;
  slug: string;
  titulo: string;
  resumen: string;
  imagen: string | null;
  cantidad_firmas: number;
  meta_firmas: number;
  categoria?: {
    nombre: string;
    color: string | null;
  } | null;
}

interface PeticionCardProps {
  peticion: PeticionCardPeticion;
}

export function PeticionCard({ peticion }: PeticionCardProps) {
  return (
    <FichaObservacion href={`/peticiones/${peticion.slug}`}>
      <FichaMedia>
        <Image
          src={
            peticion.imagen ??
            "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=800&h=400&fit=crop"
          }
          alt={peticion.titulo}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="ultraviolet-image object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] motion-reduce:transform-none"
        />
        {peticion.categoria && (
          <Badge
            className="absolute left-3 top-3 border-primary/30 bg-background/85 font-label text-on-surface backdrop-blur-md"
            style={{
              borderColor: peticion.categoria.color ?? undefined,
              borderWidth: "1.5px",
              borderStyle: "solid",
            }}
          >
            {peticion.categoria.nombre}
          </Badge>
        )}
      </FichaMedia>

      <div className="flex flex-1 flex-col p-5 pt-4 sm:p-6 sm:pt-5">
        <h3 className="mb-3 line-clamp-2 font-headline text-xl font-black leading-tight tracking-[-0.03em] text-on-background transition-colors group-hover:text-primary lg:text-2xl">
          {peticion.titulo}
        </h3>

        <p className="mb-6 line-clamp-2 text-sm leading-relaxed text-on-surface-variant">
          {peticion.resumen}
        </p>

        <div className="mt-auto space-y-3">
          <MedidorFirmas
            cantidad={peticion.cantidad_firmas}
            meta={peticion.meta_firmas}
          />
          <FichaAccion>Firmar ahora</FichaAccion>
        </div>
      </div>
    </FichaObservacion>
  );
}
