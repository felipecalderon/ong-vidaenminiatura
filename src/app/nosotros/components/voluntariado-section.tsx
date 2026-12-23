import { Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { FormularioVoluntariado } from "@/features/voluntarios/components/formulario-voluntariado";

export const VoluntariadoSection = () => {
  return (
    <section id="voluntariado" className="relative space-y-10 scroll-mt-20">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <Badge variant="outline" className="text-tertiary-ink">
          <Sparkles className="h-3.5 w-3.5" />
          Participación Ciudadana
        </Badge>
        <h2 className="font-headline text-3xl font-black tracking-[-0.03em] text-on-background md:text-4xl lg:text-5xl">
          <span className="block">Red de Voluntariado</span>
          <span className="block text-primary">+ Insectos</span>
        </h2>
        <p className="text-sm md:text-base text-on-surface-variant font-body leading-relaxed">
          Buscamos personas apasionadas por la ciencia, el derecho, la educación
          y el territorio. No importa tu área de formación, cada disciplina
          aporta a la protección de los invertebrados.
        </p>
      </div>

      <div className="max-w-3xl mx-auto">
        <FormularioVoluntariado />
      </div>
    </section>
  );
};
