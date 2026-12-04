"use client";

import { Eye, Paperclip, Search } from "lucide-react";
import { AdminHeader } from "@/components/admin/admin-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ESTADOS_DENUNCIA,
  NIVELES_URGENCIA,
  TIPOS_INVERTEBRADO,
  TIPOS_UBICACION,
} from "../constants/denuncias.constants";
import { useGestionDenuncias } from "../hooks/use-gestion-denuncias";
import type {
  DenunciaAdmin,
  EstadoDenunciaValue,
  UrgenciaDenunciaValue,
} from "../types";
import { DenunciaDetalleSheet } from "./denuncia-detalle-sheet";

interface GestionDenunciasProps {
  initialDenuncias: DenunciaAdmin[];
}

const tonoUrgencia: Record<UrgenciaDenunciaValue, string> = {
  URGENTE_EN_CURSO: "border-destructive/20 bg-destructive/10 text-destructive",
  PREVENTIVO_CONTINUO:
    "border-amber-700/20 bg-amber-500/10 text-amber-800 dark:text-amber-300",
  HECHO_PASADO:
    "border-outline-variant bg-surface-container text-on-surface-variant",
};

function obtenerEtiqueta<T extends readonly { value: string; label: string }[]>(
  catalogo: T,
  valor: string,
) {
  return catalogo.find((item) => item.value === valor)?.label ?? valor;
}

