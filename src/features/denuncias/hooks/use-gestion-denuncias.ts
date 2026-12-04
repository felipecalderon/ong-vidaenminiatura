"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { toast } from "sonner";
import type { EstadoDenuncia } from "@/generated/prisma/enums";
import { actualizarEstadoDenunciaAction } from "../actions/actualizar-estado-denuncia";
import type {
  DenunciaAdmin,
  EstadoDenunciaValue,
  UrgenciaDenunciaValue,
} from "../types";

export function useGestionDenuncias(initialDenuncias: DenunciaAdmin[]) {
  const [isPending, startTransition] = useTransition();
  const [denuncias, setDenuncias] = useState<DenunciaAdmin[]>(initialDenuncias);
  const [busqueda, setBusqueda] = useState("");
  const [filtroEstado, setFiltroEstado] = useState<
    "TODOS" | EstadoDenunciaValue
  >("TODOS");
  const [filtroUrgencia, setFiltroUrgencia] = useState<
    "TODAS" | UrgenciaDenunciaValue
  >("TODAS");
  const [denunciaSeleccionadaId, setDenunciaSeleccionadaId] = useState<
    string | null
  >(null);

  useEffect(() => {
    setDenuncias(initialDenuncias);
  }, [initialDenuncias]);

  const denunciasFiltradas = useMemo(() => {
    const termino = busqueda.trim().toLowerCase();

    return denuncias.filter((denuncia) => {
      if (filtroEstado !== "TODOS" && denuncia.estado !== filtroEstado) {
        return false;
      }

      if (filtroUrgencia !== "TODAS" && denuncia.urgencia !== filtroUrgencia) {
        return false;
      }

      if (!termino) {
        return true;
      }

      return (
        denuncia.codigo_seguimiento.toLowerCase().includes(termino) ||
        denuncia.ubicacion_detalle.toLowerCase().includes(termino) ||
        denuncia.relato.toLowerCase().includes(termino) ||
        (denuncia.denunciante_nombre?.toLowerCase().includes(termino) ??
          false) ||
        (denuncia.denunciante_correo?.toLowerCase().includes(termino) ?? false)
      );
    });
  }, [denuncias, busqueda, filtroEstado, filtroUrgencia]);

  const denunciaSeleccionada = useMemo(
    () => denuncias.find((d) => d.id === denunciaSeleccionadaId) ?? null,
    [denuncias, denunciaSeleccionadaId],
  );

  const handleEstadoChange = (
    denunciaId: string,
    nuevoEstado: EstadoDenunciaValue,
  ) => {
    startTransition(async () => {
      try {
        const result = await actualizarEstadoDenunciaAction(
          denunciaId,
          nuevoEstado as EstadoDenuncia,
        );
        setDenuncias((prev) =>
          prev.map((item) =>
            item.id === denunciaId
              ? {
                  ...item,
                  estado: result.estado as EstadoDenunciaValue,
                  fecha_actualizacion: result.fecha_actualizacion,
                }
              : item,
          ),
        );
        toast.success("Estado actualizado", {
          description: `La denuncia ${result.codigo_seguimiento} pasó a ${result.estado}.`,
        });
      } catch (err: unknown) {
        const message =
          err instanceof Error
            ? err.message
            : "Ocurrió un error al actualizar el estado.";
        toast.error("Error al actualizar estado", {
          description: message,
        });
      }
    });
  };

  return {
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
  };
}
