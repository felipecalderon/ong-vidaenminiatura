"use client";

import { useState, useTransition } from "react";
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
import { crearItemCatalogoAction } from "../actions/catalogos-actions";
import type { TipoCatalogoRegulacion } from "../repositories/catalogos-repository";

interface CrearCatalogoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tipo: TipoCatalogoRegulacion;
  onSuccess: () => void;
}

export function CrearCatalogoDialog({
  open,
  onOpenChange,
  tipo,
  onSuccess,
}: CrearCatalogoDialogProps) {
  const [isPending, startTransition] = useTransition();
  const [nombre, setNombre] = useState("");
  const [slug, setSlug] = useState("");
  const [descripcion, setDescripcion] = useState("");

  const labelTipo =
    tipo === "producto"
      ? "Producto BSF"
      : tipo === "especie"
        ? "Especie Destino"
        : "Tipo de Sustrato";

  const handleCrear = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre.trim()) {
      toast.error("El nombre es obligatorio.");
      return;
    }

    startTransition(async () => {
      const res = await crearItemCatalogoAction(tipo, {
        nombre: nombre.trim(),
        slug: slug.trim() || undefined,
        descripcion: descripcion.trim() || undefined,
      });

      if (res.success) {
        toast.success(`${labelTipo} añadido con éxito.`);
        onOpenChange(false);
        setNombre("");
        setSlug("");
        setDescripcion("");
        onSuccess();
      } else {
        toast.error(res.error || "Error al añadir el elemento.");
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md border border-outline-variant bg-background p-6">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-foreground">
            Añadir {labelTipo}
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Registra una nueva opción en el catálogo maestro para utilizarla en
            las regulaciones de los países.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleCrear} className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor="cat-nombre">Nombre</Label>
            <Input
              id="cat-nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder={`Nombre del ${labelTipo.toLowerCase()}`}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="cat-slug">
              Slug{" "}
              <span className="text-xs text-muted-foreground">
                (opcional, se auto-generará)
              </span>
            </Label>
            <Input
              id="cat-slug"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="identificador-url"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="cat-desc">
              Descripción técnica / alcance{" "}
              <span className="text-xs text-muted-foreground">(opcional)</span>
            </Label>
            <Textarea
              id="cat-desc"
              rows={3}
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              placeholder="Detalle de qué comprende este sustrato, producto o especie..."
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
              {isPending ? "Guardando..." : "Guardar en Catálogo"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
