import type { Metadata } from "next";
import { db } from "@/lib/mock-data";
import AutorCard from "@/components/AutorCard";

export const metadata: Metadata = {
  title: "Autores",
  description: "Conheça os autores da comunidade LITERATA e suas obras.",
};

export default function AutoresPage() {
  const autores = db.listUsersByRole("autor");

  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-12">
      <header className="mb-10">
        <h1 className="font-serif text-4xl text-brand-blue">Autores</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          As mentes criativas por trás das obras. Conheça suas histórias e
          publicações.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {autores.map((a) => (
          <AutorCard
            key={a.id}
            autor={a}
            obrasCount={
              db.obrasByAuthor(a.id).filter((o) => o.status !== "Rascunho").length
            }
          />
        ))}
      </div>
    </main>
  );
}
