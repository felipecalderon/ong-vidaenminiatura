"use client";

import { useRouter } from "next/navigation";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { crearPerfilAction } from "../actions/crear-perfil-action";
import type { EstadoRegulatorio } from "../types";

interface CrearPaisDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  regionesExistentes: string[];
}

export function CrearPaisDialog({
  open,
  onOpenChange,
  regionesExistentes,
}: CrearPaisDialogProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [nombre, setNombre] = useState("");
  const [slug, setSlug] = useState("");
  const [bandera, setBandera] = useState("🏳️");
  const [region, setRegion] = useState("");
  const [nuevaRegion, setNuevaRegion] = useState("");
  const [estado, setEstado] = useState<EstadoRegulatorio>("INDEFINIDO");
  const [intro, setIntro] = useState("");

  const handleCrear = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre.trim()) {
      toast.error("El nombre del país es obligatorio.");
      return;
    }

    const regionFinal = region === "OTRA" ? nuevaRegion.trim() : region;
    if (!regionFinal) {
      toast.error("Debes seleccionar o especificar una región.");
      return;
    }

    startTransition(async () => {
      const res = await crearPerfilAction({
        nombre: nombre.trim(),
        slug: slug.trim() || undefined,
        bandera: bandera.trim() || "🏳️",
        region: regionFinal,
        estado,
        intro: intro.trim() || undefined,
      });

      if (res.success && res.slug) {
        toast.success(`País ${nombre} creado con éxito.`);
        onOpenChange(false);
        // Reset form
        setNombre("");
        setSlug("");
        setBandera("🏳️");
        setRegion("");
        setNuevaRegion("");
        setIntro("");
        router.push(`/administracion/regulaciones/${res.slug}`);
      } else {
        toast.error(res.error || "Error al crear el país.");
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg border border-outline-variant bg-background p-6">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-foreground">
            Añadir Nueva Jurisdicción
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Crea una nueva ficha territorial de BSF. Luego podrás configurar sus
            sustratos, productos y marco normativo.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleCrear} className="space-y-4 py-2">
          <div className="grid grid-cols-[1fr_5rem] gap-3">
            <div className="space-y-2">
              <Label htmlFor="create-pais-nombre">
                Nombre del País / Territorio
              </Label>
              <Input
                id="create-pais-nombre"
                placeholder="ej: Colombia, Japón..."
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="create-pais-bandera">Bandera</Label>
              <Input
                id="create-pais-bandera"
                placeholder="🇨🇴"
                className="text-center text-lg"
                value={bandera}
                onChange={(e) => setBandera(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="create-pais-slug">
              Slug personalizado{" "}
              <span className="text-xs text-muted-foreground">(opcional)</span>
            </Label>
            <Input
              id="create-pais-slug"
              placeholder="se auto-generará si se deja vacío"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label>Región Geográfica</Label>
              <Select value={region} onValueChange={setRegion}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar..." />
                </SelectTrigger>
                <SelectContent>
                  {regionesExistentes.map((r) => (
                    <SelectItem key={r} value={r}>
                      {r}
                    </SelectItem>
                  ))}
                  <SelectItem value="OTRA">+ Otra Región</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Estado Regulatorio</Label>
              <Select
                value={estado}
                onValueChange={(val) => setEstado(val as EstadoRegulatorio)}
              >
                <SelectTrigger>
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
          </div>

          {region === "OTRA" && (
            <div className="space-y-2">
              <Label htmlFor="create-pais-nueva-region">
                Nombre de la Nueva Región
              </Label>
              <Input
                id="create-pais-nueva-region"
                placeholder="ej: Oceanía, Centroamérica..."
                value={nuevaRegion}
                onChange={(e) => setNuevaRegion(e.target.value)}
                required
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="create-pais-intro">
              Resumen Introductorio{" "}
              <span className="text-xs text-muted-foreground">(opcional)</span>
            </Label>
            <Textarea
              id="create-pais-intro"
              rows={3}
              placeholder="Breve panorama inicial de la regulación BSF en este país..."
              value={intro}
              onChange={(e) => setIntro(e.target.value)}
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
              {isPending ? "Creando..." : "Crear e Ir a Editar"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
