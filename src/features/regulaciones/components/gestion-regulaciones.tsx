"use client";

import { Edit, Globe, Layers, Plus, Search, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useMemo, useState, useTransition } from "react";
import { MdOutlinePendingActions } from "react-icons/md";
import { SlPencil } from "react-icons/sl";
import { toast } from "sonner";
import { AdminHeader } from "@/components/admin/admin-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
import { toCountryCode } from "@/lib/utils";
import { actualizarEstadoPerfilAction } from "../actions/actualizar-estado-perfil-action";
import type { EstadoRegulatorio } from "../types";
import { CrearPaisDialog } from "./crear-pais-dialog";

export interface ItemPerfilGestion {
  id: string;
  slug: string;
  nombre: string;
  bandera: string;
  region: string;
  estado: EstadoRegulatorio;
  fecha_actualizacion_fuente: string | null;
  fecha_actualizacion: Date;
  _count: {
    regulaciones_sustratos: number;
    regulaciones_productos: number;
    autoridades: number;
    pasos_cumplimiento: number;
    empresas_referencia: number;
  };
}

interface GestionRegulacionesProps {
  initialPerfiles: ItemPerfilGestion[];
}

export function GestionRegulaciones({
  initialPerfiles,
}: GestionRegulacionesProps) {
  const [perfiles, setPerfiles] = useState(initialPerfiles);
  const [busqueda, setBusqueda] = useState("");
  const [filtroEstado, setFiltroEstado] = useState<string>("TODOS");
  const [filtroRegion, setFiltroRegion] = useState<string>("TODAS");
  const [isPending, startTransition] = useTransition();
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  // Regiones únicas para el selector
  const regionesDisponibles = useMemo(() => {
    const set = new Set(initialPerfiles.map((p) => p.region));
    return Array.from(set).sort();
  }, [initialPerfiles]);

  // Perfiles filtrados
  const perfilesFiltrados = useMemo(() => {
    return perfiles.filter((item) => {
      const matchBusqueda =
        busqueda === "" ||
        item.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        item.slug.toLowerCase().includes(busqueda.toLowerCase());

      const matchEstado =
        filtroEstado === "TODOS" || item.estado === filtroEstado;

      const matchRegion =
        filtroRegion === "TODAS" || item.region === filtroRegion;

      return matchBusqueda && matchEstado && matchRegion;
    });
  }, [perfiles, busqueda, filtroEstado, filtroRegion]);

  // Estadísticas rápidas
  const stats = useMemo(() => {
    const total = perfiles.length;
    const establecidos = perfiles.filter(
      (p) => p.estado === "ESTABLECIDO",
    ).length;
    const parciales = perfiles.filter((p) => p.estado === "PARCIAL").length;
    const enDesarrollo = perfiles.filter(
      (p) => p.estado === "EN_DESARROLLO",
    ).length;
    return { total, establecidos, parciales, enDesarrollo };
  }, [perfiles]);

  const handleCambiarEstado = (id: string, nuevoEstado: EstadoRegulatorio) => {
    startTransition(async () => {
      const res = await actualizarEstadoPerfilAction(id, nuevoEstado);
      if (res.success) {
        setPerfiles((prev) =>
          prev.map((p) => (p.id === id ? { ...p, estado: nuevoEstado } : p)),
        );
        toast.success("Estado regulatorio actualizado.");
      } else {
        toast.error(res.error || "No se pudo actualizar el estado.");
      }
    });
  };

  const badgeVariantPorEstado = (estado: EstadoRegulatorio) => {
    switch (estado) {
      case "ESTABLECIDO":
        return "default";
      case "PARCIAL":
        return "secondary";
      case "EN_DESARROLLO":
        return "outline";
      default:
        return "outline";
    }
  };

  return (
    <div className="space-y-6">
      <AdminHeader
        title="Regulaciones por Territorio"
        description="Gestión integral de perfiles regulatorios en el contexto de productos alimenticios en base a larva de insecto, matrices de materias primas y productos autorizados."
      >
        <div className="flex flex-wrap items-center gap-2">
          <Button
            asChild
            variant="outline"
            className="flex items-center gap-2 font-semibold"
          >
            <Link href="/administracion/regulaciones/catalogos">
              <Layers className="size-4" />
              Gestionar Catálogos
            </Link>
          </Button>
          <Button
            onClick={() => setIsCreateOpen(true)}
            className="flex items-center gap-2 font-semibold"
          >
            <Plus className="size-4" />
            Nueva Jurisdicción
          </Button>
        </div>
      </AdminHeader>

      {/* Tarjetas de Métricas */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">
                Total Jurisdicciones
              </span>
              <Globe className="size-4 text-muted-foreground" />
            </div>
            <div className="mt-2 text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">
                Establecidas
              </span>
              <ShieldCheck className="size-4 text-emerald-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-emerald-600">
              {stats.establecidos}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">
                Parciales
              </span>
              <MdOutlinePendingActions />
            </div>
            <div className="mt-2 text-2xl font-bold text-amber-600">
              {stats.parciales}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">
                En Desarrollo
              </span>
              <SlPencil />
            </div>
            <div className="mt-2 text-2xl font-bold text-blue-600">
              {stats.enDesarrollo}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Barra de Filtros */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por nombre o slug..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="w-full sm:w-48">
          <Select value={filtroRegion} onValueChange={setFiltroRegion}>
            <SelectTrigger>
              <SelectValue placeholder="Región" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="TODAS">Todas las Regiones</SelectItem>
              {regionesDisponibles.map((r) => (
                <SelectItem key={r} value={r}>
                  {r}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="w-full sm:w-48">
          <Select value={filtroEstado} onValueChange={setFiltroEstado}>
            <SelectTrigger>
              <SelectValue placeholder="Estado Regulatorio" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="TODOS">Todos los Estados</SelectItem>
              <SelectItem value="ESTABLECIDO">Establecido</SelectItem>
              <SelectItem value="PARCIAL">Parcial</SelectItem>
              <SelectItem value="EN_DESARROLLO">En Desarrollo</SelectItem>
              <SelectItem value="INDEFINIDO">Indefinido</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Tabla de Gestión */}
      <div className="overflow-hidden rounded-xl border border-outline-variant bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Jurisdicción</TableHead>
              <TableHead>Región</TableHead>
              <TableHead>Estado Regulatorio</TableHead>
              <TableHead className="text-center">Sustratos</TableHead>
              <TableHead className="text-center">Productos</TableHead>
              <TableHead className="text-center">Autoridades</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {perfilesFiltrados.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="h-32 text-center text-muted-foreground"
                >
                  No se encontraron perfiles regulatorios con los filtros
                  seleccionados.
                </TableCell>
              </TableRow>
            ) : (
              perfilesFiltrados.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <div className="flex items-center gap-2.5">
                      <span
                        className="text-2xl"
                        role="img"
                        aria-label={item.nombre}
                      >
                        <span
                          className={`fi fi-${toCountryCode(item.bandera)}`}
                        />
                      </span>
                      <div>
                        <div className="font-semibold text-foreground">
                          {item.nombre}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {item.slug}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm font-medium text-muted-foreground">
                      {item.region}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Badge variant={badgeVariantPorEstado(item.estado)}>
                        {item.estado}
                      </Badge>
                      <Select
                        disabled={isPending}
                        value={item.estado}
                        onValueChange={(val) =>
                          handleCambiarEstado(item.id, val as EstadoRegulatorio)
                        }
                      >
                        <SelectTrigger className="h-7 w-24 text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ESTABLECIDO">
                            Establecido
                          </SelectItem>
                          <SelectItem value="PARCIAL">Parcial</SelectItem>
                          <SelectItem value="EN_DESARROLLO">
                            En Desarrollo
                          </SelectItem>
                          <SelectItem value="INDEFINIDO">Indefinido</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </TableCell>
                  <TableCell className="text-center font-mono text-sm">
                    {item._count.regulaciones_sustratos}
                  </TableCell>
                  <TableCell className="text-center font-mono text-sm">
                    {item._count.regulaciones_productos}
                  </TableCell>
                  <TableCell className="text-center font-mono text-sm">
                    {item._count.autoridades}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button asChild variant="outline" size="sm">
                      <Link
                        href={`/administracion/regulaciones/${item.slug}`}
                        className="flex items-center gap-1.5"
                      >
                        <Edit className="size-3.5" />
                        Editar
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <CrearPaisDialog
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
        regionesExistentes={regionesDisponibles}
      />
    </div>
  );
}
