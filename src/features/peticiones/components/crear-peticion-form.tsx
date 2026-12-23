"use client";

import { Loader2 } from "lucide-react";
import { ImageUploader } from "@/components/image-uploader";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { fieldLabelClassName } from "@/components/ui/field-styles";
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
import { useCrearPeticionForm } from "../hooks/use-crear-peticion-form";

interface CrearPeticionFormProps {
  categorias: {
    id: string;
    nombre: string;
  }[];
}

export function CrearPeticionForm({ categorias }: CrearPeticionFormProps) {
  const {
    state,
    formAction,
    isPending,
    previewUrl,
    validateField,
    processImageFile,
    handleSubmit,
    getFieldError,
  } = useCrearPeticionForm();

  return (
    <form
      action={formAction}
      onSubmit={handleSubmit}
      className="relative isolate mx-auto max-w-2xl space-y-6 overflow-hidden rounded-[1.9rem_1.9rem_0.8rem_1.9rem] border border-ui-card-edge bg-ui-card p-6 shadow-[var(--ui-card-shadow)] sm:p-8"
    >
      <span
        aria-hidden="true"
        className="ommatidia-field pointer-events-none absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_62%)]"
      />

      <div className="border-b border-ui-card-edge/80 pb-4">
        <span className="block font-label text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-primary">
          Registro de petición
        </span>
        <h2 className="mt-1.5 font-headline text-3xl font-black tracking-[-0.03em]">
          Nueva Petición
        </h2>
      </div>

      {state.error && (
        <div
          role="alert"
          className="rounded-[1.1rem_1.1rem_0.45rem_1.1rem] border border-destructive/35 bg-destructive/10 p-4 text-sm font-semibold text-destructive"
        >
          {state.error}
        </div>
      )}

      {/* Titulo */}
      <div className="space-y-2">
        <Label htmlFor="titulo" className={fieldLabelClassName}>
          Título de la petición *
        </Label>
        <Input
          id="titulo"
          name="titulo"
          placeholder="Ej. Salvemos a las abejas de la pradera"
          defaultValue={state.fields?.titulo}
          onChange={(e) => validateField("titulo", e.target.value)}
          onBlur={(e) => validateField("titulo", e.target.value)}
          required
        />
        {getFieldError("titulo") && (
          <p role="alert" className="text-sm font-semibold text-destructive">
            {getFieldError("titulo")}
          </p>
        )}
      </div>

      {/* Categoria */}
      <div className="space-y-2">
        <Label htmlFor="categoriaId" className={fieldLabelClassName}>
          Categoría *
        </Label>
        <Select
          name="categoriaId"
          defaultValue={state.fields?.categoriaId}
          onValueChange={(val) => validateField("categoriaId", val)}
          required
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Selecciona una categoría" />
          </SelectTrigger>
          <SelectContent className="rounded-2xl border-ui-card-edge bg-surface">
            {categorias.map((c) => (
              <SelectItem key={c.id} value={c.id}>
                {c.nombre}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {getFieldError("categoriaId") && (
          <p role="alert" className="text-sm font-semibold text-destructive">
            {getFieldError("categoriaId")}
          </p>
        )}
      </div>

      {/* Contenido */}
      <div className="space-y-2">
        <Label htmlFor="contenido" className={fieldLabelClassName}>
          Cuerpo o explicación detallada *
        </Label>
        <Textarea
          id="contenido"
          name="contenido"
          placeholder="Explica la problemática, los objetivos y por qué la gente debería firmar (mínimo 100 caracteres)."
          defaultValue={state.fields?.contenido}
          onChange={(e) => validateField("contenido", e.target.value)}
          onBlur={(e) => validateField("contenido", e.target.value)}
          required
          rows={8}
        />
        {getFieldError("contenido") && (
          <p role="alert" className="text-sm font-semibold text-destructive">
            {getFieldError("contenido")}
          </p>
        )}
      </div>

      {/* Imagen */}
      <div className="space-y-3">
        <Label htmlFor="imagen" className={fieldLabelClassName}>
          Imagen destacada *
        </Label>

        <ImageUploader
          previewUrl={previewUrl}
          onFileSelect={processImageFile}
        />

        {getFieldError("imagen") && (
          <p role="alert" className="text-sm font-semibold text-destructive">
            {getFieldError("imagen")}
          </p>
        )}
      </div>

      {/* Meta Firmas */}
      <div className="space-y-2">
        <Label htmlFor="meta_firmas" className={fieldLabelClassName}>
          Meta de firmas *
        </Label>
        <Input
          id="meta_firmas"
          name="meta_firmas"
          type="number"
          defaultValue={state.fields?.meta_firmas ?? 1000}
          onChange={(e) => validateField("meta_firmas", e.target.value)}
          onBlur={(e) => validateField("meta_firmas", e.target.value)}
          required
          min={10}
        />
        {getFieldError("meta_firmas") && (
          <p role="alert" className="text-sm font-semibold text-destructive">
            {getFieldError("meta_firmas")}
          </p>
        )}
      </div>

      {/* Destacado */}
      <div className="flex flex-row items-start gap-3 rounded-[1.1rem_1.1rem_0.45rem_1.1rem] border border-ui-field-edge bg-ui-field p-4 shadow-[var(--ui-inset-shadow)]">
        <Checkbox
          id="destacado"
          name="destacado"
          defaultChecked={state.fields?.destacado === true}
        />
        <div className="space-y-1 leading-none">
          <Label htmlFor="destacado" className="cursor-pointer font-semibold">
            Marcar como destacado
          </Label>
          <p className="text-sm text-muted-foreground">
            Si marcas esta opción, la petición aparecerá en la sección de
            destacados.
          </p>
        </div>
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={isPending}
        className="w-full font-label text-xs uppercase tracking-[0.18em]"
      >
        {isPending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Creando petición...
          </>
        ) : (
          "Crear Petición en Borrador"
        )}
      </Button>
    </form>
  );
}
