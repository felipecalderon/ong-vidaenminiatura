"use client";

import {
  CheckCircle2,
  FileText,
  Film,
  ImagePlus,
  Loader2,
  Trash2,
  UploadCloud,
  XCircle,
} from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { formatearPeso } from "@/lib/preparar-imagen";
import { cn } from "@/lib/utils";
import { MAX_EVIDENCIAS_ARCHIVOS } from "../constants/denuncias.constants";
import type { EvidenciaItemUI } from "../types";

interface EvidenciaUploaderProps {
  items: EvidenciaItemUI[];
  onFilesSelected: (files: File[]) => void;
  onRemove: (id: string) => void;
}

export function EvidenciaUploader({
  items,
  onFilesSelected,
  onRemove,
}: EvidenciaUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    onFilesSelected(Array.from(fileList));
  };

  return (
    <div className="space-y-3">
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={cn(
          "flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed px-4 py-6 text-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
          isDragging
            ? "border-primary bg-primary/8"
            : "border-outline-variant bg-surface-container-low hover:border-primary/50 hover:bg-surface-container",
        )}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
          <UploadCloud className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-semibold text-on-surface">
            Adjunta fotos, capturas, videos o documentos
          </p>
          <p className="text-xs text-on-surface-variant">
            Arrastra tus archivos aquí o{" "}
            <span className="font-semibold text-primary underline underline-offset-2">
              explora tu dispositivo
            </span>{" "}
            ({items.length}/{MAX_EVIDENCIAS_ARCHIVOS})
          </p>
          <p className="text-[11px] text-on-surface-variant/90">
            Imágenes optimizadas automáticamente · Videos hasta 50 MB · PDF/DOCX
            hasta 10 MB
          </p>
        </div>

        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/*,video/mp4,video/webm,video/quicktime,application/pdf,.doc,.docx,.txt"
          className="sr-only"
          onChange={(e) => {
            handleFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {items.length > 0 && (
        <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {items.map((item) => (
            <li
              key={item.id}
              className={cn(
                "flex items-center gap-3 rounded-xl border p-2.5 transition-colors",
                item.estado === "error"
                  ? "border-error/40 bg-error/5"
                  : "border-outline-variant/80 bg-surface",
              )}
            >
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-surface-container text-on-surface-variant">
                {item.previewUrl ? (
                  <Image
                    src={item.previewUrl}
                    alt={item.nombre}
                    fill
                    unoptimized
                    sizes="48px"
                    className="object-cover"
                  />
                ) : item.tipo === "VIDEO" ? (
                  <Film className="h-5 w-5 text-primary" aria-hidden="true" />
                ) : item.tipo === "DOCUMENTO" ? (
                  <FileText
                    className="h-5 w-5 text-primary"
                    aria-hidden="true"
                  />
                ) : (
                  <ImagePlus className="h-5 w-5" aria-hidden="true" />
                )}
              </div>

              <div className="min-w-0 flex-1 space-y-1">
                <p className="truncate text-xs font-semibold text-on-surface">
                  {item.nombre}
                </p>

                {item.estado === "optimizando" && (
                  <p className="flex items-center gap-1.5 text-[11px] text-primary">
                    <Loader2 className="h-3 w-3 animate-spin" />
                    Optimizando imagen...
                  </p>
                )}

                {item.estado === "subiendo" && (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] text-on-surface-variant">
                      <span>Subiendo evidencia...</span>
                      <span>{item.progreso}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-container-high">
                      <div
                        className="h-full rounded-full bg-primary transition-all duration-200"
                        style={{ width: `${item.progreso}%` }}
                      />
                    </div>
                  </div>
                )}

                {item.estado === "listo" && (
                  <p className="flex items-center gap-1 text-[11px] text-tertiary-ink">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    <span>Listo · {formatearPeso(item.bytes)}</span>
                  </p>
                )}

                {item.estado === "error" && (
                  <p className="flex items-center gap-1 text-[11px] text-error">
                    <XCircle className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">
                      {item.error ?? "Error al subir"}
                    </span>
                  </p>
                )}
              </div>

              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => onRemove(item.id)}
                className="h-8 w-8 shrink-0 text-on-surface-variant hover:text-error"
                aria-label={`Quitar ${item.nombre}`}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
