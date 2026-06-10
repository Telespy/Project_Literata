import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { db } from "@/lib/mock-data";
import { StatusBadge, Badge, Avatar, ButtonLink } from "@/components/ui";
import { formatNumber } from "@/lib/format";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const obra = db.obraById(id);
  if (!obra) return { title: "Obra não encontrada" };
  return { title: obra.title, description: obra.synopsis };
}

export default async function ObraPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const obra = db.obraById(id);
  if (!obra || obra.status === "Rascunho") notFound();

  const author = db.publicUserById(obra.authorId);

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-12">
      <Link
        href="/obras"
        className="text-sm text-muted-foreground hover:text-brand-green"
      >
        ← Voltar para obras
      </Link>

      <div className="mt-6 grid gap-10 md:grid-cols-[300px_1fr]">
        <div className="relative mx-auto aspect-[3/4] w-full max-w-[300px] overflow-hidden rounded-xl border border-border shadow-sm">
          <Image
            src={obra.coverUrl}
            alt={`Capa de ${obra.title}`}
            fill
            sizes="300px"
            className="object-cover"
          />
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={obra.status} />
            <Badge tone="green">{obra.genre}</Badge>
          </div>
          <h1 className="mt-3 font-serif text-4xl text-brand-blue">
            {obra.title}
          </h1>

          {author && (
            <Link
              href={`/autores/${author.id}`}
              className="mt-3 inline-flex items-center gap-2 hover:text-brand-green"
            >
              <Avatar name={author.name} color={author.avatarColor} size={32} />
              <span className="text-sm font-medium">por {author.name}</span>
            </Link>
          )}

          <p className="mt-6 leading-relaxed text-foreground/90">
            {obra.synopsis}
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
            <div>
              <dt className="text-xs uppercase tracking-wider text-muted-foreground">
                Palavras
              </dt>
              <dd className="font-semibold">{formatNumber(obra.words)}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-muted-foreground">
                Curtidas
              </dt>
              <dd className="font-semibold">{formatNumber(obra.likes)}</dd>
            </div>
            {obra.hiredLiterataName && (
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">
                  Literata
                </dt>
                <dd>
                  <Link
                    href={`/literatas/${obra.hiredLiterataId}`}
                    className="font-semibold text-brand-green hover:underline"
                  >
                    {obra.hiredLiterataName}
                  </Link>
                </dd>
              </div>
            )}
          </dl>

          {obra.status === "Buscando Literata" && (
            <div className="mt-8 rounded-xl border border-brand-yellow bg-brand-yellow-soft p-5">
              <p className="text-sm text-brand-yellow-dark">
                <strong>{obra.authorName}</strong> está buscando uma literata
                para esta obra.
              </p>
              <ButtonLink
                href="/literatas"
                variant="secondary"
                className="mt-3"
              >
                Conhecer literatas disponíveis
              </ButtonLink>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
