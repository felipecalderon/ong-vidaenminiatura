"use client";

import { ExternalLink, FileText, ImageIcon, Video } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  ESTADOS_DENUNCIA,
  MOTIVOS_DENUNCIA,
  NIVELES_URGENCIA,
  TIPOS_INVERTEBRADO,
  TIPOS_UBICACION,
} from "../constants/denuncias.constants";
import type { DenunciaAdmin, EstadoDenunciaValue } from "../types";

interface DenunciaDetalleSheetProps {
  denuncia: DenunciaAdmin | null;
  open: boolean;
  isPending: boolean;
  onOpenChange: (open: boolean) => void;
  onEstadoChange: (
    denunciaId: string,
    nuevoEstado: EstadoDenunciaValue,
  ) => void;
}

function obtenerEtiqueta<T extends readonly { value: string; label: string }[]>(
  catalogo: T,
  valor: string,
) {
  return catalogo.find((item) => item.value === valor)?.label ?? valor;
}

function formatearTamano(bytes: number | null) {
  if (!bytes) return null;
  if (bytes < 1024 * 1024) {
    return `${Math.round(bytes / 1024)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function DenunciaDetalleSheet({
  denuncia,
  open,
  isPending,
  onOpenChange,
  onEstadoChange,
}: DenunciaDetalleSheetProps) {
  if (!denuncia) {
    return null;
  }

  const urgenciaLabel = obtenerEtiqueta(NIVELES_URGENCIA, denuncia.urgencia);
  const ubicacionLabel = obtenerEtiqueta(
    TIPOS_UBICACION,
    denuncia.tipo_ubicacion,
  );
  const fechaCreacion = new Date(denuncia.fecha_creacion).toLocaleString(
    "es-CL",
    {
      dateStyle: "medium",
      timeStyle: "short",
    },
  );
  const fechaHecho =
    denuncia.fecha_desconocida_o_continua || !denuncia.fecha_hecho
      ? "Fecha desconocida o situación continua"
      : new Date(denuncia.fecha_hecho).toLocaleDateString("es-CL", {
          dateStyle: "long",
        });

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto border-outline-variant sm:max-w-xl">
        <SheetHeader className="border-b border-outline-variant pb-4 text-left">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="font-mono text-xs">
              {denuncia.codigo_seguimiento}
            </Badge>
            <Badge variant="secondary">{urgenciaLabel}</Badge>
            {denuncia.es_anonima && <Badge variant="outline">Anónima</Badge>}
          </div>
          <SheetTitle className="mt-2 text-xl">
            Detalle de la denuncia
          </SheetTitle>
          <SheetDescription>Recibida el {fechaCreacion}</SheetDescription>
        </SheetHeader>

        <div className="space-y-6 py-5">
          <div className="space-y-2 rounded-xl border border-outline-variant bg-surface-container/40 p-4">
            <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              Estado de gestión
            </p>
            <Select
              value={denuncia.estado}
              disabled={isPending}
              onValueChange={(value) =>
                onEstadoChange(denuncia.id, value as EstadoDenunciaValue)
              }
            >
              <SelectTrigger aria-label="Estado de la denuncia">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ESTADOS_DENUNCIA.map((estado) => (
                  <SelectItem key={estado.value} value={estado.value}>
                    {estado.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <section className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground">
              Clasificación y contexto
            </h3>
            <dl className="space-y-3 rounded-xl border border-outline-variant p-4 text-sm">
              <div>
                <dt className="text-xs font-medium text-muted-foreground">
                  Invertebrados involucrados
                </dt>
                <dd className="mt-1 flex flex-wrap gap-1.5">
                  {denuncia.tipos_invertebrado.map((tipo) => (
                    <Badge key={tipo} variant="secondary">
                      {obtenerEtiqueta(TIPOS_INVERTEBRADO, tipo)}
                    </Badge>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-muted-foreground">
                  Motivos
                </dt>
                <dd className="mt-1 flex flex-wrap gap-1.5">
                  {denuncia.motivos.map((motivo) => (
                    <Badge key={motivo} variant="outline">
                      {obtenerEtiqueta(MOTIVOS_DENUNCIA, motivo)}
                    </Badge>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-muted-foreground">
                  Ubicación ({ubicacionLabel})
                </dt>
                <dd className="mt-1 wrap-break-word text-foreground">
                  {denuncia.ubicacion_detalle}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-muted-foreground">
                  Fecha del hecho
                </dt>
                <dd className="mt-1 text-foreground">{fechaHecho}</dd>
              </div>
            </dl>
          </section>

          <section className="space-y-2">
            <h3 className="text-sm font-semibold text-foreground">Relato</h3>
            <div className="rounded-xl border border-outline-variant bg-card p-4 text-sm leading-6 whitespace-pre-wrap text-foreground">
              {denuncia.relato}
            </div>
          </section>

          <section className="space-y-2">
            <h3 className="text-sm font-semibold text-foreground">
              Datos del denunciante
            </h3>
            <div className="rounded-xl border border-outline-variant p-4 text-sm">
              {denuncia.es_anonima ? (
                <div className="space-y-1 text-muted-foreground">
                  <p className="font-medium text-foreground">
                    Denuncia en modalidad anónima
                  </p>
                  {denuncia.denunciante_correo ? (
                    <p>
                      Correo opcional para resumen:{" "}
                      <a
                        href={`mailto:${denuncia.denunciante_correo}`}
                        className="text-primary underline"
                      >
                        {denuncia.denunciante_correo}
                      </a>
                    </p>
                  ) : (
                    <p>No se ingresaron datos de contacto.</p>
                  )}
                </div>
              ) : (
                <dl className="space-y-2">
                  <div>
                    <dt className="text-xs text-muted-foreground">Nombre</dt>
                    <dd className="font-medium text-foreground">
                      {denuncia.denunciante_nombre || "No especificado"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Correo</dt>
                    <dd>
                      {denuncia.denunciante_correo ? (
                        <a
                          href={`mailto:${denuncia.denunciante_correo}`}
                          className="text-primary underline"
                        >
                          {denuncia.denunciante_correo}
                        </a>
                      ) : (
                        "No especificado"
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">
                      Teléfono / WhatsApp
                    </dt>
                    <dd className="text-foreground">
                      {denuncia.denunciante_telefono || "No especificado"}
                    </dd>
                  </div>
                </dl>
              )}
            </div>
          </section>

          <section className="space-y-2">
            <h3 className="text-sm font-semibold text-foreground">
              Evidencias adjuntas ({denuncia.evidencias.length})
            </h3>
            {denuncia.evidencias.length === 0 ? (
              <p className="rounded-xl border border-outline-variant p-4 text-sm text-muted-foreground">
                No se adjuntaron archivos de evidencia.
              </p>
            ) : (
              <ul className="space-y-2">
                {denuncia.evidencias.map((ev) => {
                  const Icono =
                    ev.tipo === "IMAGEN"
                      ? ImageIcon
                      : ev.tipo === "VIDEO"
                        ? Video
                        : FileText;
                  const tamano = formatearTamano(ev.bytes);

                  return (
                    <li key={ev.id}>
                      <a
                        href={ev.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-3 rounded-xl border border-outline-variant p-3 text-sm transition-colors hover:bg-surface-container"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <Icono
                            className="size-4 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="truncate font-medium text-foreground">
                              {ev.nombre_original}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {ev.tipo}
                              {tamano ? ` · ${tamano}` : ""}
                            </p>
                          </div>
                        </div>
                        <ExternalLink
                          className="size-4 shrink-0 text-muted-foreground"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      </SheetContent>
    </Sheet>
  );
}
