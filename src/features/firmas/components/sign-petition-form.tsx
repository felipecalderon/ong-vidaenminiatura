"use client";

import { ArrowRight, Check, Loader2 } from "lucide-react";
import { type FormEvent, useState, useTransition } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { fieldLabelClassName } from "@/components/ui/field-styles";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { firmarPeticionAction } from "@/features/firmas/actions/firmar-peticion";

interface UsuarioSesion {
  nombre: string;
  correo: string;
}

interface SignPetitionFormProps {
  peticionId: string;
  yaFirmoOriginal: boolean;
  usuarioSesion?: UsuarioSesion | null;
}

export function SignPetitionForm({
  peticionId,
  yaFirmoOriginal,
  usuarioSesion,
}: SignPetitionFormProps) {
  const [isPending, startTransition] = useTransition();
  const [signed, setSigned] = useState(yaFirmoOriginal);
  const [error, setError] = useState<string | null>(null);

  const [nombre, setNombre] = useState(usuarioSesion?.nombre ?? "");
  const [correo, setCorreo] = useState(usuarioSesion?.correo ?? "");

  const estaLogueado = Boolean(usuarioSesion);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const correoFinal = estaLogueado ? usuarioSesion?.correo : correo;

    if (!nombre.trim()) {
      setError("Por favor, ingresa tu nombre completo.");
      return;
    }

    if (!correoFinal && !correoFinal?.trim()) {
      setError("Por favor, ingresa tu correo electrónico.");
      return;
    }

    startTransition(async () => {
      const result = await firmarPeticionAction({
        peticionId,
        nombre: nombre.trim(),
        correo: correoFinal?.trim().toLowerCase(),
      });

      if (result.success) {
        setSigned(true);
      } else {
        setError(result.error || "Ocurrió un error al firmar la petición.");
      }
    });
  };

  if (signed) {
    return (
      <div className="relative isolate overflow-hidden rounded-[1.65rem_1.65rem_0.75rem_1.65rem] border border-ui-card-edge bg-ui-card p-6 text-center shadow-[var(--ui-inset-shadow)]">
        <div className="mx-auto mb-4 grid size-16 place-items-center rounded-[1.4rem_1.4rem_0.45rem_1.4rem] border border-primary/30 bg-primary/10 text-primary shadow-[var(--ui-inset-shadow)]">
          <Check className="h-8 w-8" />
        </div>
        <h3 className="font-headline text-2xl font-black tracking-[-0.03em]">
          ¡Gracias por firmar!
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
          Tu firma ha sido registrada de forma segura. Comparte esta petición
          para aumentar su impacto.
        </p>
      </div>
    );
  }

  return (
    <div className="relative isolate space-y-5 overflow-hidden rounded-[1.65rem_1.65rem_0.75rem_1.65rem] border border-ui-card-edge bg-ui-card p-6 shadow-[var(--ui-card-shadow)]">
      <span
        aria-hidden="true"
        className="ommatidia-field pointer-events-none absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_62%)]"
      />

      <div className="relative border-b border-ui-card-edge/80 pb-4">
        <span className="block font-label text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-primary">
          Registro de apoyo
        </span>
        <h3 className="mt-1.5 font-headline text-2xl font-black tracking-[-0.03em]">
          Firmar petición
        </h3>
        <p className="mt-1 text-sm text-on-surface-variant">
          Súmate con tu apoyo para hacer visible esta causa ante las
          autoridades.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-[1.1rem_1.1rem_0.45rem_1.1rem] border border-destructive/35 bg-destructive/10 p-3 text-sm font-semibold text-destructive"
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="relative space-y-4">
        <div className="space-y-2">
          <Label htmlFor="nombre" className={fieldLabelClassName}>
            Nombre completo
          </Label>
          <Input
            id="nombre"
            name="nombre"
            type="text"
            placeholder="Ej. Francisca Pérez"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            disabled={isPending}
            required
            minLength={2}
            maxLength={100}
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-3">
            <Label htmlFor="correo" className={fieldLabelClassName}>
              Correo electrónico
            </Label>
            {estaLogueado && <Badge variant="secondary">Cuenta activa</Badge>}
          </div>
          <Input
            id="correo"
            name="correo"
            type="email"
            placeholder="tu@correo.com"
            value={estaLogueado ? usuarioSesion?.correo : correo}
            onChange={(e) => setCorreo(e.target.value)}
            readOnly={estaLogueado}
            disabled={isPending}
            required
            className={
              estaLogueado ? "cursor-not-allowed opacity-80" : undefined
            }
          />
          {estaLogueado ? (
            <p className="text-xs text-on-surface-variant">
              Tu firma se vinculará al correo de tu cuenta iniciada.
            </p>
          ) : (
            <p className="text-xs text-on-surface-variant">
              Solo se permite una firma por correo electrónico.
            </p>
          )}
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={isPending}
          className="w-full font-label text-xs uppercase tracking-[0.18em]"
        >
          {isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Registrando firma...
            </>
          ) : (
            <>
              Firmar esta petición
              <ArrowRight aria-hidden="true" />
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