export function GestionDenuncias({ initialDenuncias }: GestionDenunciasProps) {
  const {
    denuncias,
    denunciasFiltradas,
    busqueda,
    setBusqueda,
    filtroEstado,
    setFiltroEstado,
    filtroUrgencia,
    setFiltroUrgencia,
    denunciaSeleccionada,
    setDenunciaSeleccionadaId,
    isPending,
    handleEstadoChange,
  } = useGestionDenuncias(initialDenuncias);

  return (
    <div className="space-y-6">
      <AdminHeader
        title="Denuncias"
        description="Revisa los reportes recibidos, inspecciona sus evidencias y actualiza su estado de seguimiento."
      >
        <Badge variant="outline" className="px-3 py-1 text-xs">
          {denuncias.length}{" "}
          {denuncias.length === 1
            ? "denuncia registrada"
            : "denuncias registradas"}
        </Badge>
      </AdminHeader>

      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_12rem_12rem]">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar por código, ubicación, relato o denunciante..."
            aria-label="Buscar denuncias"
            className="pl-9"
          />
        </div>

        <Select
          value={filtroEstado}
          onValueChange={(value) =>
            setFiltroEstado(value as "TODOS" | EstadoDenunciaValue)
          }
        >
          <SelectTrigger aria-label="Filtrar por estado">
            <SelectValue placeholder="Estado" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="TODOS">Todos los estados</SelectItem>
            {ESTADOS_DENUNCIA.map((estado) => (
              <SelectItem key={estado.value} value={estado.value}>
                {estado.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={filtroUrgencia}
          onValueChange={(value) =>
            setFiltroUrgencia(value as "TODAS" | UrgenciaDenunciaValue)
          }
        >
          <SelectTrigger aria-label="Filtrar por urgencia">
            <SelectValue placeholder="Urgencia" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="TODAS">Todas las urgencias</SelectItem>
            {NIVELES_URGENCIA.map((nivel) => (
              <SelectItem key={nivel.value} value={nivel.value}>
                {nivel.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="overflow-hidden rounded-xl border border-outline-variant bg-card">
        <Table className="min-w-[820px]">
          <TableHeader className="bg-surface-container/70">
            <TableRow>
              <TableHead className="h-11 px-4 text-xs font-semibold tracking-wide text-muted-foreground">
                Código y fecha
              </TableHead>
              <TableHead className="h-11 px-4 text-xs font-semibold tracking-wide text-muted-foreground">
                Urgencia
              </TableHead>
              <TableHead className="h-11 px-4 text-xs font-semibold tracking-wide text-muted-foreground">
                Invertebrados y ubicación
              </TableHead>
              <TableHead className="h-11 px-4 text-xs font-semibold tracking-wide text-muted-foreground">
                Denunciante
              </TableHead>
              <TableHead className="h-11 px-4 text-xs font-semibold tracking-wide text-muted-foreground">
                Estado
              </TableHead>
              <TableHead className="h-11 px-4 text-right text-xs font-semibold tracking-wide text-muted-foreground">
                Detalle
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {denunciasFiltradas.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-36 px-4 text-center">
                  <p className="font-semibold text-foreground">
                    {denuncias.length === 0
                      ? "No hay denuncias registradas todavía."
                      : "No hay denuncias que coincidan con los filtros."}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {denuncias.length === 0
                      ? "Los reportes enviados desde el canal de denuncias aparecerán aquí."
                      : "Prueba ajustando la búsqueda o los filtros seleccionados."}
                  </p>
                </TableCell>
              </TableRow>
            ) : (
              denunciasFiltradas.map((denuncia) => {
                const fechaTexto = new Date(
                  denuncia.fecha_creacion,
                ).toLocaleDateString("es-CL", {
                  dateStyle: "medium",
                });
                const urgenciaLabel = obtenerEtiqueta(
                  NIVELES_URGENCIA,
                  denuncia.urgencia,
                );
                const tipoUbicacionLabel = obtenerEtiqueta(
                  TIPOS_UBICACION,
                  denuncia.tipo_ubicacion,
                );

                return (
                  <TableRow
                    key={denuncia.id}
                    className="border-b border-outline-variant/70"
                  >
                    <TableCell className="px-4 py-3 align-top">
                      <p className="font-mono text-sm font-semibold text-foreground">
                        {denuncia.codigo_seguimiento}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {fechaTexto}
                      </p>
                    </TableCell>

                    <TableCell className="px-4 py-3 align-top">
                      <Badge
                        variant="outline"
                        className={tonoUrgencia[denuncia.urgencia]}
                      >
                        {urgenciaLabel}
                      </Badge>
                    </TableCell>

                    <TableCell className="max-w-xs px-4 py-3 align-top">
                      <p className="truncate text-sm font-medium text-foreground">
                        {denuncia.tipos_invertebrado
                          .map((t) => obtenerEtiqueta(TIPOS_INVERTEBRADO, t))
                          .join(", ")}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        {tipoUbicacionLabel}: {denuncia.ubicacion_detalle}
                      </p>
                      {denuncia.evidencias.length > 0 && (
                        <p className="mt-1 inline-flex items-center gap-1 text-xs text-primary">
                          <Paperclip className="size-3" aria-hidden="true" />
                          <span>
                            {denuncia.evidencias.length}{" "}
                            {denuncia.evidencias.length === 1
                              ? "evidencia"
                              : "evidencias"}
                          </span>
                        </p>
                      )}
                    </TableCell>

                    <TableCell className="px-4 py-3 align-top text-sm">
                      {denuncia.es_anonima ? (
                        <Badge variant="outline">Anónima</Badge>
                      ) : (
                        <div>
                          <p className="font-medium text-foreground">
                            {denuncia.denunciante_nombre || "Sin nombre"}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {denuncia.denunciante_correo || "Sin correo"}
                          </p>
                        </div>
                      )}
                    </TableCell>

                    <TableCell className="px-4 py-3 align-top">
                      <Select
                        value={denuncia.estado}
                        disabled={isPending}
                        onValueChange={(value) =>
                          handleEstadoChange(
                            denuncia.id,
                            value as EstadoDenunciaValue,
                          )
                        }
                      >
                        <SelectTrigger
                          className="h-9 w-40 text-xs"
                          aria-label={`Estado de ${denuncia.codigo_seguimiento}`}
                        >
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
                    </TableCell>

                    <TableCell className="px-4 py-3 text-right align-top">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setDenunciaSeleccionadaId(denuncia.id)}
                      >
                        <Eye className="mr-1.5 size-4" aria-hidden="true" />
                        Ver
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      <DenunciaDetalleSheet
        denuncia={denunciaSeleccionada}
        open={Boolean(denunciaSeleccionada)}
        isPending={isPending}
        onOpenChange={(open) => {
          if (!open) {
            setDenunciaSeleccionadaId(null);
          }
        }}
        onEstadoChange={handleEstadoChange}
      />
    </div>
  );
}
