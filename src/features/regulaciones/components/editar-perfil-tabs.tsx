"use client";

import {
  ArrowLeft,
  Building,
  CheckCircle2,
  Globe,
  Layers,
  Plus,
  Save,
  Shield,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { actualizarPerfilAction } from "../actions/actualizar-perfil-action";
import {
  actualizarEstadoProductoAction,
  actualizarPermisoSustratoAction,
  agregarAutoridadAction,
  agregarEmpresaReferenteAction,
  agregarPasoCumplimientoAction,
  eliminarAutoridadAction,
  eliminarEmpresaReferenteAction,
  eliminarPasoCumplimientoAction,
} from "../actions/mutaciones-hijas-actions";
import type {
  EstadoAprobacionProducto,
  EstadoRegulatorio,
  PerfilPaisEdicion,
  PermisoSustrato,
} from "../types";

interface EditarPerfilTabsProps {
  perfil: PerfilPaisEdicion;
}

export function EditarPerfilTabs({ perfil }: EditarPerfilTabsProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  // Estados del formulario general
  const [nombre, setNombre] = useState(perfil.nombre || "");
  const [bandera, setBandera] = useState(perfil.bandera || "");
  const [region, setRegion] = useState(perfil.region || "");
  const [estado, setEstado] = useState<EstadoRegulatorio>(perfil.estado);
  const [metaTitulo, setMetaTitulo] = useState(perfil.meta_titulo || "");
  const [metaDescripcion, setMetaDescripcion] = useState(
    perfil.meta_descripcion || "",
  );
  const [h1, setH1] = useState(perfil.h1 || "");
  const [intro, setIntro] = useState(perfil.intro || "");
  const [resumenRegulatorio, setResumenRegulatorio] = useState(
    perfil.resumen_regulatorio || "",
  );
  const [realidadIndustrial, setRealidadIndustrial] = useState(
    perfil.realidad_industrial || "",
  );
  const [fechaFuente, setFechaFuente] = useState(
    perfil.fecha_actualizacion_fuente || "",
  );

  // Estados de modales para añadir hijos
  const [modalAuthOpen, setModalAuthOpen] = useState(false);
  const [authNombre, setAuthNombre] = useState("");
  const [authRol, setAuthRol] = useState("");
  const [authUrl, setAuthUrl] = useState("");

  const [modalPasoOpen, setModalPasoOpen] = useState(false);
  const [pasoOrden, setPasoOrden] = useState(
    (perfil.pasos_cumplimiento?.length || 0) + 1,
  );
  const [pasoTitulo, setPasoTitulo] = useState("");
  const [pasoDetalle, setPasoDetalle] = useState("");

  const [modalEmpresaOpen, setModalEmpresaOpen] = useState(false);
  const [empNombre, setEmpNombre] = useState("");
  const [empUbicacion, setEmpUbicacion] = useState("");
  const [empModelo, setEmpModelo] = useState("");
  const [empUrl, setEmpUrl] = useState("");

  const handleGuardarCambios = () => {
    startTransition(async () => {
      const res = await actualizarPerfilAction(perfil.id, perfil.slug, {
        nombre,
        bandera,
        region,
        estado,
        meta_titulo: metaTitulo,
        meta_descripcion: metaDescripcion,
        h1,
        intro,
        resumen_regulatorio: resumenRegulatorio,
        realidad_industrial: realidadIndustrial,
        fecha_actualizacion_fuente: fechaFuente,
      });

      if (res.success) {
        toast.success("Perfil regulatorio actualizado con éxito.");
        router.refresh();
      } else {
        toast.error(res.error || "Error al guardar los cambios.");
      }
    });
  };

  const handleCambiarPermisoSustrato = (
    sustratoId: string,
    nuevoPermiso: PermisoSustrato,
  ) => {
    startTransition(async () => {
      const res = await actualizarPermisoSustratoAction(
        sustratoId,
        perfil.slug,
        nuevoPermiso,
      );
      if (res.success) {
        toast.success("Permiso de sustrato actualizado.");
        router.refresh();
      } else {
        toast.error(res.error || "Error al actualizar sustrato.");
      }
    });
  };

  const handleCambiarEstadoProducto = (
    productoId: string,
    nuevoEstado: EstadoAprobacionProducto,
  ) => {
    startTransition(async () => {
      const res = await actualizarEstadoProductoAction(
        productoId,
        perfil.slug,
        nuevoEstado,
      );
      if (res.success) {
        toast.success("Estado de producto actualizado.");
        router.refresh();
      } else {
        toast.error(res.error || "Error al actualizar producto.");
      }
    });
  };

  const handleAgregarAutoridad = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authNombre.trim() || !authRol.trim()) {
      toast.error("Nombre y rol de la autoridad son obligatorios.");
      return;
    }
    startTransition(async () => {
      const res = await agregarAutoridadAction(perfil.id, perfil.slug, {
        nombre: authNombre.trim(),
        rol: authRol.trim(),
        url: authUrl.trim() || null,
        orden: (perfil.autoridades?.length || 0) + 1,
      });
      if (res.success) {
        toast.success("Autoridad añadida con éxito.");
        setModalAuthOpen(false);
        setAuthNombre("");
        setAuthRol("");
        setAuthUrl("");
        router.refresh();
      } else {
        toast.error(res.error || "Error al añadir autoridad.");
      }
    });
  };

  const handleEliminarAutoridad = (id: string, nombreAuth: string) => {
    if (!confirm(`¿Eliminar la autoridad "${nombreAuth}"?`)) return;
    startTransition(async () => {
      const res = await eliminarAutoridadAction(id, perfil.slug);
      if (res.success) {
        toast.success("Autoridad eliminada.");
        router.refresh();
      } else {
        toast.error(res.error || "Error al eliminar autoridad.");
      }
    });
  };

  const handleAgregarPaso = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pasoTitulo.trim() || !pasoDetalle.trim()) {
      toast.error("Paso y detalle son obligatorios.");
      return;
    }
    startTransition(async () => {
      const res = await agregarPasoCumplimientoAction(perfil.id, perfil.slug, {
        orden: Number(pasoOrden) || 1,
        paso: pasoTitulo.trim(),
        detalle: pasoDetalle.trim(),
      });
      if (res.success) {
        toast.success("Paso de cumplimiento añadido.");
        setModalPasoOpen(false);
        setPasoTitulo("");
        setPasoDetalle("");
        router.refresh();
      } else {
        toast.error(res.error || "Error al añadir paso.");
      }
    });
  };

  const handleEliminarPaso = (id: string) => {
    if (!confirm("¿Eliminar este paso de cumplimiento?")) return;
    startTransition(async () => {
      const res = await eliminarPasoCumplimientoAction(id, perfil.slug);
      if (res.success) {
        toast.success("Paso eliminado.");
        router.refresh();
      } else {
        toast.error(res.error || "Error al eliminar paso.");
      }
    });
  };

  const handleAgregarEmpresa = (e: React.FormEvent) => {
    e.preventDefault();
    if (!empNombre.trim() || !empModelo.trim()) {
      toast.error("Nombre y modelo de la empresa son obligatorios.");
      return;
    }
    startTransition(async () => {
      const res = await agregarEmpresaReferenteAction(perfil.id, perfil.slug, {
        nombre: empNombre.trim(),
        ubicacion: empUbicacion.trim() || "Nacional",
        modelo: empModelo.trim(),
        url: empUrl.trim() || null,
      });
      if (res.success) {
        toast.success("Empresa añadida.");
        setModalEmpresaOpen(false);
        setEmpNombre("");
        setEmpUbicacion("");
        setEmpModelo("");
        setEmpUrl("");
        router.refresh();
      } else {
        toast.error(res.error || "Error al añadir empresa.");
      }
    });
  };

  const handleEliminarEmpresa = (id: string, empNom: string) => {
    if (!confirm(`¿Eliminar la empresa "${empNom}"?`)) return;
    startTransition(async () => {
      const res = await eliminarEmpresaReferenteAction(id, perfil.slug);
      if (res.success) {
        toast.success("Empresa eliminada.");
        router.refresh();
      } else {
        toast.error(res.error || "Error al eliminar empresa.");
      }
    });
  };

  return (
    <div className="space-y-6">
      {/* Barra superior de navegación y guardado */}
      <div className="flex flex-col gap-4 border-b border-outline-variant pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Button asChild variant="ghost" size="icon">
            <Link href="/administracion/regulaciones">
              <ArrowLeft className="size-4" />
            </Link>
          </Button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">{bandera}</span>
              <h1 className="text-2xl font-bold tracking-tight text-foreground">
                {nombre}
              </h1>
              <Badge variant="outline">{perfil.slug}</Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              Edición del perfil regulatorio y matrices territoriales de BSF
            </p>
          </div>
        </div>

        <Button
          onClick={handleGuardarCambios}
          disabled={isPending}
          className="flex items-center gap-2"
        >
          <Save className="size-4" />
          {isPending ? "Guardando..." : "Guardar Cambios"}
        </Button>
      </div>

      {/* Tabs de las 6 dimensiones */}
      <Tabs defaultValue="identificacion" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
          <TabsTrigger
            value="identificacion"
            className="flex items-center gap-1.5 text-xs sm:text-sm"
          >
            <Globe className="size-4" />
            Territorio & SEO
          </TabsTrigger>
          <TabsTrigger
            value="marco"
            className="flex items-center gap-1.5 text-xs sm:text-sm"
          >
            <Shield className="size-4" />
            Marco Legal
          </TabsTrigger>
          <TabsTrigger
            value="sustratos"
            className="flex items-center gap-1.5 text-xs sm:text-sm"
          >
            <Layers className="size-4" />
            Materias Primas ({perfil.regulaciones_sustratos?.length || 0})
          </TabsTrigger>
          <TabsTrigger
            value="productos"
            className="flex items-center gap-1.5 text-xs sm:text-sm"
          >
            <CheckCircle2 className="size-4" />
            Productos ({perfil.regulaciones_productos?.length || 0})
          </TabsTrigger>
          <TabsTrigger
            value="cumplimiento"
            className="flex items-center gap-1.5 text-xs sm:text-sm"
          >
            <Building className="size-4" />
            Operación & Industria
          </TabsTrigger>
        </TabsList>

        {/* TAB 1: IDENTIFICACIÓN Y SEO */}
        <TabsContent value="identificacion" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Datos Territoriales</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="nombre">Nombre de la Jurisdicción</Label>
                <Input
                  id="nombre"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-2">
                  <Label htmlFor="bandera">Bandera (Emoji)</Label>
                  <Input
                    id="bandera"
                    value={bandera}
                    onChange={(e) => setBandera(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="region">Región</Label>
                  <Input
                    id="region"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="estado">Estado Regulatorio</Label>
                <Select
                  value={estado}
                  onValueChange={(val) => setEstado(val as EstadoRegulatorio)}
                >
                  <SelectTrigger id="estado">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ESTABLECIDO">Establecido</SelectItem>
                    <SelectItem value="PARCIAL">Parcial</SelectItem>
                    <SelectItem value="EN_DESARROLLO">En Desarrollo</SelectItem>
                    <SelectItem value="INDEFINIDO">Indefinido</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="fechaFuente">Fecha Actualización Fuente</Label>
                <Input
                  id="fechaFuente"
                  value={fechaFuente}
                  onChange={(e) => setFechaFuente(e.target.value)}
                  placeholder="ej: abril de 2026"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                Metadatos SEO y Titulares
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="h1">Encabezado H1</Label>
                <Input
                  id="h1"
                  value={h1}
                  onChange={(e) => setH1(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="metaTitulo">Meta Title (SEO)</Label>
                <Input
                  id="metaTitulo"
                  value={metaTitulo}
                  onChange={(e) => setMetaTitulo(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="metaDescripcion">Meta Description (SEO)</Label>
                <Textarea
                  id="metaDescripcion"
                  rows={2}
                  value={metaDescripcion}
                  onChange={(e) => setMetaDescripcion(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="intro">Resumen Introductorio</Label>
                <Textarea
                  id="intro"
                  rows={4}
                  value={intro}
                  onChange={(e) => setIntro(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB 2: MARCO NORMATIVO */}
        <TabsContent value="marco" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                Resumen Regulatorio Global
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                rows={6}
                value={resumenRegulatorio}
                onChange={(e) => setResumenRegulatorio(e.target.value)}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Autoridades Competentes</CardTitle>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setModalAuthOpen(true)}
                className="flex items-center gap-1.5"
              >
                <Plus className="size-4" />
                Añadir Autoridad
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {perfil.autoridades?.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    No hay autoridades registradas para este país.
                  </p>
                ) : (
                  perfil.autoridades?.map((auth) => (
                    <div
                      key={auth.id}
                      className="flex items-center justify-between rounded-lg border border-outline-variant p-3"
                    >
                      <div>
                        <div className="font-semibold text-foreground">
                          {auth.nombre}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {auth.rol}
                        </div>
                        {auth.url && (
                          <a
                            href={auth.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-primary underline mt-1 inline-block"
                          >
                            {auth.url}
                          </a>
                        )}
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() =>
                          handleEliminarAutoridad(auth.id, auth.nombre)
                        }
                        disabled={isPending}
                      >
                        <Trash2 className="size-4 text-destructive opacity-70 hover:opacity-100" />
                      </Button>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB 3: MATERIAS PRIMAS */}
        <TabsContent value="sustratos" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                Sustratos y Viabilidad de Materias Primas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {perfil.regulaciones_sustratos?.map((reg) => (
                  <div
                    key={reg.id}
                    className="rounded-lg border border-outline-variant p-4 space-y-3"
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="font-semibold text-foreground">
                          {reg.descripcion_original}
                        </div>
                        <div className="mt-1.5 flex flex-wrap gap-1">
                          {reg.categorias_sustrato?.map((cat) => (
                            <Badge
                              key={cat.tipo_sustrato.id}
                              variant="default"
                              className="text-xs"
                            >
                              {cat.tipo_sustrato.nombre}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 rounded-md px-2">
                        <span className="text-xs text-muted-foreground font-medium">
                          Permiso:
                        </span>
                        <Select
                          disabled={isPending}
                          value={reg.permiso}
                          onValueChange={(val) =>
                            handleCambiarPermisoSustrato(
                              reg.id,
                              val as PermisoSustrato,
                            )
                          }
                        >
                          <SelectTrigger className="w-32 bg-primary/20 text-xs font-semibold">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="SI">Sí</SelectItem>
                            <SelectItem value="CONDICIONAL">
                              Condicional
                            </SelectItem>
                            <SelectItem value="NO">No</SelectItem>
                            <SelectItem value="EN_REVISION">
                              En revisión
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    {reg.notas && (
                      <p className="text-xs text-muted-foreground italic bg-muted/30 p-2 rounded">
                        Notas: {reg.notas}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB 4: VIABILIDAD COMERCIAL */}
        <TabsContent value="productos" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                Productos Derivados de BSF Autorizados
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {perfil.regulaciones_productos?.map((reg) => (
                  <div
                    key={reg.id}
                    className="rounded-lg border border-outline-variant p-4 space-y-3"
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="font-semibold text-foreground">
                          {reg.tipo_producto.nombre}
                        </div>
                        <div className="mt-1.5 flex flex-wrap gap-1">
                          {reg.especies_destino?.map((esp) => (
                            <Badge
                              key={esp.especie_destino.id}
                              variant="outline"
                              className="text-xs"
                            >
                              {esp.especie_destino.nombre}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground font-medium">
                          Estado:
                        </span>
                        <Select
                          disabled={isPending}
                          value={reg.estado}
                          onValueChange={(val) =>
                            handleCambiarEstadoProducto(
                              reg.id,
                              val as EstadoAprobacionProducto,
                            )
                          }
                        >
                          <SelectTrigger className="w-32 bg-primary/20 h-8 text-xs font-semibold">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="APROBADO">Aprobado</SelectItem>
                            <SelectItem value="CONDICIONAL">
                              Condicional
                            </SelectItem>
                            <SelectItem value="PENDIENTE">Pendiente</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    {reg.notas && (
                      <p className="text-xs text-muted-foreground italic bg-muted/30 p-2 rounded">
                        Notas: {reg.notas}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* TAB 5: CUMPLIMIENTO Y CONTEXTO INDUSTRIAL */}
        <TabsContent value="cumplimiento" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                Realidad Industrial y Mercado
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                rows={5}
                value={realidadIndustrial}
                onChange={(e) => setRealidadIndustrial(e.target.value)}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">
                Pasos de Cumplimiento Operativo
              </CardTitle>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setModalPasoOpen(true)}
                className="flex items-center gap-1.5"
              >
                <Plus className="size-4" />
                Añadir Paso
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {perfil.pasos_cumplimiento?.map((paso) => (
                  <div
                    key={paso.id}
                    className="flex items-start justify-between rounded-lg border border-outline-variant p-3"
                  >
                    <div className="flex gap-3">
                      <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 font-bold text-xs text-primary">
                        {paso.orden}
                      </div>
                      <div>
                        <div className="font-semibold text-sm">{paso.paso}</div>
                        <p className="text-sm text-muted-foreground mt-0.5">
                          {paso.detalle}
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleEliminarPaso(paso.id)}
                      disabled={isPending}
                    >
                      <Trash2 className="size-4 text-destructive opacity-70 hover:opacity-100" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {perfil.empresas_referencia.length > 0 && (
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">
                  Empresas de Referencia
                </CardTitle>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setModalEmpresaOpen(true)}
                  className="flex items-center gap-1.5"
                >
                  <Plus className="size-4" />
                  Añadir Empresa
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {perfil.empresas_referencia?.map((emp) => (
                    <div
                      key={emp.id}
                      className="flex items-start justify-between rounded-lg border border-outline-variant p-3"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-foreground">
                            {emp.nombre}
                          </span>
                          <Badge variant="outline" className="text-xs">
                            {emp.ubicacion}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          {emp.modelo}
                        </p>
                        {emp.url && (
                          <a
                            href={emp.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-primary underline mt-1.5 inline-block"
                          >
                            {emp.url}
                          </a>
                        )}
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() =>
                          handleEliminarEmpresa(emp.id, emp.nombre)
                        }
                        disabled={isPending}
                      >
                        <Trash2 className="size-4 text-destructive opacity-70 hover:opacity-100" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      {/* MODAL AGREGAR AUTORIDAD */}
      <Dialog open={modalAuthOpen} onOpenChange={setModalAuthOpen}>
        <DialogContent className="max-w-md border border-outline-variant bg-background p-6">
          <DialogHeader>
            <DialogTitle>Añadir Autoridad Competente</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleAgregarAutoridad} className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Nombre del Organismo / Autoridad</Label>
              <Input
                placeholder="ej: SAG, SENASA, EFSA..."
                value={authNombre}
                onChange={(e) => setAuthNombre(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Rol / Competencia</Label>
              <Input
                placeholder="ej: Sanidad e Inocuidad Alimentaria..."
                value={authRol}
                onChange={(e) => setAuthRol(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>URL Sitio Oficial (opcional)</Label>
              <Input
                placeholder="https://..."
                value={authUrl}
                onChange={(e) => setAuthUrl(e.target.value)}
              />
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setModalAuthOpen(false)}
              >
                Cancelar
              </Button>
              <Button type="submit" disabled={isPending}>
                Añadir
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* MODAL AGREGAR PASO */}
      <Dialog open={modalPasoOpen} onOpenChange={setModalPasoOpen}>
        <DialogContent className="max-w-md border border-outline-variant bg-background p-6">
          <DialogHeader>
            <DialogTitle>Añadir Paso de Cumplimiento</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleAgregarPaso} className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Orden secuencial</Label>
              <Input
                type="number"
                value={pasoOrden}
                onChange={(e) => setPasoOrden(Number(e.target.value))}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Título del Paso</Label>
              <Input
                placeholder="ej: Registro como operador de piensos..."
                value={pasoTitulo}
                onChange={(e) => setPasoTitulo(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Detalle / Requisito</Label>
              <Textarea
                placeholder="Explicación detallada del trámite o norma..."
                value={pasoDetalle}
                onChange={(e) => setPasoDetalle(e.target.value)}
                required
              />
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setModalPasoOpen(false)}
              >
                Cancelar
              </Button>
              <Button type="submit" disabled={isPending}>
                Añadir
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* MODAL AGREGAR EMPRESA */}
      <Dialog open={modalEmpresaOpen} onOpenChange={setModalEmpresaOpen}>
        <DialogContent className="max-w-md border border-outline-variant bg-background p-6">
          <DialogHeader>
            <DialogTitle>Añadir Empresa de Referencia</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleAgregarEmpresa} className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Nombre de la Empresa</Label>
              <Input
                placeholder="ej: Protix, InnovaFeed..."
                value={empNombre}
                onChange={(e) => setEmpNombre(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Ubicación / Ciudad</Label>
              <Input
                placeholder="ej: Santiago, Chile"
                value={empUbicacion}
                onChange={(e) => setEmpUbicacion(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Modelo de Negocio / Enfoque</Label>
              <Textarea
                placeholder="Escala, sustratos utilizados, mercados objetivo..."
                value={empModelo}
                onChange={(e) => setEmpModelo(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Sitio Web (opcional)</Label>
              <Input
                placeholder="https://..."
                value={empUrl}
                onChange={(e) => setEmpUrl(e.target.value)}
              />
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setModalEmpresaOpen(false)}
              >
                Cancelar
              </Button>
              <Button type="submit" disabled={isPending}>
                Añadir
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
