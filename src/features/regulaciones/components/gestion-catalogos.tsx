"use client";

import {
  ArrowLeft,
  CheckCircle2,
  Edit2,
  Layers,
  Package,
  Plus,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { AdminHeader } from "@/components/admin/admin-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  actualizarItemCatalogoAction,
  eliminarItemCatalogoAction,
} from "../actions/catalogos-actions";
import type {
  ItemCatalogoGeneral,
  TipoCatalogoRegulacion,
} from "../repositories/catalogos-repository";
import { CrearCatalogoDialog } from "./crear-catalogo-dialog";
import { EditarCatalogoDialog } from "./editar-catalogo-dialog";

interface GestionCatalogosProps {
  initialCatalogos: {
    productos: ItemCatalogoGeneral[];
    especies: ItemCatalogoGeneral[];
    sustratos: ItemCatalogoGeneral[];
  };
}

export function GestionCatalogos({ initialCatalogos }: GestionCatalogosProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] =
    useState<TipoCatalogoRegulacion>("sustrato");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<{
    tipo: TipoCatalogoRegulacion;
    item: ItemCatalogoGeneral;
  } | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleToggleActivo = (
    tipo: TipoCatalogoRegulacion,
    item: ItemCatalogoGeneral,
  ) => {
    startTransition(async () => {
      const res = await actualizarItemCatalogoAction(tipo, item.id, {
        activo: !item.activo,
      });
      if (res.success) {
        toast.success(`Estado de "${item.nombre}" actualizado.`);
        router.refresh();
      } else {
        toast.error(res.error || "No se pudo actualizar.");
      }
    });
  };

  const handleEliminar = (
    tipo: TipoCatalogoRegulacion,
    item: ItemCatalogoGeneral,
  ) => {
    if (item._count.regulaciones > 0) {
      toast.error(
        `No se puede eliminar "${item.nombre}" porque está vinculado a ${item._count.regulaciones} regulaciones territoriales. Desactívalo en su lugar.`,
      );
      return;
    }

    if (!confirm(`¿Eliminar definitivamente "${item.nombre}" del catálogo?`)) {
      return;
    }

    startTransition(async () => {
      const res = await eliminarItemCatalogoAction(tipo, item.id);
      if (res.success) {
        toast.success(`"${item.nombre}" eliminado del catálogo.`);
        router.refresh();
      } else {
        toast.error(res.error || "No se pudo eliminar.");
      }
    });
  };

  const renderTabla = (
    items: ItemCatalogoGeneral[],
    tipo: TipoCatalogoRegulacion,
  ) => (
    <div className="overflow-hidden rounded-xl border border-outline-variant bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nombre / Categoría</TableHead>
            <TableHead>Slug</TableHead>
            <TableHead>Descripción / Alcance</TableHead>
            <TableHead className="text-center">Regulaciones Activas</TableHead>
            <TableHead className="text-center">Activo</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={6}
                className="h-28 text-center text-muted-foreground"
              >
                No hay elementos registrados en este catálogo.
              </TableCell>
            </TableRow>
          ) : (
            items.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-semibold text-foreground">
                  {item.nombre}
                </TableCell>
                <TableCell>
                  <code className="rounded bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">
                    {item.slug}
                  </code>
                </TableCell>
                <TableCell className="max-w-md text-xs text-muted-foreground">
                  {item.descripcion || "—"}
                </TableCell>
                <TableCell className="text-center">
                  <Badge variant="outline" className="font-mono">
                    {item._count.regulaciones} países
                  </Badge>
                </TableCell>
                <TableCell className="text-center">
                  <Switch
                    checked={item.activo}
                    disabled={isPending}
                    onCheckedChange={() => handleToggleActivo(tipo, item)}
                  />
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={isPending}
                      onClick={() => setEditingItem({ tipo, item })}
                      title="Editar información"
                    >
                      <Edit2 className="size-4 text-muted-foreground hover:text-foreground" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={isPending || item._count.regulaciones > 0}
                      onClick={() => handleEliminar(tipo, item)}
                      title={
                        item._count.regulaciones > 0
                          ? "No se puede eliminar: en uso por regulaciones"
                          : "Eliminar"
                      }
                    >
                      <Trash2 className="size-4 text-destructive opacity-70 hover:opacity-100" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button asChild variant="ghost" size="icon">
          <Link href="/administracion/regulaciones">
            <ArrowLeft className="size-4" />
          </Link>
        </Button>
        <AdminHeader
          title="Catálogos Maestros de Regulación BSF"
          description="Estandarización de sustratos, productos comerciales y especies de destino para garantizar consistencia territorial."
        >
          <Button
            onClick={() => setIsCreateOpen(true)}
            className="flex items-center gap-2 font-semibold"
          >
            <Plus className="size-4" />
            Añadir Elemento
          </Button>
        </AdminHeader>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={(val) => setActiveTab(val as TipoCatalogoRegulacion)}
        className="w-full"
      >
        <TabsList className="grid w-full grid-cols-3 max-w-xl">
          <TabsTrigger value="sustrato" className="flex items-center gap-2">
            <Layers className="size-4" />
            Tipos de Sustrato ({initialCatalogos.sustratos.length})
          </TabsTrigger>
          <TabsTrigger value="producto" className="flex items-center gap-2">
            <Package className="size-4" />
            Productos BSF ({initialCatalogos.productos.length})
          </TabsTrigger>
          <TabsTrigger value="especie" className="flex items-center gap-2">
            <CheckCircle2 className="size-4" />
            Especies Destino ({initialCatalogos.especies.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="sustrato" className="mt-6 space-y-4">
          <div className="rounded-lg bg-muted/40 p-3 text-sm text-muted-foreground">
            Categorías canónicas de materias primas y residuos para evaluar la
            viabilidad de alimentación de larvas de BSF en cada país.
          </div>
          {renderTabla(initialCatalogos.sustratos, "sustrato")}
        </TabsContent>

        <TabsContent value="producto" className="mt-6 space-y-4">
          <div className="rounded-lg bg-muted/40 p-3 text-sm text-muted-foreground">
            Líneas de productos comerciales derivados de la bioconversión de BSF
            (PAP, lípidos, abonos, biomateriales).
          </div>
          {renderTabla(initialCatalogos.productos, "producto")}
        </TabsContent>

        <TabsContent value="especie" className="mt-6 space-y-4">
          <div className="rounded-lg bg-muted/40 p-3 text-sm text-muted-foreground">
            Sectores y especies animales o agrícolas autorizadas como mercado
            destino de los productos de insectos.
          </div>
          {renderTabla(initialCatalogos.especies, "especie")}
        </TabsContent>
      </Tabs>

      <CrearCatalogoDialog
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
        tipo={activeTab}
        onSuccess={() => router.refresh()}
      />

      <EditarCatalogoDialog
        open={Boolean(editingItem)}
        onOpenChange={(open) => !open && setEditingItem(null)}
        tipo={editingItem?.tipo || activeTab}
        item={editingItem?.item || null}
        onSuccess={() => router.refresh()}
      />
    </div>
  );
}
