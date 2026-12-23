"use client";

import {
  AlertCircle,
  CheckCircle2,
  Clock,
  HeartHandshake,
  Loader2,
  MailCheck,
  Send,
  Sparkles,
} from "lucide-react";
import { useRef, useState, useTransition } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { postularVoluntarioAction } from "../actions/postular-voluntario";
import {
  AREAS_VOLUNTARIADO,
  type CrearVoluntarioInput,
} from "../schemas/crear-voluntario.schema";

interface DatosConfirmados {
  nombre: string;
  correo: string;
  areas_interes: string[];
}

const formLabelClassName =
  "font-label text-[0.68rem] font-bold uppercase tracking-[0.16em] text-on-surface-variant";

function PasoFormulario({
  numero,
  titulo,
}: {
  numero: string;
  titulo: string;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="grid size-7 shrink-0 place-items-center rounded-full border border-primary/30 bg-primary/10 font-label text-[0.62rem] font-bold tracking-widest text-primary">
        {numero}
      </span>
      <h4 className="font-headline text-base font-bold tracking-[-0.01em] text-on-background">
        {titulo}
      </h4>
      <span aria-hidden="true" className="h-px flex-1 bg-ui-card-edge" />
    </div>
  );
}

export const FormularioVoluntariado = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPending, startTransition] = useTransition();
  const [errorEnvio, setErrorEnvio] = useState<string | null>(null);
  const [estadoEnvio, setEstadoEnvio] = useState<{
    tipo: "exito" | "duplicado" | null;
    mensaje: string;
    datos?: DatosConfirmados;
  }>({
    tipo: null,
    mensaje: "",
  });

  const [formData, setFormData] = useState<CrearVoluntarioInput>({
    nombre: "",
    correo: "",
    telefono: "",
    ciudad: "",
    profesion_ocupacion: "",
    areas_interes: [],
    disponibilidad: "",
    motivacion: "",
  });

  const handleToggleArea = (area: string) => {
    setFormData((prev) => {
      const exists = prev.areas_interes.includes(area);
      if (exists) {
        return {
          ...prev,
          areas_interes: prev.areas_interes.filter((a) => a !== area),
        };
      }
      return {
        ...prev,
        areas_interes: [...prev.areas_interes, area],
      };
    });
  };

  const handleReset = () => {
    setFormData({
      nombre: "",
      correo: "",
      telefono: "",
      ciudad: "",
      profesion_ocupacion: "",
      areas_interes: [],
      disponibilidad: "",
      motivacion: "",
    });
    setErrorEnvio(null);
    setEstadoEnvio({ tipo: null, mensaje: "" });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorEnvio(null);

    if (!formData.nombre.trim()) {
      const err = "Por favor ingresa tu nombre completo.";
      setErrorEnvio(err);
      toast.error(err);
      return;
    }
    if (!formData.correo.trim()) {
      const err = "Por favor ingresa un correo electrónico válido.";
      setErrorEnvio(err);
      toast.error(err);
      return;
    }
    if (formData.areas_interes.length === 0) {
      const err = "Selecciona al menos un área de interés para participar.";
      setErrorEnvio(err);
      toast.error(err);
      return;
    }
    if (!formData.motivacion.trim() || formData.motivacion.trim().length < 15) {
      const err = "Por favor describe tu motivación (mínimo 15 caracteres).";
      setErrorEnvio(err);
      toast.error(err);
      return;
    }

    startTransition(async () => {
      const res = await postularVoluntarioAction(formData);

      if (res.success) {
        if (res.isDuplicate) {
          setEstadoEnvio({
            tipo: "duplicado",
            mensaje:
              res.message ||
              "Ya has enviado una solicitud al voluntariado con este correo. Tu postulación está en revisión, te pedimos paciencia; pronto serás contactado.",
          });
          toast.info("Ya registramos una solicitud previa con este correo.");
        } else {
          setEstadoEnvio({
            tipo: "exito",
            mensaje:
              res.message ||
              "¡Gracias por tu postulación! Hemos recibido tus datos y te contactaremos a la brevedad.",
            datos: {
              nombre: res.voluntario?.nombre || formData.nombre,
              correo: res.voluntario?.correo || formData.correo,
              areas_interes:
                res.voluntario?.areas_interes || formData.areas_interes,
            },
          });
          toast.success("¡Postulación recibida con éxito!");
        }

        // Desplazamiento suave para enfocar el mensaje de respuesta
        setTimeout(() => {
          containerRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        }, 50);
      } else {
        const errorMsg =
          res.error ||
          "No se pudo procesar la postulación. Intenta nuevamente.";
        setErrorEnvio(errorMsg);
        toast.error(errorMsg);
      }
    });
  };

  // ── Pantalla de Duplicado (Ya envió solicitud) ──────────────────────────
  if (estadoEnvio.tipo === "duplicado") {
    return (
      <div
        ref={containerRef}
        className="relative isolate space-y-6 overflow-hidden rounded-[1.9rem_1.9rem_0.8rem_1.9rem] border border-ui-card-edge bg-ui-card p-8 text-center shadow-[var(--ui-card-shadow)] md:p-12"
      >
        <div className="mx-auto grid size-16 place-items-center rounded-[1.4rem_1.4rem_0.45rem_1.4rem] border border-tertiary-ink/30 bg-tertiary-ink/10 shadow-[var(--ui-inset-shadow)]">
          <Clock className="h-8 w-8 text-tertiary-ink animate-pulse" />
        </div>

        <div className="space-y-2">
          <Badge variant="outline" className="text-tertiary-ink">
            <Clock className="h-3 w-3" />
            Postulación previa en revisión
          </Badge>
          <h3 className="text-2xl md:text-3xl font-headline font-bold text-on-background">
            Ya recibimos tu postulación
          </h3>
          <p className="text-on-surface-variant font-body text-sm md:text-base max-w-lg mx-auto leading-relaxed">
            {estadoEnvio.mensaje}
          </p>
        </div>

        <div className="mx-auto max-w-md space-y-1.5 rounded-[1.1rem_1.1rem_0.45rem_1.1rem] border border-ui-field-edge/70 bg-ui-field p-4 text-left text-xs text-on-surface-variant shadow-[var(--ui-inset-shadow)]">
          <p className="font-semibold text-on-background">¿Qué puedes hacer?</p>
          <ul className="list-disc list-inside space-y-1">
            <li>
              Revisa tu bandeja de entrada o spam si no viste la confirmación.
            </li>
            <li>
              Si necesitas actualizar datos urgentes, escríbenos a{" "}
              <span className="text-tertiary-ink font-medium">
                hola@masinsectos.org
              </span>
              .
            </li>
          </ul>
        </div>

        <div className="pt-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleReset}
            className="text-tertiary-ink"
          >
            ← Volver al formulario
          </Button>
        </div>
      </div>
    );
  }

  // ── Pantalla de Éxito ───────────────────────────────────────────────────
  if (estadoEnvio.tipo === "exito") {
    const { nombre, correo, areas_interes } = estadoEnvio.datos || formData;

    return (
      <div
        ref={containerRef}
        className="relative isolate space-y-6 overflow-hidden rounded-[1.9rem_1.9rem_0.8rem_1.9rem] border border-ui-card-edge bg-ui-card p-8 text-center shadow-[var(--ui-card-shadow)] md:p-12"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-48 w-96 rounded-full bg-primary/10 blur-3xl"
        />

        <div className="mx-auto grid size-16 place-items-center rounded-[1.4rem_1.4rem_0.45rem_1.4rem] border border-primary/30 bg-primary/10 shadow-[var(--ui-inset-shadow)]">
          <CheckCircle2 className="h-9 w-9 text-primary" />
        </div>

        <div className="space-y-2">
          <Badge variant="outline" className="text-primary">
            <Sparkles className="h-3 w-3" />
            Postulación recibida con éxito
          </Badge>
          <h3 className="text-2xl md:text-3xl font-headline font-bold text-on-background">
            ¡Gracias por sumarte, {nombre.split(" ")[0]}!
          </h3>
          <p className="text-on-surface-variant font-body text-sm md:text-base max-w-lg mx-auto leading-relaxed">
            Hemos registrado tu postulación en la Red de Voluntariado de
            Fundación Más Insectos.
          </p>
        </div>

        {/* Resumen de la postulación */}
        <div className="mx-auto max-w-lg space-y-3 rounded-[1.1rem_1.1rem_0.45rem_1.1rem] border border-ui-field-edge/70 bg-ui-field p-5 text-left shadow-[var(--ui-inset-shadow)]">
          <div className="flex items-center gap-2 text-xs font-label uppercase tracking-wider text-primary font-bold">
            <MailCheck className="h-4 w-4" />
            <span>Detalles del Registro</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <span className="text-on-surface-variant block">Postulante:</span>
              <strong className="text-on-background font-medium">
                {nombre}
              </strong>
            </div>
            <div>
              <span className="text-on-surface-variant block">Correo:</span>
              <strong className="text-on-background font-medium break-all">
                {correo}
              </strong>
            </div>
          </div>

          {areas_interes.length > 0 && (
            <div className="pt-1 border-t border-outline-variant/30">
              <span className="text-on-surface-variant text-xs block mb-1.5">
                Áreas seleccionadas:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {areas_interes.map((area) => (
                  <span
                    key={area}
                    className="inline-block px-2.5 py-0.5 rounded-lg bg-primary/10 text-primary border border-primary/20 text-[11px] font-medium"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Próximos Pasos */}
        <div className="mx-auto max-w-lg space-y-2 rounded-[1.1rem_1.1rem_0.45rem_1.1rem] border border-ui-field-edge/70 bg-ui-field p-4 text-left shadow-[var(--ui-inset-shadow)]">
          <h4 className="text-xs font-label uppercase tracking-wider font-bold text-on-background">
            ¿Qué sucede ahora?
          </h4>
          <ol className="text-xs text-on-surface-variant space-y-1.5 list-decimal list-inside leading-relaxed">
            <li>
              <strong>Acuse de recibo:</strong> Enviamos una confirmación a tu
              correo (revisa también tu carpeta de spam).
            </li>
            <li>
              <strong>Revisión:</strong> El equipo coordina las brigadas según
              los proyectos e iniciativas activas.
            </li>
            <li>
              <strong>Contacto e inducción:</strong> Te escribiremos para
              coordinar tu bienvenida e integración.
            </li>
          </ol>
        </div>

        <div className="pt-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleReset}
          >
            Enviar otra postulación
          </Button>
        </div>
      </div>
    );
  }

  // ── Formulario Activo ───────────────────────────────────────────────────
  return (
    <div ref={containerRef} className="relative">
      <form
        onSubmit={handleSubmit}
        className="relative isolate space-y-7 overflow-hidden rounded-[1.9rem_1.9rem_0.8rem_1.9rem] border border-ui-card-edge bg-ui-card p-6 shadow-[var(--ui-card-shadow)] sm:p-8 md:p-10"
      >
        <span
          aria-hidden="true"
          className="ommatidia-field pointer-events-none absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_62%)]"
        />

        <div className="flex items-start gap-3 border-b border-ui-card-edge/80 pb-5">
          <div className="grid size-11 shrink-0 place-items-center rounded-[1rem_1rem_0.35rem_1rem] border border-primary/25 bg-primary/10 text-primary shadow-[var(--ui-inset-shadow)]">
            <HeartHandshake className="h-5 w-5" />
          </div>
          <div>
            <span className="block font-label text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-primary">
              Registro de voluntariado
            </span>
            <h3 className="mt-1.5 font-headline text-2xl font-black leading-tight tracking-[-0.025em] text-on-background">
              Formulario de Postulación a Voluntariado
            </h3>
            <p className="mt-1 text-sm text-on-surface-variant">
              Únete a nuestras brigadas de ciencia, el derecho, la educación y
              el territorio.
            </p>
          </div>
        </div>

        {errorEnvio && (
          <div
            role="alert"
            className="flex items-center gap-3 rounded-[1.1rem_1.1rem_0.45rem_1.1rem] border border-destructive/35 bg-destructive/10 p-4 text-sm text-destructive"
          >
            <AlertCircle className="h-5 w-5 shrink-0" />
            <p className="font-medium">{errorEnvio}</p>
          </div>
        )}

        <fieldset
          disabled={isPending}
          className="space-y-8 transition-opacity disabled:opacity-70"
        >
          <div className="space-y-4">
            <PasoFormulario numero="01" titulo="Datos de contacto" />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="nombre" className={formLabelClassName}>
                  Nombre completo <span className="text-primary">*</span>
                </label>
                <Input
                  id="nombre"
                  type="text"
                  required
                  value={formData.nombre}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, nombre: e.target.value }))
                  }
                  placeholder="Ej: Camila Soto Rivas"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="correo" className={formLabelClassName}>
                  Correo electrónico <span className="text-primary">*</span>
                </label>
                <Input
                  id="correo"
                  type="email"
                  required
                  value={formData.correo}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, correo: e.target.value }))
                  }
                  placeholder="ejemplo@correo.cl"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="telefono" className={formLabelClassName}>
                  Teléfono / WhatsApp (opcional)
                </label>
                <Input
                  id="telefono"
                  type="tel"
                  value={formData.telefono || ""}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      telefono: e.target.value,
                    }))
                  }
                  placeholder="+56 9 1234 5678"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="ciudad" className={formLabelClassName}>
                  Ciudad / región
                </label>
                <Input
                  id="ciudad"
                  type="text"
                  value={formData.ciudad || ""}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, ciudad: e.target.value }))
                  }
                  placeholder="Ej: Temuco, La Araucanía / Santiago / Valparaíso"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <PasoFormulario numero="02" titulo="Tu perfil y disponibilidad" />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="profesion" className={formLabelClassName}>
                  Ocupación / profesión / área de estudio
                </label>
                <Input
                  id="profesion"
                  type="text"
                  value={formData.profesion_ocupacion || ""}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      profesion_ocupacion: e.target.value,
                    }))
                  }
                  placeholder="Ej: Biología, Derecho, Estudiante, Diseño, etc."
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="disponibilidad" className={formLabelClassName}>
                  Disponibilidad estimada
                </label>
                <Input
                  id="disponibilidad"
                  type="text"
                  value={formData.disponibilidad || ""}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      disponibilidad: e.target.value,
                    }))
                  }
                  placeholder="Ej: 2-4 hrs semanales, fines de semana, remoto"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <PasoFormulario numero="03" titulo="Cómo te sumarías" />

            <div className="space-y-3">
              <label htmlFor="areas" className={`${formLabelClassName} block`}>
                Áreas en las que te gustaría participar{" "}
                <span className="text-primary">*</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {AREAS_VOLUNTARIADO.map((area) => {
                  const isSelected = formData.areas_interes.includes(area);
                  return (
                    <button
                      key={area}
                      type="button"
                      onClick={() => handleToggleArea(area)}
                      aria-pressed={isSelected}
                      className={cn(
                        "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 font-label text-[0.68rem] font-bold uppercase tracking-[0.14em] transition-[color,background-color,border-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none",
                        isSelected
                          ? "border-primary bg-primary text-on-primary shadow-[0_6px_16px_-10px_var(--primary)]"
                          : "border-ui-field-edge bg-ui-field text-on-surface-variant hover:border-ui-field-edge-hover hover:bg-ui-field-hover hover:text-foreground",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="font-headline text-base leading-none"
                      >
                        {isSelected ? "✓" : "+"}
                      </span>
                      {area}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="motivacion" className={formLabelClassName}>
                ¿Por qué te gustaría ser voluntario en Fundación + Insectos?{" "}
                <span className="text-primary">*</span>
              </label>
              <Textarea
                id="motivacion"
                required
                rows={3}
                value={formData.motivacion}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    motivacion: e.target.value,
                  }))
                }
                placeholder="Cuéntanos tus intereses, experiencias previas o cómo te gustaría aportar a la protección de los invertebrados..."
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <Button
              type="submit"
              size="lg"
              disabled={isPending}
              className="w-full font-label text-xs uppercase tracking-[0.18em] sm:w-auto"
            >
              {isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Enviando postulación...</span>
                </>
              ) : (
                <>
                  <span>Enviar postulación</span>
                  <Send className="h-3.5 w-3.5" />
                </>
              )}
            </Button>
          </div>
        </fieldset>
      </form>
    </div>
  );
};
