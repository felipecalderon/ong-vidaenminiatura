import { ShieldAlert } from "lucide-react";
import type { Metadata } from "next";
import { FormularioDenuncia } from "@/features/denuncias/components/formulario-denuncia";

export const metadata: Metadata = {
  title: "Canal de Denuncias | Fundación Más Insectos",
  description:
    "Reporta casos de maltrato, tráfico ilegal, destrucción de hábitat o uso indebido de pesticidas que afecten a insectos y otros invertebrados. Puedes denunciar de forma anónima.",
};

export default function DenunciasPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 md:py-16 space-y-10">
      <header className="space-y-4 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/8 px-3 py-1 text-xs font-label uppercase tracking-widest text-primary">
          <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Canal de Denuncias</span>
        </div>

        <p className="mx-auto max-w-2xl text-sm leading-relaxed text-on-surface-variant sm:text-base">
          Si presenciaste maltrato, tráfico ilegal, destrucción de nidos o
          envenenamiento masivo, cuéntanos en tres pasos breves. Puedes enviar
          tu reporte de forma{" "}
          <strong className="text-on-background">completamente anónima</strong>.
        </p>
      </header>

      <FormularioDenuncia />
    </main>
  );
}
