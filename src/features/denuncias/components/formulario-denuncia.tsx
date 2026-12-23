"use client";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Send,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PASOS_DENUNCIA } from "../constants/denuncias.constants";
import { useDenunciaForm } from "../hooks/use-denuncia-form";
import { PasoClasificacion } from "./paso-clasificacion";
import { PasoContactoPrivacidad } from "./paso-contacto-privacidad";
import { PasoContextoEvidencia } from "./paso-contexto-evidencia";

export function FormularioDenuncia() {
  const {
    paso,
    form,
    evidencias,
    errores,
    errorGeneral,
    codigoSeguimiento,
    isPending,
    subiendoEvidencias,
    toggleTipoInvertebrado,
    toggleMotivo,
    setCampo,
    agregarEvidencias,
    eliminarEvidencia,
    avanzarPaso,
    retrocederPaso,
    enviarDenuncia,
    reiniciarFormulario,
  } = useDenunciaForm();

  const [copiado, setCopiado] = useState(false);

  const copiarCodigo = async () => {
    if (!codigoSeguimiento) return;
    try {
      await navigator.clipboard.writeText(codigoSeguimiento);
      setCopiado(true);
      toast.success("Código copiado al portapapeles.");
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      toast.error("No se pudo copiar automáticamente.");
    }
  };

  if (codigoSeguimiento) {
    return (
      <div className="rounded-2xl border border-outline-variant bg-surface p-6 text-center space-y-6 sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-tertiary/12 text-tertiary-ink">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-headline font-black tracking-tight text-on-surface">
            Denuncia registrada
          </h2>
          <p className="mx-auto max-w-md text-sm leading-relaxed text-on-surface-variant">
            Nuestro equipo revisará los antecedentes y las pruebas adjuntas.
            Guarda este código para futuras consultas sobre el caso.
          </p>
        </div>

        <div className="mx-auto inline-flex items-center gap-3 rounded-xl border border-outline-variant bg-surface-container-low px-4 py-3">
          <span className="font-mono text-base font-bold tracking-wider text-on-surface">
            {codigoSeguimiento}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={copiarCodigo}
            className="h-8 gap-1.5 text-xs"
          >
            {copiado ? (
              <>
                <Check className="h-3.5 w-3.5 text-tertiary-ink" />
                Copiado
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copiar
              </>
            )}
          </Button>
        </div>

        <div className="pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={reiniciarFormulario}
            className="rounded-lg"
          >
            Enviar otra denuncia
          </Button>
        </div>
      </div>
    );
  }

  const cantidadEvidenciasListas = evidencias.filter(
    (ev) => ev.estado === "listo",
  ).length;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (paso < 3) {
          avanzarPaso();
        } else {
          enviarDenuncia();
        }
      }}
      className="rounded-2xl border border-outline-variant bg-surface p-5 sm:p-8 space-y-8"
      noValidate
    >
      {/* Indicador de pasos */}
      <nav aria-label="Progreso del formulario">
        <ol className="grid grid-cols-3 gap-2 sm:gap-4">
          {PASOS_DENUNCIA.map((item) => {
            const completado = paso > item.id;
            const actual = paso === item.id;
            return (
              <li
                key={item.id}
                aria-current={actual ? "step" : undefined}
                className={cn(
                  "flex flex-col gap-1 rounded-xl border px-3 py-2.5 transition-colors",
                  actual
                    ? "border-primary bg-primary-container/40"
                    : completado
                      ? "border-tertiary/30 bg-tertiary/8"
                      : "border-outline-variant/60 bg-surface-container-low",
                )}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                      actual
                        ? "bg-primary text-on-primary"
                        : completado
                          ? "bg-tertiary text-white"
                          : "bg-surface-container-high text-on-surface-variant",
                    )}
                  >
                    {completado ? <Check className="h-3 w-3" /> : item.id}
                  </span>
                  <span
                    className={cn(
                      "truncate text-xs font-headline font-bold sm:text-sm",
                      actual ? "text-on-surface" : "text-on-surface-variant",
                    )}
                  >
                    {item.titulo}
                  </span>
                </div>
                <span className="hidden truncate text-[11px] text-on-surface-variant sm:block">
                  {item.subtitulo}
                </span>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Contenido del paso actual */}
      <div>
        {paso === 1 && (
          <PasoClasificacion
            tiposSeleccionados={form.tipos_invertebrado}
            motivosSeleccionados={form.motivos}
            urgencia={form.urgencia}
            errores={errores}
            onToggleTipo={toggleTipoInvertebrado}
            onToggleMotivo={toggleMotivo}
            onSelectUrgencia={(valor) => setCampo("urgencia", valor)}
          />
        )}

        {paso === 2 && (
          <PasoContextoEvidencia
            tipoUbicacion={form.tipo_ubicacion}
            ubicacionDetalle={form.ubicacion_detalle}
            fechaHecho={form.fecha_hecho}
            fechaDesconocida={form.fecha_desconocida_o_continua}
            relato={form.relato}
            evidencias={evidencias}
            errores={errores}
            onSelectUbicacion={(valor) => {
              setCampo("tipo_ubicacion", valor);
              setCampo("ubicacion_detalle", "");
            }}
            onChangeUbicacionDetalle={(valor) =>
              setCampo("ubicacion_detalle", valor)
            }
            onChangeFecha={(valor) => setCampo("fecha_hecho", valor)}
            onToggleFechaDesconocida={(checked) =>
              setCampo("fecha_desconocida_o_continua", checked)
            }
            onChangeRelato={(valor) => setCampo("relato", valor)}
            onAddEvidencias={agregarEvidencias}
            onRemoveEvidencia={eliminarEvidencia}
          />
        )}

        {paso === 3 && (
          <PasoContactoPrivacidad
            form={form}
            cantidadEvidenciasListas={cantidadEvidenciasListas}
            errores={errores}
            onToggleAnonima={(checked) => setCampo("es_anonima", checked)}
            onChangeCampo={setCampo}
          />
        )}
      </div>

      {errorGeneral && (
        <div
          role="alert"
          className="rounded-xl border border-error/40 bg-error/8 px-4 py-3 text-sm font-medium text-error"
        >
          {errorGeneral}
        </div>
      )}

      {/* Acciones de navegación entre pasos */}
      <div className="flex flex-col-reverse gap-3 border-t border-outline-variant/70 pt-5 sm:flex-row sm:items-center sm:justify-between">
        {paso > 1 ? (
          <Button
            type="button"
            variant="outline"
            onClick={retrocederPaso}
            disabled={isPending}
            className="gap-2 rounded-lg"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Anterior
          </Button>
        ) : (
          <div />
        )}

        {paso < 3 ? (
          <Button
            type="submit"
            disabled={paso === 2 && subiendoEvidencias}
            className="gap-2 rounded-lg bg-primary text-on-primary hover:bg-primary/90"
          >
            {paso === 2 && subiendoEvidencias ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Subiendo pruebas...
              </>
            ) : (
              <>
                Continuar
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </Button>
        ) : (
          <Button
            type="submit"
            disabled={isPending || subiendoEvidencias}
            className="gap-2 rounded-lg bg-primary text-on-primary hover:bg-primary/90"
          >
            {isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Enviando denuncia...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                Enviar denuncia
              </>
            )}
          </Button>
        )}
      </div>
    </form>
  );
}
