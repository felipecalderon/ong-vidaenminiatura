"use client";

import { AlertTriangle, Check, Clock, ShieldAlert } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import {
  MOTIVOS_DENUNCIA,
  NIVELES_URGENCIA,
  TIPOS_INVERTEBRADO,
} from "../constants/denuncias.constants";
import type {
  MotivoDenunciaValue,
  TipoInvertebradoValue,
  UrgenciaDenunciaValue,
} from "../types";

interface PasoClasificacionProps {
  tiposSeleccionados: TipoInvertebradoValue[];
  motivosSeleccionados: MotivoDenunciaValue[];
  urgencia: UrgenciaDenunciaValue | "";
  errores: Record<string, string>;
  onToggleTipo: (valor: TipoInvertebradoValue) => void;
  onToggleMotivo: (valor: MotivoDenunciaValue) => void;
  onSelectUrgencia: (valor: UrgenciaDenunciaValue) => void;
}

export function PasoClasificacion({
  tiposSeleccionados,
  motivosSeleccionados,
  urgencia,
  errores,
  onToggleTipo,
  onToggleMotivo,
  onSelectUrgencia,
}: PasoClasificacionProps) {
  return (
    <div className="space-y-8">
      {/* 1. Tipo de invertebrado afectado */}
      <fieldset className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <legend className="text-base font-headline font-bold text-on-surface">
            ¿Qué tipo de ser vivo está vulnerado?
          </legend>
          <span className="text-xs text-on-surface-variant">
            Puedes marcar más de uno
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {TIPOS_INVERTEBRADO.map((item) => {
            const activo = tiposSeleccionados.includes(item.value);
            return (
              <button
                key={item.value}
                type="button"
                aria-pressed={activo}
                onClick={() => onToggleTipo(item.value)}
                className={cn(
                  "flex items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  activo
                    ? "border-primary bg-primary-container/50 text-on-surface"
                    : "border-outline-variant/80 bg-surface hover:border-primary/40 hover:bg-surface-container-low",
                )}
              >
                <div className="space-y-0.5">
                  <span className="block text-sm font-semibold text-on-surface">
                    {item.label}
                  </span>
                  <span className="block text-xs text-on-surface-variant">
                    {item.examples}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors",
                    activo
                      ? "border-primary bg-primary text-on-primary"
                      : "border-outline bg-surface",
                  )}
                >
                  {activo && <Check className="h-3.5 w-3.5" />}
                </span>
              </button>
            );
          })}
        </div>

        {errores.tipos_invertebrado && (
          <p className="text-xs font-medium text-error" role="alert">
            {errores.tipos_invertebrado}
          </p>
        )}
      </fieldset>

      {/* 2. Motivo de la denuncia */}
      <fieldset className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <legend className="text-base font-headline font-bold text-on-surface">
            Situación o motivo de la denuncia
          </legend>
          <span className="text-xs text-on-surface-variant">
            Selección múltiple
          </span>
        </div>

        <div className="space-y-2">
          {MOTIVOS_DENUNCIA.map((motivo) => {
            const activo = motivosSeleccionados.includes(motivo.value);
            const checkboxId = `motivo-${motivo.value}`;

            return (
              <label
                key={motivo.value}
                htmlFor={checkboxId}
                className={cn(
                  "flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-all",
                  activo
                    ? "border-primary bg-primary-container/40"
                    : "border-outline-variant/80 bg-surface hover:border-primary/40 hover:bg-surface-container-low",
                )}
              >
                <Checkbox
                  id={checkboxId}
                  checked={activo}
                  onCheckedChange={() => onToggleMotivo(motivo.value)}
                  className="mt-0.5"
                />
                <div className="space-y-0.5">
                  <span className="block text-sm font-semibold text-on-surface">
                    {motivo.label}
                  </span>
                  <span className="block text-xs text-on-surface-variant">
                    {motivo.examples}
                  </span>
                </div>
              </label>
            );
          })}
        </div>

        {errores.motivos && (
          <p className="text-xs font-medium text-error" role="alert">
            {errores.motivos}
          </p>
        )}
      </fieldset>

      {/* 3. Estado de urgencia */}
      <fieldset className="space-y-3">
        <legend className="text-base font-headline font-bold text-on-surface">
          Estado de urgencia
        </legend>

        <div
          role="radiogroup"
          aria-label="Estado de urgencia"
          className="grid grid-cols-1 gap-2.5 sm:grid-cols-3"
        >
          {NIVELES_URGENCIA.map((nivel) => {
            const activo = urgencia === nivel.value;
            const Icon =
              nivel.tone === "urgent"
                ? ShieldAlert
                : nivel.tone === "ongoing"
                  ? AlertTriangle
                  : Clock;

            return (
              <button
                key={nivel.value}
                type="button"
                role="radio"
                aria-checked={activo}
                onClick={() => onSelectUrgencia(nivel.value)}
                className={cn(
                  "flex flex-col justify-around gap-2 rounded-xl border p-3.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  activo
                    ? nivel.tone === "urgent"
                      ? "border-error bg-error/8 text-on-surface"
                      : "border-primary bg-primary-container/50 text-on-surface"
                    : "border-outline-variant/80 bg-surface hover:border-primary/40 hover:bg-surface-container-low",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <Icon
                    className={cn(
                      "h-4 w-4 shrink-0",
                      nivel.tone === "urgent"
                        ? "text-error"
                        : activo
                          ? "text-primary"
                          : "text-on-surface-variant",
                    )}
                    aria-hidden="true"
                  />
                  <span className="block text-sm font-semibold text-on-surface">
                    {nivel.label}
                  </span>
                  <span
                    className={cn(
                      "h-4 w-4 rounded-full border-2 transition-colors",
                      activo
                        ? nivel.tone === "urgent"
                          ? "border-error bg-error"
                          : "border-primary bg-primary"
                        : "border-outline",
                    )}
                  />
                </div>
                <div className="space-y-1">
                  <span className="block text-xs leading-relaxed text-on-surface-variant">
                    {nivel.description}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {errores.urgencia && (
          <p className="text-xs font-medium text-error" role="alert">
            {errores.urgencia}
          </p>
        )}
      </fieldset>
    </div>
  );
}
