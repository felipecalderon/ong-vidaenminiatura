"use client";

import { Lock, ShieldCheck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import type { DenunciaFormState } from "../hooks/use-denuncia-form";

interface PasoContactoPrivacidadProps {
  form: DenunciaFormState;
  cantidadEvidenciasListas: number;
  errores: Record<string, string>;
  onToggleAnonima: (esAnonima: boolean) => void;
  onChangeCampo: <K extends keyof DenunciaFormState>(
    campo: K,
    valor: DenunciaFormState[K],
  ) => void;
}

export function PasoContactoPrivacidad({
  form,
  cantidadEvidenciasListas,
  errores,
  onToggleAnonima,
  onChangeCampo,
}: PasoContactoPrivacidadProps) {
  return (
    <div className="space-y-8">
      {/* Interruptor de anonimato */}
      <div className="flex items-start justify-between gap-4 rounded-xl border border-outline-variant/80 bg-surface-container-low p-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Lock className="h-4 w-4 text-tertiary-ink" aria-hidden="true" />
            <Label
              htmlFor="denuncia-anonima"
              className="cursor-pointer text-base font-headline font-bold text-on-surface"
            >
              ¿Deseas hacer una denuncia anónima?
            </Label>
          </div>
          <p className="text-xs leading-relaxed text-on-surface-variant">
            {form.es_anonima
              ? "Tu identidad permanecerá completamente oculta. Solo si quieres, deja un correo para pedirte más antecedentes."
              : "Tus datos se resguardan bajo confidencialidad y solo se usan para dar seguimiento al caso."}
          </p>
        </div>

        <Switch
          id="denuncia-anonima"
          checked={form.es_anonima}
          onCheckedChange={onToggleAnonima}
          aria-label="Hacer denuncia anónima"
        />
      </div>

      {/* Campos condicionales según anonimato */}
      {form.es_anonima ? (
        <div className="space-y-2 animate-in fade-in-0 duration-200">
          <Label
            htmlFor="correo-opcional"
            className="text-sm font-semibold text-on-surface"
          >
            Correo electrónico{" "}
            <span className="font-normal text-on-surface-variant">
              (opcional)
            </span>
          </Label>
          <Input
            id="correo-opcional"
            type="email"
            value={form.denunciante_correo}
            onChange={(e) =>
              onChangeCampo("denunciante_correo", e.target.value)
            }
            placeholder="Ej: contacto.reservado@correo.com (solo si deseas recibir consultas del caso)"
            aria-invalid={Boolean(errores.denunciante_correo)}
            className="bg-surface"
          />
          {errores.denunciante_correo && (
            <p className="text-xs font-medium text-error" role="alert">
              {errores.denunciante_correo}
            </p>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 animate-in fade-in-0 duration-200">
          <div className="space-y-2 sm:col-span-2">
            <Label
              htmlFor="denunciante-nombre"
              className="text-sm font-semibold text-on-surface"
            >
              Nombre completo
            </Label>
            <Input
              id="denunciante-nombre"
              type="text"
              value={form.denunciante_nombre}
              onChange={(e) =>
                onChangeCampo("denunciante_nombre", e.target.value)
              }
              placeholder="Ej: Camila Rojas"
              aria-invalid={Boolean(errores.denunciante_nombre)}
              className="bg-surface"
            />
            {errores.denunciante_nombre && (
              <p className="text-xs font-medium text-error" role="alert">
                {errores.denunciante_nombre}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="denunciante-correo"
              className="text-sm font-semibold text-on-surface"
            >
              Correo electrónico
            </Label>
            <Input
              id="denunciante-correo"
              type="email"
              value={form.denunciante_correo}
              onChange={(e) =>
                onChangeCampo("denunciante_correo", e.target.value)
              }
              placeholder="Ej: camila@ejemplo.cl"
              aria-invalid={Boolean(errores.denunciante_correo)}
              className="bg-surface"
            />
            {errores.denunciante_correo && (
              <p className="text-xs font-medium text-error" role="alert">
                {errores.denunciante_correo}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="denunciante-telefono"
              className="text-sm font-semibold text-on-surface"
            >
              Teléfono / WhatsApp
            </Label>
            <Input
              id="denunciante-telefono"
              type="tel"
              value={form.denunciante_telefono}
              onChange={(e) =>
                onChangeCampo("denunciante_telefono", e.target.value)
              }
              placeholder="Ej: +56 9 1234 5678"
              aria-invalid={Boolean(errores.denunciante_telefono)}
              className="bg-surface"
            />
            {errores.denunciante_telefono && (
              <p className="text-xs font-medium text-error" role="alert">
                {errores.denunciante_telefono}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Resumen compacto antes de enviar */}
      <div className="flex items-start gap-3 rounded-xl border border-tertiary/25 bg-tertiary/8 p-4 text-xs text-on-surface-variant">
        <ShieldCheck
          className="mt-0.5 h-4 w-4 shrink-0 text-tertiary-ink"
          aria-hidden="true"
        />
        <div className="space-y-1">
          <p className="font-semibold text-on-surface">
            Resumen listo para enviar
          </p>
          <p>
            {form.tipos_invertebrado.length} grupo(s) afectado(s) ·{" "}
            {form.motivos.length} motivo(s) · {cantidadEvidenciasListas}{" "}
            archivo(s) de prueba adjunto(s) · Modalidad{" "}
            {form.es_anonima ? "anónima" : "con datos de contacto"}.
          </p>
        </div>
      </div>
    </div>
  );
}
