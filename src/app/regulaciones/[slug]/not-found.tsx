import Link from "next/link";

export default function FichaNoDisponible() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <section className="rounded-xl border border-outline-variant bg-surface p-6">
        <h1 className="text-2xl font-black">Esta ficha no está disponible</h1>
        <p className="mt-2 text-muted-foreground">
          Consulta las fichas disponibles en el atlas.
        </p>
        <Link
          href="/regulaciones"
          className="mt-3 inline-flex min-h-11 items-center font-bold text-primary underline"
        >
          Volver al atlas
        </Link>
      </section>
    </div>
  );
}
