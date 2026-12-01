"use client";

import { Globe, MapPin } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  MAX_RELATO_CARACTERES,
  TIPOS_UBICACION,
} from "../constants/denuncias.constants";
import type { EvidenciaItemUI, TipoUbicacionDenunciaValue } from "../types";
import { EvidenciaUploader } from "./evidencia-uploader";

interface PasoContextoEvidenciaProps {
  tipoUbicacion: TipoUbicacionDenunciaValue | "";
  ubicacionDetalle: string;
  fechaHecho: string;
  fechaDesconocida: boolean;
  relato: string;
  evidencias: EvidenciaItemUI[];
  errores: Record<string, string>;
  onSelectUbicacion: (valor: TipoUbicacionDenunciaValue) => void;
  onChangeUbicacionDetalle: (valor: string) => void;
  onChangeFecha: (valor: string) => void;
  onToggleFechaDesconocida: (checked: boolean) => void;
  onChangeRelato: (valor: string) => void;
  onAddEvidencias: (files: File[]) => void;
  onRemoveEvidencia: (id: string) => void;
}

export function PasoContextoEvidencia({
  tipoUbicacion,
  ubicacionDetalle,
  fechaHecho,
  fechaDesconocida,
  relato,
  evidencias,
  errores,
  onSelectUbicacion,
  onChangeUbicacionDetalle,
  onChangeFecha,
  onToggleFechaDesconocida,
  onChangeRelato,
  onAddEvidencias,
  onRemoveEvidencia,
}: PasoContextoEvidenciaProps) {
  const configUbicacion = TIPOS_UBICACION.find(
    (item) => item.value === tipoUbicacion,
  );
  const hoyISO = new Date().toISOString().split("T")[0];

  return (
    <div className="space-y-8">
      {/* 1. ¿Dónde ocurrió? (lógica condicional) */}
      <div className="space-y-3">
        <Label className="text-base font-headline font-bold text-on-surface">
          ¿Dónde ocurrió?
        </Label>

        <div
          role="radiogroup"
          aria-label="Tipo de ubicación"
          className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
        >
          {TIPOS_UBICACION.map((opcion) => {
            const activo = tipoUbicacion === opcion.value;
            const Icon = opcion.value === "ESPACIO_FISICO" ? MapPin : Globe;
            return (
              <button
                key={opcion.value}
                type="button"
                role="radio"
                aria-checked={activo}
                onClick={() => onSelectUbicacion(opcion.value)}
                className={cn(
                  "flex items-start gap-3 rounded-xl border p-3.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  activo
                    ? "border-primary bg-primary-container/50"
                    : "border-outline-variant/80 bg-surface hover:border-primary/40 hover:bg-surface-container-low",
                )}
              >
                <div
                  className={cn(
                    "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                    activo
                      ? "bg-primary text-on-primary"
                      : "bg-surface-container text-on-surface-variant",
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="space-y-0.5">
                  <span className="block text-sm font-semibold text-on-surface">
                    {opcion.label}
                  </span>
                  <span className="block text-xs text-on-surface-variant">
                    {opcion.description}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {errores.tipo_ubicacion && (
          <p className="text-xs font-medium text-error" role="alert">
            {errores.tipo_ubicacion}
          </p>
        )}

        {configUbicacion && (
          <div className="space-y-2 pt-1 animate-in fade-in-0 slide-in-from-top-1 duration-200">
            <Label
              htmlFor="ubicacion-detalle"
              className="text-sm font-semibold text-on-surface"
            >
              {configUbicacion.fieldLabel}
            </Label>
            <Input
              id="ubicacion-detalle"
              type="text"
              value={ubicacionDetalle}
              onChange={(e) => onChangeUbicacionDetalle(e.target.value)}
              placeholder={configUbicacion.placeholder}
              aria-invalid={Boolean(errores.ubicacion_detalle)}
              className="bg-surface"
            />
            {errores.ubicacion_detalle && (
              <p className="text-xs font-medium text-error" role="alert">
                {errores.ubicacion_detalle}
              </p>
            )}
          </div>
        )}
      </div>

      {/* 2. Fecha aproximada del hecho */}
      <div className="space-y-3">
        <Label
          htmlFor="fecha-hecho"
          className="text-base font-headline font-bold text-on-surface"
        >
          Fecha aproximada del hecho
        </Label>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Input
            id="fecha-hecho"
            type="date"
            max={hoyISO}
            disabled={fechaDesconocida}
            value={fechaDesconocida ? "" : fechaHecho}
            onChange={(e) => onChangeFecha(e.target.value)}
            aria-invalid={Boolean(errores.fecha_hecho)}
            className="w-full bg-surface sm:max-w-56"
          />

          <label
            htmlFor="fecha-desconocida"
            className="flex cursor-pointer items-center gap-2.5 text-sm text-on-surface"
          >
            <Checkbox
              id="fecha-desconocida"
              checked={fechaDesconocida}
              onCheckedChange={(checked) =>
                onToggleFechaDesconocida(Boolean(checked))
              }
            />
            <span>No tengo la fecha exacta / Es continuo</span>
          </label>
        </div>

        {errores.fecha_hecho && (
          <p className="text-xs font-medium text-error" role="alert">
            {errores.fecha_hecho}
          </p>
        )}
      </div>

      {/* 3. Relato breve de los hechos */}
      <div className="space-y-2">
        <div className="flex items-baseline justify-between gap-2">
          <Label
            htmlFor="relato-denuncia"
            className="text-base font-headline font-bold text-on-surface"
          >
            Relato breve de los hechos
          </Label>
          <span
            className={cn(
              "text-xs tabular-nums",
              relato.length > MAX_RELATO_CARACTERES
                ? "font-semibold text-error"
                : "text-on-surface-variant",
            )}
          >
            {relato.length}/{MAX_RELATO_CARACTERES}
          </span>
        </div>

        <Textarea
          id="relato-denuncia"
          rows={4}
          maxLength={MAX_RELATO_CARACTERES}
          value={relato}
          onChange={(e) => onChangeRelato(e.target.value)}
          placeholder="Describe qué sucedió, quiénes estuvieron involucrados y cualquier otro dato relevante que no hayas podido marcar arriba."
          aria-invalid={Boolean(errores.relato)}
          className="resize-y bg-surface"
        />

        {errores.relato && (
          <p className="text-xs font-medium text-error" role="alert">
            {errores.relato}
          </p>
        )}
      </div>

      {/* 4. Evidencia */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <Label className="text-base font-headline font-bold text-on-surface">
            Adjuntar pruebas
          </Label>
          <span className="text-xs text-on-surface-variant">Opcional</span>
        </div>
        <EvidenciaUploader
          items={evidencias}
          onFilesSelected={onAddEvidencias}
          onRemove={onRemoveEvidencia}
        />
      </div>
    </div>
  );
}
