import type { Metadata } from "next";
import { Suspense } from "react";
import { db } from "@/lib/mock-data";
import ObrasBrowser from "@/components/ObrasBrowser";

export const metadata: Metadata = {
  title: "Obras",
  description: "Explore manuscritos e publicações da comunidade LITERATA.",
};

export default function ObrasPage() {
  const obras = db.publicObras();
  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-12">
      <header className="mb-10">
        <h1 className="font-serif text-4xl text-brand-blue">Obras</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Uma seleção de manuscritos em desenvolvimento e publicações da
          comunidade. Navegue livremente — login não é necessário.
        </p>
      </header>
      <Suspense fallback={<p className="text-muted-foreground">Carregando…</p>}>
        <ObrasBrowser initial={obras} />
      </Suspense>
    </main>
  );
}
