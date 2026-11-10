"use client";

import { useEffect, useState, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { actualizarItemCatalogoAction } from "../actions/catalogos-actions";
import type {
  ItemCatalogoGeneral,
  TipoCatalogoRegulacion,
} from "../repositories/catalogos-repository";

interface EditarCatalogoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tipo: TipoCatalogoRegulacion;
  item: ItemCatalogoGeneral | null;
  onSuccess: () => void;
}

export function EditarCatalogoDialog({
  open,
  onOpenChange,
  tipo,
  item,
  onSuccess,
}: EditarCatalogoDialogProps) {
  const [isPending, startTransition] = useTransition();
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");

  const labelTipo =
    tipo === "producto"
      ? "Producto BSF"
      : tipo === "especie"
        ? "Especie Destino"
        : "Tipo de Sustrato";

  useEffect(() => {
    if (item) {
      setNombre(item.nombre || "");
      setDescripcion(item.descripcion || "");
    }
  }, [item]);

  const handleEditar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!item) return;

    if (!nombre.trim()) {
      toast.error("El nombre es obligatorio.");
      return;
    }

    startTransition(async () => {
      const res = await actualizarItemCatalogoAction(tipo, item.id, {
        nombre: nombre.trim(),
        descripcion: descripcion.trim() || null,
      });

      if (res.success) {
        toast.success(`${labelTipo} actualizado con éxito.`);
        onOpenChange(false);
        onSuccess();
      } else {
        toast.error(res.error || "Error al actualizar el elemento.");
      }
    });
  };

  if (!item) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md border border-outline-variant bg-background p-6">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-foreground">
            Editar {labelTipo}
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Modifica la denominación o el alcance técnico de este elemento del
            catálogo.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleEditar} className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor="edit-cat-slug">Identificador (Slug)</Label>
            <Input
              id="edit-cat-slug"
              value={item.slug}
              disabled
              className="bg-muted font-mono text-xs text-muted-foreground"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-cat-nombre">Nombre</Label>
            <Input
              id="edit-cat-nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder={`Nombre del ${labelTipo.toLowerCase()}`}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-cat-desc">
              Descripción técnica / alcance{" "}
              <span className="text-xs text-muted-foreground">(opcional)</span>
            </Label>
            <Textarea
              id="edit-cat-desc"
              rows={3}
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              placeholder="Detalle o normativa aplicable a este elemento..."
            />
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? "Guardando..." : "Guardar Cambios"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
