import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { db } from "@/lib/mock-data";
import { Avatar, Badge, Stars } from "@/components/ui";
import ServicoCard from "@/components/ServicoCard";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const literata = db.publicUserById(id);
  if (!literata) return { title: "Literata não encontrada" };
  return { title: literata.name, description: literata.bio };
}

export default async function LiterataPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const literata = db.publicUserById(id);
  if (!literata || literata.role !== "literata") notFound();

  const servicos = db.servicosByLiterata(id);

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-12">
      <Link
        href="/literatas"
        className="text-sm text-muted-foreground hover:text-brand-green"
      >
        ← Voltar para literatas
      </Link>

      <header className="mt-6 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
        <Avatar name={literata.name} color={literata.avatarColor} size={96} />
        <div>
          <h1 className="font-serif text-4xl text-brand-blue">
            {literata.name}
          </h1>
          {literata.city && (
            <p className="text-muted-foreground">{literata.city}</p>
          )}
          <div className="mt-2">
            <Stars rating={literata.rating ?? 0} />
          </div>
        </div>
      </header>

      <p className="mt-6 max-w-2xl leading-relaxed text-foreground/90">
        {literata.bio}
      </p>

      {literata.specialties && literata.specialties.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {literata.specialties.map((s) => (
            <Badge key={s} tone="blue">
              {s}
            </Badge>
          ))}
        </div>
      )}

      <section className="mt-10">
        <h2 className="mb-5 font-serif text-2xl text-foreground">
          Serviços oferecidos
        </h2>
        {servicos.length === 0 ? (
          <p className="text-muted-foreground">
            Esta literata ainda não publicou serviços.
          </p>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {servicos.map((s) => (
              <ServicoCard key={s.id} servico={s} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
