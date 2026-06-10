import Link from "next/link";
import type { PublicUser } from "@/lib/types";
import { Avatar } from "@/components/ui";

export default function AutorCard({
  autor,
  obrasCount,
}: {
  autor: PublicUser;
  obrasCount?: number;
}) {
  return (
    <Link
      href={`/autores/${autor.id}`}
      className="flex items-start gap-4 rounded-xl border border-border bg-background p-5 transition-shadow hover:shadow-md"
    >
      <Avatar name={autor.name} color={autor.avatarColor} size={56} />
      <div className="min-w-0">
        <h3 className="font-serif text-lg text-foreground">{autor.name}</h3>
        {autor.city && (
          <p className="text-xs text-muted-foreground">{autor.city}</p>
        )}
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
          {autor.bio}
        </p>
        {typeof obrasCount === "number" && (
          <p className="mt-2 text-xs font-medium text-brand-green">
            {obrasCount} {obrasCount === 1 ? "obra publicada" : "obras publicadas"}
          </p>
        )}
      </div>
    </Link>
  );
}
