import "server-only";
import { prisma } from "@/lib/prisma";

export type TipoCatalogoRegulacion = "producto" | "especie" | "sustrato";

export interface ItemCatalogoGeneral {
  id: string;
  slug: string;
  nombre: string;
  descripcion: string | null;
  activo: boolean;
  _count: {
    regulaciones: number;
  };
}

export async function listarCatalogosCompletos() {
  const [productos, especies, sustratos] = await Promise.all([
    prisma.tipoProductoBsf.findMany({
      select: {
        id: true,
        slug: true,
        nombre: true,
        descripcion: true,
        activo: true,
        _count: {
          select: { regulaciones: true },
        },
      },
      orderBy: { nombre: "asc" },
    }),
    prisma.especieDestino.findMany({
      select: {
        id: true,
        slug: true,
        nombre: true,
        descripcion: true,
        activo: true,
        _count: {
          select: { regulaciones_productos: true },
        },
      },
      orderBy: { nombre: "asc" },
    }),
    prisma.tipoSustrato.findMany({
      select: {
        id: true,
        slug: true,
        nombre: true,
        descripcion: true,
        activo: true,
        _count: {
          select: { regulaciones: true },
        },
      },
      orderBy: { nombre: "asc" },
    }),
  ]);

  return {
    productos: productos.map((p) => ({
      ...p,
      _count: { regulaciones: p._count.regulaciones },
    })),
    especies: especies.map((e) => ({
      ...e,
      _count: { regulaciones: e._count.regulaciones_productos },
    })),
    sustratos: sustratos.map((s) => ({
      ...s,
      _count: { regulaciones: s._count.regulaciones },
    })),
  };
}

export async function crearItemCatalogo(
  tipo: TipoCatalogoRegulacion,
  datos: { slug: string; nombre: string; descripcion?: string | null },
) {
  switch (tipo) {
    case "producto":
      return prisma.tipoProductoBsf.create({ data: datos });
    case "especie":
      return prisma.especieDestino.create({ data: datos });
    case "sustrato":
      return prisma.tipoSustrato.create({ data: datos });
  }
}

export async function actualizarItemCatalogo(
  tipo: TipoCatalogoRegulacion,
  id: string,
  datos: { nombre?: string; descripcion?: string | null; activo?: boolean },
) {
  switch (tipo) {
    case "producto":
      return prisma.tipoProductoBsf.update({ where: { id }, data: datos });
    case "especie":
      return prisma.especieDestino.update({ where: { id }, data: datos });
    case "sustrato":
      return prisma.tipoSustrato.update({ where: { id }, data: datos });
  }
}

export async function eliminarItemCatalogo(
  tipo: TipoCatalogoRegulacion,
  id: string,
) {
  switch (tipo) {
    case "producto":
      return prisma.tipoProductoBsf.delete({ where: { id } });
    case "especie":
      return prisma.especieDestino.delete({ where: { id } });
    case "sustrato":
      return prisma.tipoSustrato.delete({ where: { id } });
  }
}
