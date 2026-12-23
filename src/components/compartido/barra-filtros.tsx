"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { fieldControlClassName } from "@/components/ui/field-styles";
import { Input } from "@/components/ui/input";

interface CategoriaOption {
  id: string;
  nombre: string;
}

interface BarraFiltrosProps {
  categorias: CategoriaOption[];
  placeholder?: string;
  showCategoryFilter?: boolean;
}

export function BarraFiltros({
  categorias,
  placeholder = "Buscar...",
  showCategoryFilter = true,
}: BarraFiltrosProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const urlSearch = searchParams.get("search") || "";
  const [searchTerm, setSearchTerm] = useState(urlSearch);

  // Sync state with URL only when the URL parameter changes
  useEffect(() => {
    setSearchTerm(urlSearch);
  }, [urlSearch]);

  // Debounce search input changes
  useEffect(() => {
    const currentSearch = searchParams.get("search") || "";
    if (searchTerm === currentSearch) {
      return;
    }

    const delayDebounceFn = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("page", "1");
      if (searchTerm.trim()) {
        params.set("search", searchTerm);
      } else {
        params.delete("search");
      }

      startTransition(() => {
        router.push(`${pathname}?${params.toString()}`);
      });
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, pathname, router, searchParams]);

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", "1");
    if (value) {
      params.set("categoriaId", value);
    } else {
      params.delete("categoriaId");
    }

    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`);
    });
  };

  const handleClearFilters = () => {
    setSearchTerm("");
    const params = new URLSearchParams(searchParams.toString());
    params.delete("search");
    params.delete("categoriaId");
    params.set("page", "1");

    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`);
    });
  };

  const hasActiveFilters = Boolean(
    searchParams.get("search") || searchParams.get("categoriaId"),
  );

  return (
    <div className="mb-10 w-full rounded-[1.65rem_1.65rem_0.75rem_1.65rem] border border-ui-card-edge bg-ui-card p-4 shadow-[var(--ui-inset-shadow)] sm:p-5">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex-1 w-full flex flex-col sm:flex-row gap-3 items-center">
          {/* Search Input */}
          <div className="relative w-full flex-1">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 z-10 size-4 -translate-y-1/2 text-on-surface-variant"
            />
            <Input
              type="text"
              aria-label="Buscar"
              placeholder={placeholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-11 pr-24"
            />
            {isPending && (
              <div className="pointer-events-none absolute right-4 top-1/2 flex -translate-y-1/2 items-center gap-1.5">
                <span className="size-1.5 animate-ping rounded-full bg-primary" />
                <span className="font-label text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-on-surface-variant">
                  Buscando
                </span>
              </div>
            )}
          </div>

          {/* Category Filter */}
          {showCategoryFilter && (
            <div className="w-full sm:w-64 relative flex items-center">
              <select
                value={searchParams.get("categoriaId") || ""}
                onChange={handleCategoryChange}
                className={`${fieldControlClassName} h-12 cursor-pointer appearance-none pl-10 pr-10 text-sm`}
              >
                <option value="">Todas las categorías</option>
                {categorias.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.nombre}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute left-4 text-on-surface-variant">
                <SlidersHorizontal className="size-4" />
              </div>
              <div className="pointer-events-none absolute right-4 text-on-surface-variant">
                <svg
                  role="img"
                  aria-label="Filtro por categoría"
                  className="size-4 fill-current opacity-70"
                  viewBox="0 0 20 20"
                >
                  <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                </svg>
              </div>
            </div>
          )}
        </div>

        {/* Clear Filters Button */}
        {hasActiveFilters && (
          <Button
            variant="outline"
            onClick={handleClearFilters}
            className="w-full gap-2 md:w-auto"
          >
            <X className="size-4" />
            Limpiar filtros
          </Button>
        )}
      </div>
    </div>
  );
}
