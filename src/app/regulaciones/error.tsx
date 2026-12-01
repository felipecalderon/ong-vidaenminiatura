"use client";

export default function ErrorRegulaciones({
  unstable_retry,
}: {
  unstable_retry: () => void;
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <section className="rounded-xl border border-outline-variant bg-surface p-6">
        <h1 className="text-2xl font-black">No se pudo cargar el atlas</h1>
        <p className="mt-2 text-muted-foreground">
          Intenta de nuevo para consultar las regulaciones.
        </p>
        <button
          type="button"
          onClick={unstable_retry}
          className="mt-3 min-h-11 text-sm font-bold text-primary underline"
        >
          Volver a intentar
        </button>
      </section>
    </div>
  );
}
