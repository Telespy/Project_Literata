import Image from "next/image";
import Link from "next/link";
import type { Obra } from "@/lib/types";
import { StatusBadge } from "@/components/ui";

export default function ObraCard({ obra }: { obra: Obra }) {
  return (
    <Link
      href={`/obras/${obra.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-background transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-muted">
        <Image
          src={obra.coverUrl}
          alt={`Capa de ${obra.title}`}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3">
          <StatusBadge status={obra.status} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <span className="text-[11px] uppercase tracking-wider text-brand-green">
          {obra.genre}
        </span>
        <h3 className="mt-1 font-serif text-lg leading-tight text-foreground">
          {obra.title}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">por {obra.authorName}</p>
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground/90">
          {obra.synopsis}
        </p>
        <div className="mt-auto flex items-center gap-1 pt-3 text-xs text-muted-foreground">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-brand-green" aria-hidden>
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
          {obra.likes} curtidas
        </div>
      </div>
    </Link>
  );
}
