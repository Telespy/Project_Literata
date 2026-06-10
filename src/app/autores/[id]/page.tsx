import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { db } from "@/lib/mock-data";
import { Avatar } from "@/components/ui";
import ObraCard from "@/components/ObraCard";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const autor = db.publicUserById(id);
  if (!autor) return { title: "Autor não encontrado" };
  return { title: autor.name, description: autor.bio };
}

export default async function AutorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const autor = db.publicUserById(id);
  if (!autor || autor.role !== "autor") notFound();

  const obras = db.obrasByAuthor(id).filter((o) => o.status !== "Rascunho");

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-12">
      <Link
        href="/autores"
        className="text-sm text-muted-foreground hover:text-brand-green"
      >
        ← Voltar para autores
      </Link>

      <header className="mt-6 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
        <Avatar name={autor.name} color={autor.avatarColor} size={96} />
        <div>
          <h1 className="font-serif text-4xl text-brand-blue">{autor.name}</h1>
          {autor.city && (
            <p className="text-muted-foreground">{autor.city}</p>
          )}
        </div>
      </header>

      <p className="mt-6 max-w-2xl leading-relaxed text-foreground/90">
        {autor.bio}
      </p>

      <section className="mt-10">
        <h2 className="mb-5 font-serif text-2xl text-foreground">Obras</h2>
        {obras.length === 0 ? (
          <p className="text-muted-foreground">
            Este autor ainda não tem obras publicadas.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {obras.map((o) => (
              <ObraCard key={o.id} obra={o} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
